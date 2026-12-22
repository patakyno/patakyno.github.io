import json
import hashlib
import re
from datetime import date
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MEDIA_ROOT = ROOT / "media"
METADATA_PATH = ROOT / "data" / "media-metadata.json"
OUTPUT_PATH = ROOT / "data" / "media.json"
IMAGE_EXTENSIONS = {".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"}
VIDEO_EXTENSIONS = {".m4v", ".mov", ".mp4", ".webm"}
MEDIA_EXTENSIONS = IMAGE_EXTENSIONS | VIDEO_EXTENSIONS


def humanize(filename):
    name = Path(filename).stem
    name = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", name)
    name = re.sub(r"(?<=[A-Za-z])(?=\d)", " ", name)
    name = re.sub(r"[_-]+", " ", name)
    return re.sub(r"\s+", " ", name).strip() or Path(filename).stem


def slugify(filename):
    name = Path(filename).stem
    name = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", name)
    name = re.sub(r"[_-]+", " ", name)
    label = re.sub(r"\s+", " ", name).strip()
    return re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-")


def validate_created_at(entry, source):
    created_at = entry.get("createdAt")
    if created_at is None:
        return
    if not isinstance(created_at, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", created_at):
        raise ValueError(f"createdAt must use YYYY-MM-DD for {source}")
    try:
        date.fromisoformat(created_at)
    except ValueError as error:
        raise ValueError(f"createdAt is not a valid date for {source}: {created_at}") from error


def main():
    metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))
    if not isinstance(metadata, list):
        raise ValueError(f"{METADATA_PATH} must contain a JSON array")

    custom_entries = {}
    external_entries = []
    for entry in metadata:
        source = entry.get("src", "")
        validate_created_at(entry, source)
        if source.startswith(("https://", "http://")):
            external_entries.append(entry)
        else:
            custom_entries[source] = entry

    generated_entries = []
    seen_ids = {entry.get("id") for entry in external_entries}
    for category_path in sorted(MEDIA_ROOT.iterdir(), key=lambda path: path.name):
        if not category_path.is_dir():
            continue

        for image_path in sorted(category_path.iterdir(), key=lambda path: path.name):
            if not image_path.is_file() or not image_path.name.lower().endswith(tuple(MEDIA_EXTENSIONS)):
                continue

            source = image_path.relative_to(ROOT).as_posix()
            category = image_path.parent.name
            entry = custom_entries.get(source)
            if entry:
                generated = dict(entry)
            else:
                label = humanize(image_path.name)
                slug = slugify(image_path.name)
                fallback_slug = hashlib.sha1(source.encode("utf-8")).hexdigest()[:8]
                identifier = f"{category}-{slug or fallback_slug}"
                if identifier in seen_ids:
                    identifier = f"{identifier}-{fallback_slug[:6]}"
                generated = {
                    "id": identifier,
                    "category": category,
                    "src": source,
                    "title": {"en": label, "ru": label},
                    "alt": {"en": label, "ru": label},
                }

            identifier = generated.get("id")
            if not identifier or identifier in seen_ids:
                raise ValueError(f"Missing or duplicate media id for {source}: {identifier}")
            if generated.get("category") != category or generated.get("src") != source:
                raise ValueError(f"Metadata category/source must match the folder for {source}")
            if not all(generated.get(key, {}).get(language) for key in ("title", "alt") for language in ("en", "ru")):
                raise ValueError(f"English and Russian title/alt are required for {source}")

            seen_ids.add(identifier)
            generated_entries.append(generated)

    OUTPUT_PATH.write_text(
        json.dumps(external_entries + generated_entries, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Generated {len(external_entries) + len(generated_entries)} media entries.")


if __name__ == "__main__":
    main()
