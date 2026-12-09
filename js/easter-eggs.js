import { contentTranslations } from "./content-locales.js";

const terminal = document.querySelector("#terminal");
const terminalForm = terminal?.querySelector(".terminal-form");
const terminalInput = terminal?.querySelector("#terminal-input");
const terminalOutput = terminal?.querySelector(".terminal-output");
const terminalClose = terminal?.querySelector(".terminal-close");
const archiveTerminal = document.querySelector("#pedro-terminal");
let terminalShouldPersist = false;
let archiveTerminalShouldPersist = false;

function writeTerminalLine(message) {
    if (!terminalOutput) return;
    const line = document.createElement("p");
    line.textContent = message;
    terminalOutput.append(line);
}

function openTerminal() {
    if (!terminal || terminal.open) return;
    terminalShouldPersist = true;
    terminal.showModal();
    terminalInput?.focus();
}

document.addEventListener("keydown", (event) => {
    if (event.key === "~" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (archiveTerminal?.open) return;
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) return;
        event.preventDefault();
        openTerminal();
    }
});

terminalClose?.addEventListener("click", () => terminal?.close());

terminal?.addEventListener("click", (event) => {
    if (event.target === terminal) terminal.close();
});

terminalForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!terminalInput) return;

    const command = terminalInput.value.trim().toLowerCase();
    terminalInput.value = "";
    if (!command) return;

    const language = document.documentElement.lang;
    const responses = {
        help: archiveText("Commands: help · wiki · secret · clear", "Команды: help · wiki · secret · clear"),
        wiki: archiveText("Opening the external knowledge base…", "Открываю внешнюю базу знаний…"),
        secret: archiveText("For now, the archive holds more questions than answers.", "В архиве пока больше вопросов, чем ответов."),
        unknown: archiveText("Unknown command. Type help.", "Неизвестная команда. Введите help.")
    };

    writeTerminalLine(`${language === "ru" ? "ГОСТ" : "GUEST"}> ${command}`);
    if (command === "help") {
        writeTerminalLine(responses.help);
    } else if (command === "wiki") {
        writeTerminalLine(responses.wiki);
        window.open("https://patakyno.miraheze.org/", "_blank", "noopener,noreferrer");
    } else if (command === "secret") {
        writeTerminalLine(responses.secret);
    } else if (command === "clear") {
        terminalOutput?.replaceChildren();
    } else {
        writeTerminalLine(responses.unknown);
    }
});

const brand = document.querySelector(".brand");
let logoClicks = 0;
let logoClickTimeout;

brand?.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLImageElement)) return;
    logoClicks += 1;
    window.clearTimeout(logoClickTimeout);

    if (logoClicks >= 5) {
        document.body.classList.add("archive-mode");
        window.setTimeout(() => document.body.classList.remove("archive-mode"), 4500);
        logoClicks = 0;
        return;
    }

    logoClickTimeout = window.setTimeout(() => {
        logoClicks = 0;
    }, 1200);
});

const winterOverlay = document.querySelector("#winter-overlay");
const snowLayer = document.querySelector("#snow-layer");
const winterClose = document.querySelector("#winter-close");
const winterAudio = document.querySelector("#xmasforever-audio");
let winterClickCount = 0;
let winterSnowTimer;
let winterJoltTimer;
const maxActiveSnowflakes = 260;

function addSnowflakes() {
    if (!snowLayer) return;
    const flakeBatch = Math.min(4 + winterClickCount * 4, 52);
    for (let index = 0; index < flakeBatch; index += 1) {
        if (snowLayer.childElementCount >= maxActiveSnowflakes) {
            snowLayer.firstElementChild?.remove();
        }
        const flake = document.createElement("span");
        flake.className = "snowflake";
        flake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
        flake.style.setProperty("--snow-size", `${2 + Math.random() * 5}px`);
        flake.style.setProperty("--snow-duration", `${5 + Math.random() * 5}s`);
        flake.style.setProperty("--snow-drift", `${Math.round((Math.random() - 0.5) * 120)}px`);
        flake.style.setProperty("--snow-opacity", `${0.45 + Math.random() * 0.5}`);
        flake.addEventListener("animationend", () => flake.remove(), { once: true });
        snowLayer.append(flake);
    }
}

function triggerWinterEffect() {
    if (!winterOverlay || !snowLayer) return;
    winterOverlay.hidden = false;
    winterOverlay.setAttribute("aria-hidden", "false");
    winterClickCount += 1;
    addSnowflakes();

    window.clearTimeout(winterJoltTimer);
    document.body.classList.remove("winter-jolt");
    void document.body.offsetWidth;
    document.body.classList.add("winter-jolt");
    winterJoltTimer = window.setTimeout(() => {
        document.body.classList.remove("winter-jolt");
    }, 420);

    if (!winterSnowTimer) {
        winterSnowTimer = window.setInterval(addSnowflakes, 900);
    }

    if (winterAudio && winterAudio.paused) {
        winterAudio.loop = true;
        winterAudio.volume = 0.42;
        try {
            const playback = winterAudio.play();
            playback?.catch((error) => {
                console.error("The winter ambient audio could not be played.", error);
            });
        } catch (error) {
            console.error("The winter ambient audio could not be played.", error);
        }
    }
}

let winterLongPressTimer;
let winterLongPressStart = null;
let suppressWinterClick = false;

document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || !(event.target instanceof Element)) return;
    const trigger = event.target.closest("[data-winter-trigger]");
    if (!trigger) return;

    window.clearTimeout(winterLongPressTimer);
    winterLongPressStart = { x: event.clientX, y: event.clientY };
    suppressWinterClick = false;
    winterLongPressTimer = window.setTimeout(() => {
        winterLongPressTimer = undefined;
        suppressWinterClick = true;
        triggerWinterEffect();
    }, 650);
});

document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "touch" || !winterLongPressStart) return;
    if (Math.hypot(event.clientX - winterLongPressStart.x, event.clientY - winterLongPressStart.y) > 12) {
        window.clearTimeout(winterLongPressTimer);
        winterLongPressTimer = undefined;
        winterLongPressStart = null;
    }
});

document.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "touch") return;
    window.clearTimeout(winterLongPressTimer);
    winterLongPressTimer = undefined;
    winterLongPressStart = null;
});

document.addEventListener("pointercancel", () => {
    window.clearTimeout(winterLongPressTimer);
    winterLongPressTimer = undefined;
    winterLongPressStart = null;
    suppressWinterClick = false;
});

document.addEventListener("click", (event) => {
    if (!suppressWinterClick || !(event.target instanceof Element) ||
        !event.target.closest("[data-winter-trigger]")) return;
    event.preventDefault();
    event.stopPropagation();
    suppressWinterClick = false;
}, true);

document.addEventListener("click", (event) => {
    if (winterOverlay?.hidden || !(event.target instanceof Element) ||
        !event.target.closest("[data-winter-trigger]")) return;
    triggerWinterEffect();
});

document.addEventListener("contextmenu", (event) => {
    if (!(event.target instanceof Element) || !event.target.closest("[data-winter-trigger]")) return;
    event.preventDefault();
    const touchLongPressPending = winterLongPressTimer !== undefined;
    window.clearTimeout(winterLongPressTimer);
    winterLongPressTimer = undefined;
    winterLongPressStart = null;
    if (!suppressWinterClick) triggerWinterEffect();
    if (touchLongPressPending) suppressWinterClick = true;
});

winterClose?.addEventListener("click", () => {
    if (winterOverlay) {
        winterOverlay.hidden = true;
        winterOverlay.setAttribute("aria-hidden", "true");
    }
    snowLayer?.replaceChildren();
    winterClickCount = 0;
    window.clearInterval(winterSnowTimer);
    winterSnowTimer = undefined;
    window.clearTimeout(winterJoltTimer);
    document.body.classList.remove("winter-jolt");
    winterAudio?.pause();
    if (winterAudio) winterAudio.currentTime = 0;
});

const dossierFlag = document.querySelector("#dossier-flag");
const archiveOutput = document.querySelector("#pedro-terminal-output");
const archivePrompt = document.querySelector("#pedro-terminal-prompt");
const archiveStatus = document.querySelector("#pedro-terminal-status");
const archiveClose = document.querySelector("#pedro-terminal-close");
const reveal = document.querySelector("#breach-reveal");
const videoScreen = document.querySelector("#breach-video-screen");
const fullscreenVideo = document.querySelector("#breach-video");
const videoStatus = document.querySelector("#breach-video-status");
const videoAction = document.querySelector("#breach-video-action");
const videoClose = document.querySelector("#breach-video-close");
const breachAudio = document.querySelector("#roofbreaking-audio");
const audioStatus = document.querySelector("#breach-audio-status");
const replayAudio = document.querySelector("#breach-replay-audio");
const dismissReveal = document.querySelector("#breach-dismiss");
let simulationTimers = [];
let videoStartTimer;
let simulationRunning = false;
let finalizingSimulation = false;
let pendingFinaleReveal = false;
let pendingVideoStart = false;
let breachRevealActive = false;
let errorAudioContext = null;
let breachAudioBuffer = null;
let breachAudioLoadPromise = null;
let breachSoundSource = null;
let flagTapCount = 0;
let flagTapResetTimer;
let videoWasPlayingBeforeHide = false;

function archiveText(english, russian) {
    const language = document.documentElement.lang;
    return language === "ru" ? russian : contentTranslations[language]?.[english] || english;
}

function writeArchiveLine(line) {
    if (!archiveOutput) return;
    const textLine = document.createElement("span");
    textLine.textContent = `${line}\n`;
    archiveOutput.append(textLine);
    archiveOutput.scrollTop = archiveOutput.scrollHeight;
}

function scheduleSimulation(callback, delay) {
    const timer = window.setTimeout(callback, delay);
    simulationTimers.push(timer);
}

function clearSimulationTimers() {
    simulationTimers.forEach((timer) => window.clearTimeout(timer));
    simulationTimers = [];
}

function setArchivePrompt(value) {
    const promptText = archivePrompt?.firstChild;
    if (promptText) promptText.textContent = value;
}

function openArchiveTerminal() {
    if (!archiveTerminal || archiveTerminal.open) return;
    clearSimulationTimers();
    window.clearTimeout(videoStartTimer);
    window.clearTimeout(flagTapResetTimer);
    flagTapCount = 0;
    finalizingSimulation = false;
    pendingFinaleReveal = false;
    pendingVideoStart = false;
    breachRevealActive = false;
    reveal?.classList.remove("is-active");
    if (reveal) {
        reveal.hidden = true;
        reveal.setAttribute("aria-hidden", "true");
    }
    if (videoScreen) {
        videoScreen.hidden = true;
        videoScreen.setAttribute("aria-hidden", "true");
        videoScreen.classList.remove("is-active");
    }
    closeFullscreenVideo();
    archiveOutput?.replaceChildren();
    setArchivePrompt("GUEST> ");
    if (archiveStatus) archiveStatus.textContent = "";
    archiveTerminal.classList.remove("is-running", "is-error");
    simulationRunning = false;
    archiveTerminalShouldPersist = true;
    archiveTerminal.showModal();
    archiveTerminal.focus();
}

function handleIsraeliFlagActivation() {
    if (dossierFlag?.getAttribute("role") !== "button") return;
    dossierFlag.classList.remove("is-shaking");
    void dossierFlag.offsetWidth;
    dossierFlag.classList.add("is-shaking");
    window.clearTimeout(flagTapResetTimer);
    flagTapCount += 1;
    if (flagTapCount >= 6) {
        openArchiveTerminal();
        return;
    }
    flagTapResetTimer = window.setTimeout(() => {
        flagTapCount = 0;
    }, 3500);
}

dossierFlag?.addEventListener("click", handleIsraeliFlagActivation);
dossierFlag?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    handleIsraeliFlagActivation();
});

function beginArchiveSimulation() {
    if (simulationRunning) return;
    simulationRunning = true;
    if (archiveStatus) {
        archiveStatus.textContent = archiveText(
            "SIMULATION ONLY · No archive or external system is being accessed.",
            "ТОЛЬКО СИМУЛЯЦИЯ · Доступа к архиву или внешним системам нет."
        );
    }
    prepareErrorTone();
    typeArchiveCommand("color a", () => {
        archiveTerminal?.classList.add("is-running");
        typeArchiveCommand(
            "decrypt --region ISRAEL --archive LOS_PEDRILOS --subject PATAKAFACE",
            runArchiveSimulation
        );
    });
}

function typeArchiveCommand(command, onComplete, characterIndex = 0) {
    if (!archiveTerminal?.open) return;
    if (characterIndex >= command.length) {
        writeArchiveLine(`GUEST> ${command}`);
        setArchivePrompt("GUEST> ");
        onComplete();
        return;
    }

    setArchivePrompt(`GUEST> ${command.slice(0, characterIndex + 1)}`);
    scheduleSimulation(
        () => typeArchiveCommand(command, onComplete, characterIndex + 1),
        55
    );
}

function runArchiveSimulation() {
    const language = document.documentElement.lang;
    const progressLines = language === "ru"
        ? [
            "[СИМУЛЯЦИЯ] Подключение к вымышленному архиву…",
            "[СИМУЛЯЦИЯ] Проверка тестового канала…",
            "[СИМУЛЯЦИЯ] Поиск записи LOS PEDRILOS…",
            "[СИМУЛЯЦИЯ] Индексирование тестовых данных…",
            "[СИМУЛЯЦИЯ] Сверка идентификатора PATAKAFACE…",
            "[СИМУЛЯЦИЯ] Декодирование записи дела…",
            "[СИМУЛЯЦИЯ] Чтение метаданных…",
            "[СИМУЛЯЦИЯ] Сбор временной шкалы…",
            "[СИМУЛЯЦИЯ] Проверка целостности записи…",
            "[СИМУЛЯЦИЯ] Обработка результата…",
            "[СИМУЛЯЦИЯ] Поиск упоминаний PATAKAFACE…",
            "[СИМУЛЯЦИЯ] Сопоставление архивных меток…",
            "[СИМУЛЯЦИЯ] Анализ найденной записи…",
            "[СИМУЛЯЦИЯ] Подготовка локального отчёта…",
            "[СИМУЛЯЦИЯ] Сверка даты: 2014…",
            "[СИМУЛЯЦИЯ] Проверка тестового канала…",
            "[СИМУЛЯЦИЯ] Сбор локального отчёта…",
            "[СИМУЛЯЦИЯ] Побег PATAKAFACE из тюрьмы США: 2014 год…",
            "[СИМУЛЯЦИЯ] Ожидание ответа…",
            "[СИМУЛЯЦИЯ] Завершение обработки…"
        ]
        : [
            "[SIM] Connecting to a fictional archive…",
            "[SIM] Checking the test channel…",
            "[SIM] Searching the LOS PEDRILOS record…",
            "[SIM] Indexing simulated data…",
            "[SIM] Matching subject PATAKAFACE…",
            "[SIM] Decoding the case record…",
            "[SIM] Reading metadata…",
            "[SIM] Building a timeline…",
            "[SIM] Checking record integrity…",
            "[SIM] Processing the result…",
            "[SIM] Searching for PATAKAFACE references…",
            "[SIM] Matching archive labels…",
            "[SIM] Analyzing the record…",
            "[SIM] Preparing a local report…",
            "[SIM] Checking date: 2014…",
            "[SIM] Checking the test channel…",
            "[SIM] Compiling the local report…",
            "[SIM] PATAKAFACE escaped a US prison in 2014…",
            "[SIM] Waiting for a response…",
            "[SIM] Finishing the process…"
        ].map((line) => contentTranslations[language]?.[line] || line);
    let lineIndex = 0;

    function writeProgress() {
        if (!archiveTerminal?.open) return;
        if (lineIndex >= progressLines.length) {
            freezeArchiveWithError();
            return;
        }
        writeArchiveLine(progressLines[lineIndex]);
        lineIndex += 1;
        scheduleSimulation(writeProgress, 250);
    }

    writeProgress();
}

function freezeArchiveWithError() {
    archiveTerminal?.classList.remove("is-running");
    archiveTerminal?.classList.add("is-error");
    if (archiveStatus) {
        archiveStatus.textContent = archiveText(
            "Connection frozen.",
            "Соединение остановлено."
        );
    }

    scheduleSimulation(() => {
        writeArchiveLine("ERROR");
        if (archiveStatus) {
            archiveStatus.textContent = archiveText(
                "Unexpected archive response.",
                "Неожиданный ответ архива."
            );
        }
        pendingFinaleReveal = true;
        scheduleSimulation(revealBreach, 950);
        try {
            playErrorTone();
        } catch (error) {
            console.warn("The retro error tone could not be played.", error);
        }
    }, 320);
}

function prepareErrorTone() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    try {
        if (!errorAudioContext) errorAudioContext = new AudioContextConstructor();
        if (errorAudioContext.state === "suspended") {
            errorAudioContext.resume().catch((error) => {
                console.warn("The retro error tone could not be enabled.", error);
            });
        }
        if (breachAudio && !breachAudioLoadPromise) {
            const audioUrl = new URL(breachAudio.getAttribute("src"), document.baseURI);
            breachAudioLoadPromise = fetch(audioUrl)
                .then((response) => {
                    if (!response.ok) throw new Error(`Audio request failed: ${response.status}`);
                    return response.arrayBuffer();
                })
                .then((bytes) => errorAudioContext.decodeAudioData(bytes))
                .then((buffer) => {
                    breachAudioBuffer = buffer;
                    return buffer;
                })
                .catch((error) => {
                    console.error("The breach sound could not be decoded.", error);
                    return null;
                });
        }
    } catch (error) {
        console.warn("The retro error tone could not be prepared.", error);
    }
}

function playErrorTone() {
    if (!errorAudioContext) return;
    const play = () => {
        const now = errorAudioContext.currentTime;
        [{ frequency: 480, start: 0, duration: 0.16 }, { frequency: 285, start: 0.2, duration: 0.22 }]
            .forEach((note) => {
                const oscillator = errorAudioContext.createOscillator();
                const gain = errorAudioContext.createGain();
                const start = now + note.start;
                oscillator.type = "square";
                oscillator.frequency.setValueAtTime(note.frequency, start);
                gain.gain.setValueAtTime(0.16, start);
                gain.gain.exponentialRampToValueAtTime(0.001, start + note.duration);
                oscillator.connect(gain);
                gain.connect(errorAudioContext.destination);
                oscillator.start(start);
                oscillator.stop(start + note.duration);
            });
    };

    if (errorAudioContext.state === "suspended") {
        errorAudioContext.resume().then(play).catch((error) => {
            console.warn("The retro error tone could not be played.", error);
        });
        return;
    }
    play();
}

function revealBreach() {
    if (!reveal) return;
    if (document.hidden) {
        pendingFinaleReveal = true;
        return;
    }
    if (breachRevealActive) return;
    pendingFinaleReveal = false;
    breachRevealActive = true;
    reveal.hidden = false;
    reveal.setAttribute("aria-hidden", "false");
    reveal.classList.remove("is-active");
    void reveal.offsetWidth;
    reveal.classList.add("is-active");

    videoStartTimer = window.setTimeout(showFullscreenVideo, 3000);

    finalizingSimulation = true;
    try {
        playBreachAudio();
    } catch (error) {
        console.error("The breach sound could not be played.", error);
        if (audioStatus) {
            audioStatus.textContent = archiveText(
                "Audio could not start automatically.",
                "Не удалось автоматически включить звук."
            );
        }
        if (replayAudio) replayAudio.hidden = false;
    }

    archiveTerminalShouldPersist = false;
    if (archiveTerminal?.open) {
        archiveTerminal.close();
    } else {
        closeArchiveSimulation();
    }
}

function showFullscreenVideo() {
    if (!videoScreen || !fullscreenVideo) return;
    if (document.hidden) {
        pendingVideoStart = true;
        return;
    }
    if (!videoScreen.hidden) return;
    pendingVideoStart = false;
    stopBreachAudio();
    videoWasPlayingBeforeHide = document.hidden;
    breachRevealActive = false;
    reveal.hidden = true;
    reveal.setAttribute("aria-hidden", "true");
    videoScreen.hidden = false;
    videoScreen.setAttribute("aria-hidden", "false");
    videoScreen.classList.add("is-active");
    if (videoStatus) videoStatus.textContent = "";
    if (videoAction) videoAction.hidden = true;
    if (videoClose) videoClose.hidden = true;
    fullscreenVideo.controls = false;
    fullscreenVideo.currentTime = 0;
    fullscreenVideo.muted = false;
    videoScreen.focus();

    const playback = fullscreenVideo.play();
    if (!playback) {
        showVideoPlayButton();
        showVideoCloseButton();
        return;
    }
    playback.then(() => {
        if (videoAction) videoAction.hidden = true;
    }).catch(handleVideoPlaybackError);
}

function handleVideoPlaybackError(error) {
    if (!fullscreenVideo) return;
    if (error?.name === "NotAllowedError") {
        fullscreenVideo.muted = true;
        const mutedPlayback = fullscreenVideo.play();
        if (mutedPlayback) {
            mutedPlayback.then(() => {
                if (videoAction) {
                    videoAction.textContent = archiveText("Enable video sound", "Включить звук видео");
                    videoAction.hidden = false;
                }
            }).catch((mutedError) => {
                showVideoPlayButton(mutedError);
                showVideoCloseButton();
            });
        } else {
            showVideoPlayButton();
            showVideoCloseButton();
        }
        return;
    }

    showVideoCloseButton();
    if (videoStatus) {
        videoStatus.textContent = archiveText(
            "This video could not be played.",
            "Не удалось воспроизвести это видео."
        );
    }
    showVideoPlayButton(error);
}

function showVideoPlayButton(error) {
    if (videoAction) {
        videoAction.textContent = archiveText("Tap to play video", "Нажмите, чтобы включить видео");
        videoAction.hidden = false;
    }
    if (error && error.name !== "NotAllowedError") {
        console.error("The local Patakaface video could not be played.", error);
    }
}

function showVideoCloseButton() {
    if (videoClose) videoClose.hidden = false;
}

function closeFullscreenVideo() {
    videoWasPlayingBeforeHide = false;
    pendingVideoStart = false;
    breachRevealActive = false;
    fullscreenVideo?.pause();
    if (fullscreenVideo) {
        fullscreenVideo.currentTime = 0;
        fullscreenVideo.muted = false;
        fullscreenVideo.controls = false;
    }
    if (videoScreen) {
        videoScreen.hidden = true;
        videoScreen.setAttribute("aria-hidden", "true");
        videoScreen.classList.remove("is-active");
    }
    if (videoClose) videoClose.hidden = true;
}

function stopBreachAudio() {
    breachAudio?.pause();
    if (breachAudio) {
        breachAudio.currentTime = 0;
        breachAudio.muted = false;
        breachAudio.volume = 1;
    }
    if (!breachSoundSource) return;
    try {
        breachSoundSource.stop();
    } catch (error) {
        console.warn("The breach sound could not be stopped.", error);
    }
    breachSoundSource = null;
}

function playBreachAudio() {
    if (!breachAudio) return;
    const showAudioFallback = (error) => {
        if (audioStatus) {
            audioStatus.textContent = archiveText(
                "Audio could not start automatically.",
                "Не удалось автоматически включить звук."
            );
        }
        if (replayAudio) replayAudio.hidden = false;
        if (error) console.error("The breach sound could not be played.", error);
    };
    const playDecodedAudio = (buffer) => {
        if (!buffer || !errorAudioContext) {
            playElementAudio();
            return;
        }
        try {
            if (breachSoundSource) breachSoundSource.stop();
            const source = errorAudioContext.createBufferSource();
            source.buffer = buffer;
            source.connect(errorAudioContext.destination);
            source.onended = () => {
                if (breachSoundSource === source) breachSoundSource = null;
            };
            breachSoundSource = source;
            source.start();
            if (audioStatus) audioStatus.textContent = "";
            if (replayAudio) replayAudio.hidden = true;
        } catch (error) {
            showAudioFallback(error);
        }
    };
    const playElementAudio = () => {
        breachAudio.loop = false;
        breachAudio.muted = false;
        breachAudio.volume = 1;
        breachAudio.currentTime = 0;
        const playback = breachAudio.play();
        if (!playback) {
            showAudioFallback();
            return;
        }
        playback.then(() => {
            if (audioStatus) audioStatus.textContent = "";
            if (replayAudio) replayAudio.hidden = true;
        }).catch(showAudioFallback);
    };
    const startPlayback = (buffer) => {
        if (!errorAudioContext) {
            playElementAudio();
            return;
        }
        if (errorAudioContext.state === "suspended") {
            errorAudioContext.resume()
                .then(() => playDecodedAudio(buffer))
                .catch(showAudioFallback);
            return;
        }
        playDecodedAudio(buffer);
    };

    if (breachAudioBuffer) {
        startPlayback(breachAudioBuffer);
    } else if (breachAudioLoadPromise) {
        breachAudioLoadPromise.then(startPlayback);
    } else {
        playElementAudio();
    }
}

function closeArchiveSimulation() {
    if (document.hidden && archiveTerminalShouldPersist) return;
    archiveTerminalShouldPersist = false;
    if (!finalizingSimulation) pendingFinaleReveal = false;
    clearSimulationTimers();
    window.clearTimeout(flagTapResetTimer);
    simulationRunning = false;
    const preserveVideoTimer = finalizingSimulation;
    finalizingSimulation = false;
    if (!preserveVideoTimer) {
        window.clearTimeout(videoStartTimer);
    }
}

function handlePageVisibilityChange() {
    if (document.hidden) {
        if (reveal && !reveal.hidden && breachRevealActive && videoScreen?.hidden) {
            pendingVideoStart = true;
            window.clearTimeout(videoStartTimer);
        }
        if (
            videoScreen &&
            !videoScreen.hidden &&
            fullscreenVideo &&
            !fullscreenVideo.paused &&
            !fullscreenVideo.ended
        ) videoWasPlayingBeforeHide = true;
        return;
    }

    if (pendingFinaleReveal) {
        clearSimulationTimers();
        revealBreach();
        return;
    }
    if (pendingVideoStart) {
        window.clearTimeout(videoStartTimer);
        videoStartTimer = window.setTimeout(showFullscreenVideo, 3000);
    }

    if (terminalShouldPersist && terminal && !terminal.open) {
        terminal.showModal();
        terminalInput?.focus();
    }
    if (archiveTerminalShouldPersist && archiveTerminal && !archiveTerminal.open) {
        archiveTerminal.showModal();
        archiveTerminal.focus();
    }

    if (!videoWasPlayingBeforeHide) return;
    videoWasPlayingBeforeHide = false;
    if (!videoScreen || videoScreen.hidden || !fullscreenVideo || fullscreenVideo.ended || !fullscreenVideo.paused) return;
    const playback = fullscreenVideo.play();
    if (playback) playback.catch(handleVideoPlaybackError);
}

terminal?.addEventListener("close", () => {
    if (!document.hidden) terminalShouldPersist = false;
});

archiveTerminal?.addEventListener("keydown", (event) => {
    event.preventDefault();
    beginArchiveSimulation();
});

archiveTerminal?.addEventListener("pointerdown", (event) => {
    if (event.target === archiveClose) return;
    beginArchiveSimulation();
});

archiveClose?.addEventListener("click", () => archiveTerminal?.close());
archiveTerminal?.addEventListener("cancel", (event) => event.preventDefault());
archiveTerminal?.addEventListener("close", closeArchiveSimulation);
fullscreenVideo?.addEventListener("ended", () => {
    videoWasPlayingBeforeHide = false;
    fullscreenVideo.controls = true;
    showVideoCloseButton();
});
fullscreenVideo?.addEventListener("play", () => {
    fullscreenVideo.controls = false;
    if (!document.hidden) videoWasPlayingBeforeHide = true;
});
fullscreenVideo?.addEventListener("pause", () => {
    if (!document.hidden) videoWasPlayingBeforeHide = false;
});
replayAudio?.addEventListener("click", playBreachAudio);
videoAction?.addEventListener("click", () => {
    if (!fullscreenVideo) return;
    if (!fullscreenVideo.paused && fullscreenVideo.muted) {
        fullscreenVideo.muted = false;
        videoAction.hidden = true;
        return;
    }
    fullscreenVideo.muted = false;
    const playback = fullscreenVideo.play();
    if (playback) {
        playback.then(() => {
            videoAction.hidden = true;
            if (videoStatus) videoStatus.textContent = "";
        }).catch(handleVideoPlaybackError);
    } else {
        showVideoPlayButton();
        showVideoCloseButton();
    }
});
videoClose?.addEventListener("click", closeFullscreenVideo);
videoScreen?.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    if (!videoClose?.hidden) closeFullscreenVideo();
});
dismissReveal?.addEventListener("click", () => {
    pendingFinaleReveal = false;
    pendingVideoStart = false;
    breachRevealActive = false;
    reveal.hidden = true;
    reveal.setAttribute("aria-hidden", "true");
    reveal.classList.remove("is-active");
    window.clearTimeout(videoStartTimer);
    stopBreachAudio();
});
reveal?.addEventListener("click", (event) => {
    if (event.target === reveal) dismissReveal?.click();
});

document.addEventListener("visibilitychange", handlePageVisibilityChange);

console.info("%cPATAKYNO / ARCHIVE OPEN", "color:#a7e8ba;font:12px monospace");
