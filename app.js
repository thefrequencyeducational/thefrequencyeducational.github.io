"use strict";

const page = document.body.dataset.page;
const currentLink = document.querySelector(`[data-nav="${page}"]`);

if (currentLink) {
    currentLink.classList.add("active");
}

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        const open = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(open));
    });

    mainNav.addEventListener("click", event => {
        if (!event.target.closest("a")) return;

        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
}

if (page === "home") {
    const waves = document.getElementById("waveLines");

    const paths = [
        "M0 77 C180 30 300 110 480 68 S790 25 960 70 S1240 100 1440 52",
        "M0 83 C180 36 300 116 480 74 S790 31 960 76 S1240 106 1440 58",
        "M0 89 C180 42 300 122 480 80 S790 37 960 82 S1240 112 1440 64",
        "M0 95 C180 48 300 128 480 86 S790 43 960 88 S1240 118 1440 70",
        "M0 71 C180 24 300 104 480 62 S790 19 960 64 S1240 94 1440 46",
        "M0 65 C180 18 300 98 480 56 S790 13 960 58 S1240 88 1440 40"
    ];

    if (waves) {
        paths.forEach(d => {
            const line = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "path"
            );

            line.setAttribute("d", d);
            waves.appendChild(line);
        });
    }

    const videoDialog = document.getElementById("videoDialog");
    const watchButton = document.getElementById("watchBtn");
    const closeButton = document.querySelector("[data-close-video]");

    if (videoDialog) {
        if (watchButton) {
            watchButton.addEventListener("click", () => {
                videoDialog.showModal();
            });
        }

        const closeVideo = () => {
            const video = videoDialog.querySelector("video");

            if (video) {
                video.pause();
            }

            videoDialog.close();
        };

        if (closeButton) {
            closeButton.addEventListener("click", closeVideo);
        }

        videoDialog.addEventListener("click", event => {
            if (event.target === videoDialog) {
                closeVideo();
            }
        });

        videoDialog.addEventListener("close", () => {
            const video = videoDialog.querySelector("video");

            if (video) {
                video.pause();
            }
        });
    }
}

if (page === "profile") {
    const genres = [
        "House",
        "Techno",
        "Trance",
        "EDM",
        "Drum & Bass",
        "Melodic Techno",
        "Progressive House",
        "Hardstyle",
        "Afro House",
        "Psytrance",
        "UK Garage",
        "Deep House"
    ];

    const moods = [
        "Energetic",
        "Euphoric",
        "Deep",
        "Chill",
        "Uplifting",
        "Hypnotic"
    ];

    const artists = [
        ["Martin Garrix", "artist-martin.webp"],
        ["Charlotte de Witte", "artist-charlotte.webp"],
        ["Tiësto", "artist-tiesto.webp"],
        ["Amelie Lens", "artist-amelie.webp"]
    ];

    const vibes = [
        ["Mainstage Energy", "Big crowds and big tracks"],
        ["Freedom & Unity", "Good music with good people"],
        ["Discover & Explore", "Finding something new"],
        ["Sunset to Night", "From sunset sets to late nights"]
    ];

    const steps = [
        ["Choose your genres", "Pick as many as you like."],
        ["Choose your mood", "Pick one."],
        ["Pick your favorite artists", "Choose at least one."],
        ["Define your festival vibe", "Which one sounds most like you?"]
    ];

    const $ = id => document.getElementById(id);

    const content = $("wizardContent");
    const nextButton = $("nextStep");
    const backButton = $("backStep");
    const feedback = $("wizardFeedback");

    const answers = {
        genres: [],
        mood: "",
        artists: [],
        vibe: ""
    };

    let step = 0;

    function sceneDetails() {
        if (answers.vibe === "Discover & Explore") {
            return [
                "Discovery",
                "You like finding artists you haven't heard before."
            ];
        }

        if (answers.vibe === "Freedom & Unity") {
            return [
                "One World",
                "For you, music is better when it's shared."
            ];
        }

        if (answers.vibe === "Sunset to Night") {
            return [
                "Afterglow",
                "You'd stay for the sunset set and the closing track."
            ];
        }

        if (
            answers.genres.includes("Techno") ||
            answers.genres.includes("Melodic Techno")
        ) {
            return [
                "After Hours",
                "Your picks lean towards techno and late-night sets."
            ];
        }

        return [
            "Mainstage",
            "Big tracks and festival energy are your thing."
        ];
    }

    function updatePreview() {
        const traits = [
            answers.mood,
            answers.vibe
        ].filter(Boolean);

        $("previewTraits").innerHTML = traits.length
            ? traits.map(value => `<span class="tag">${value}</span>`).join("")
            : '<span class="tag muted-tag">Your mood</span>';

        $("previewGenres").innerHTML = answers.genres.length
            ? answers.genres.map(value => `<span class="tag">${value}</span>`).join("")
            : '<span class="tag muted-tag">Select a genre</span>';

        const [name, description] = sceneDetails();

        $("previewScene").textContent = answers.genres.length
            ? name
            : "Your scene awaits";

        $("previewDescription").textContent = answers.genres.length
            ? description
            : "Choose a few options to see your result.";
    }

    function selectionButton(label, type, selected, extra = "") {
        return `
            <button
                type="button"
                class="choice ${extra} ${selected ? "selected" : ""}"
                data-choice="${type}"
                data-value="${label}"
                aria-pressed="${selected}"
            >
                <span>${label}</span>
                <span class="checkmark">✓</span>
            </button>
        `;
    }

    function showStep() {
        $("wizardEyebrow").textContent = `STEP ${step + 1} OF 4`;
        $("wizardHeading").textContent = steps[step][0];
        $("wizardHelp").textContent = steps[step][1];

        feedback.textContent = "";

        backButton.style.visibility = step === 0
            ? "hidden"
            : "visible";

        nextButton.innerHTML = step === 3
            ? 'Create My Signal <span>→</span>'
            : 'Next Step <span>→</span>';

        document.querySelectorAll(".progress-item").forEach((item, index) => {
            item.classList.toggle("active", index === step);
            item.classList.toggle("done", index < step);
        });

        if (step === 0) {
            content.innerHTML = `
                <h3>Your music</h3>

                <p class="subcopy">
                    Choose the genres you listen to.
                </p>

                <div class="choice-grid">
                    ${genres.map(name =>
                        selectionButton(
                            name,
                            "genre",
                            answers.genres.includes(name)
                        )
                    ).join("")}
                </div>
            `;
        } else if (step === 1) {
            content.innerHTML = `
                <h3>Pick a mood</h3>

                <p class="subcopy">
                    What do you usually go for?
                </p>

                <div class="choice-grid">
                    ${moods.map(name =>
                        selectionButton(
                            name,
                            "mood",
                            answers.mood === name,
                            "mood-choice"
                        )
                    ).join("")}
                </div>
            `;
        } else if (step === 2) {
            content.innerHTML = `
                <h3>Artists you like</h3>

                <p class="subcopy">
                    Pick one or more from our list.
                </p>

                <div class="artist-choice-grid">
                    ${artists.map(([name, photo]) => `
                        <button
                            type="button"
                            class="artist-choice ${answers.artists.includes(name) ? "selected" : ""}"
                            data-choice="artist"
                            data-value="${name}"
                            aria-pressed="${answers.artists.includes(name)}"
                        >
                            <img src="assets/${photo}" alt="">

                            <span class="choice-tick">
                                ${answers.artists.includes(name) ? "✓" : ""}
                            </span>

                            <strong>${name}</strong>
                        </button>
                    `).join("")}
                </div>
            `;
        } else {
            content.innerHTML = `
                <h3>Pick your festival vibe</h3>

                <p class="subcopy">
                    Choose the experience you'd go for.
                </p>

                <div class="vibe-choice-grid">
                    ${vibes.map(([name, detail]) => `
                        <button
                            type="button"
                            class="vibe-choice ${answers.vibe === name ? "selected" : ""}"
                            data-choice="vibe"
                            data-value="${name}"
                            aria-pressed="${answers.vibe === name}"
                        >
                            <span>✧</span>

                            <span>
                                <strong>${name}</strong>
                                <small>${detail}</small>
                            </span>
                        </button>
                    `).join("")}
                </div>
            `;
        }

        updatePreview();
    }

    function updateChoiceButtons(type) {
        content.querySelectorAll(`[data-choice="${type}"]`).forEach(button => {
            const value = button.dataset.value;

            const selected = type === "genre"
                ? answers.genres.includes(value)
                : type === "artist"
                    ? answers.artists.includes(value)
                    : type === "mood"
                        ? answers.mood === value
                        : answers.vibe === value;

            button.classList.toggle("selected", selected);
            button.setAttribute("aria-pressed", String(selected));

            const check = button.querySelector(".choice-tick");

            if (check) {
                check.textContent = selected ? "✓" : "";
            }
        });
    }

    content.addEventListener("click", event => {
        const button = event.target.closest("[data-choice]");

        if (!button) {
            return;
        }

        const value = button.dataset.value;
        const type = button.dataset.choice;

        if (type === "genre" || type === "artist") {
            const list = type === "genre"
                ? answers.genres
                : answers.artists;

            const index = list.indexOf(value);

            if (index === -1) {
                list.push(value);
            } else {
                list.splice(index, 1);
            }
        } else if (type === "mood") {
            answers.mood = value;
        } else if (type === "vibe") {
            answers.vibe = value;
        }

        feedback.textContent = "";
        updateChoiceButtons(type);
        updatePreview();
    });

    function showResult() {
        const [name, description] = sceneDetails();

        document.querySelector(".wizard-heading").hidden = true;
        document.querySelector(".progress-track").hidden = true;

        backButton.parentElement.hidden = true;
        feedback.hidden = true;

        const tags = [
            ...answers.genres,
            answers.mood,
            answers.vibe
        ];

        content.innerHTML = `
            <div class="result-card">
                <div class="result-icon">≋</div>

                <p
                    class="eyebrow eyebrow-gold"
                    style="justify-content:center"
                >
                    YOUR SIGNAL
                </p>

                <h3>${name}</h3>

                <p>${description}</p>

                <div class="result-tags">
                    ${tags.map(tag =>
                        `<span class="tag">${tag}</span>`
                    ).join("")}
                </div>

                <p>
                    Your artists: ${answers.artists.join(", ")}.
                </p>

                <div class="result-actions">
                    <a class="btn btn-coral" href="vote.html">
                        Vote for Fan Frequency Pick
                        <span>→</span>
                    </a>

                    <button
                        class="btn btn-outline"
                        id="startOver"
                        type="button"
                    >
                        Start Again
                    </button>
                </div>
            </div>
        `;
    }

    content.addEventListener("click", event => {
        if (!event.target.closest("#startOver")) {
            return;
        }

        answers.genres.length = 0;
        answers.artists.length = 0;
        answers.mood = "";
        answers.vibe = "";

        step = 0;

        document.querySelector(".wizard-heading").hidden = false;
        document.querySelector(".progress-track").hidden = false;

        backButton.parentElement.hidden = false;
        feedback.hidden = false;

        showStep();
    });

    backButton.addEventListener("click", () => {
        if (step > 0) {
            step--;
            showStep();
        }
    });

    nextButton.addEventListener("click", () => {
        const completed = [
            answers.genres.length > 0,
            !!answers.mood,
            answers.artists.length > 0,
            !!answers.vibe
        ];

        if (!completed[step]) {
            feedback.textContent = [
                "Pick at least one genre.",
                "Pick a mood.",
                "Pick at least one artist.",
                "Pick a festival vibe."
            ][step];

            return;
        }

        if (step === 3) {
            showResult();
        } else {
            step++;
            showStep();
        }
    });

    showStep();
}

if (page === "vote") {
    const songs = {
        garrix: "High On Life — Martin Garrix",
        charlotte: "The Age Of Now — Charlotte de Witte",
        tiesto: "All Nighter — Tiësto",
        amelie: "Falling — Amelie Lens"
    };

    const voteGrid = document.getElementById("voteGrid");
    const voteAction = document.getElementById("voteAction");
    const confirmation = document.getElementById("voteConfirmation");
    const submit = document.getElementById("submitVote");
    const status = document.getElementById("voteStatus");

    let selected = "";

    function chooseTrack(key) {
        if (!songs[key]) {
            return;
        }

        selected = key;

        voteGrid.querySelectorAll(".track-card").forEach(button => {
            const chosen = button.dataset.track === key;

            button.classList.toggle("selected", chosen);
            button.setAttribute("aria-pressed", String(chosen));
        });

        submit.disabled = false;
        status.textContent = `Selected: ${songs[key]}`;
    }

   document.querySelectorAll(".track-card").forEach(card => {
    card.addEventListener("click", () => {
        chooseTrack(card.dataset.track);
    });
});

    const initialTrack = new URLSearchParams(location.search).get("track");

    if (initialTrack) {
        chooseTrack(initialTrack);
    }

    submit.addEventListener("click", () => {
        if (!selected) {
            return;
        }

        document.getElementById("confirmationText").textContent =
            `You picked ${songs[selected]}. Thanks for voting!`;

        voteGrid.hidden = true;
        voteAction.hidden = true;
        confirmation.hidden = false;

        confirmation.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    document.getElementById("voteAgain").addEventListener("click", () => {
        selected = "";

        voteGrid.hidden = false;
        voteAction.hidden = false;
        confirmation.hidden = true;

        submit.disabled = true;

        status.textContent =
            "Choose one of the tracks above to cast your vote.";

        voteGrid.querySelectorAll(".track-card").forEach(button => {
            button.classList.remove("selected");
            button.setAttribute("aria-pressed", "false");
        });

        voteGrid.scrollIntoView({
            behavior: "smooth"
        });
    });
}