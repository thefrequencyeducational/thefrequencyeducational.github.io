
"use strict";

// Standalone demo voting flow.
// No votes are stored or submitted.

(() => {
    const songs = {
        garrix: "High On Life — Martin Garrix",
        charlotte: "The Age Of Now — Charlotte de Witte",
        tiesto: "All Nighter — Tiësto",
        amelie: "Falling — Amelie Lens"
    };

    const titles = [
        "Choose your favourite track",
        "Choose the moment",
        "Choose the vibe",
        "Confirm your Frequency Pick"
    ];

    const descriptions = [
        "Which track deserves a place in this week's Fan Frequency Pick?",
        "When would you most like to hear your chosen track?",
        "What energy should that moment bring?",
        "Review your choices before confirming your pick."
    ];

    const state = {
        track: "",
        moment: "",
        vibe: "",
        step: 0
    };

    const stages = [
        "voteStageOne",
        "voteStageTwo",
        "voteStageThree",
        "voteStageFour"
    ].map(id => document.getElementById(id));

    const next = document.getElementById("voteNext");
    const back = document.getElementById("voteBack");
    const status = document.getElementById("voteStatus");
    const heading = document.getElementById("voteStepTitle");
    const area = document.getElementById("voteWizard");

    // Select an option.

    function setSelection(attribute, value, stateKey) {
        state[stateKey] = value;

        document.querySelectorAll(
            `[data-${attribute}]`
        ).forEach(button => {
            const chosen =
                button.dataset[attribute] === value;

            button.classList.toggle(
                "selected",
                chosen
            );

            button.setAttribute(
                "aria-pressed",
                String(chosen)
            );
        });

        updateButtons();
    }

    // Enable Continue when an answer is selected.

    function updateButtons() {
        const valid = [
            state.track,
            state.moment,
            state.vibe,
            state.track && state.moment && state.vibe
        ];

        next.disabled = !valid[state.step];

        next.innerHTML = state.step === 3
            ? 'Confirm My Pick <span aria-hidden="true">→</span>'
            : 'Continue <span aria-hidden="true">→</span>';

        status.textContent = [
            state.track
                ? `Selected: ${songs[state.track]}`
                : "Choose one track to continue.",

            state.moment
                ? `Selected: ${state.moment}`
                : "Choose your preferred moment.",

            state.vibe
                ? `Selected: ${state.vibe}`
                : "Choose the energy of your track.",

            "Your choices are ready."
        ][state.step];
    }

    // Display the current step.

    function showStep() {
        stages.forEach((stage, index) => {
            stage.hidden = state.step !== index;
        });

        heading.textContent = titles[state.step];

        document.getElementById(
            "voteStepDescription"
        ).textContent = descriptions[state.step];

        document.getElementById(
            "voteEyebrow"
        ).textContent =
            `YOUR PICK · STEP ${state.step + 1} OF 4`;

        document.getElementById(
            "voteStepCount"
        ).textContent =
            `0${state.step + 1} / 04`;

        document.querySelectorAll(
            ".vote-step-progress span"
        ).forEach((item, index) => {
            item.classList.toggle(
                "is-current",
                index === state.step
            );

            item.classList.toggle(
                "is-done",
                index < state.step
            );
        });

        back.hidden = state.step === 0;

        // Update summary on step 4.

        
if (state.step === 3) {
    document.getElementById("recapSong").textContent =
        songs[state.track];

    document.getElementById("recapMoment").textContent =
        state.moment;

    document.getElementById("recapVibe").textContent =
        state.vibe;

    // Change the final card based on the chosen vibe
    const vibeStyles = {
        "High Energy": {
            icon: "🔥",
            background: "linear-gradient(145deg, #542c38, #21172d)",
            border: "#ff8069"
        },
        "Emotional": {
            icon: "💙",
            background: "linear-gradient(145deg, #173c68, #101c3a)",
            border: "#62b5ff"
        },
        "Underground": {
            icon: "🌀",
            background: "linear-gradient(145deg, #382c5d, #17162f)",
            border: "#ae89ff"
        },
        "Feel-Good": {
            icon: "✨",
            background: "linear-gradient(145deg, #23544d, #102d35)",
            border: "#65e4bd"
        }
    };

    const style = vibeStyles[state.vibe];
    const recap = document.querySelector(".vote-recap");
    const icon = document.querySelector(".vote-recap-wave");

    if (style && recap && icon) {
        icon.textContent = style.icon;
        recap.style.background = style.background;
        recap.style.borderColor = style.border;
        icon.style.color = style.border;
    }
}


        updateButtons();

        area.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // Step 1: Track selection.

    document.querySelectorAll(
        "[data-track]"
    ).forEach(button => {
        button.addEventListener("click", () => {
            setSelection(
                "track",
                button.dataset.track,
                "track"
            );
        });
    });

    // Step 2: Moment selection.

    document.querySelectorAll(
        "[data-moment]"
    ).forEach(button => {
        button.addEventListener("click", () => {
            setSelection(
                "moment",
                button.dataset.moment,
                "moment"
            );
        });
    });

    // Step 3: Vibe selection.

    document.querySelectorAll(
        "[data-vibe]"
    ).forEach(button => {
        button.addEventListener("click", () => {
            setSelection(
                "vibe",
                button.dataset.vibe,
                "vibe"
            );
        });
    });

    // Support URLs such as vote.html?track=garrix.

    const preselected = new URLSearchParams(
        location.search
    ).get("track");

    if (Object.hasOwn(songs, preselected)) {
        setSelection(
            "track",
            preselected,
            "track"
        );
    }

    // Continue or confirm.

    next.addEventListener("click", () => {
        if (next.disabled) {
            return;
        }

        if (state.step < 3) {
            state.step++;
            showStep();
            return;
        }

        document.getElementById(
            "confirmationText"
        ).textContent =
            `${songs[state.track]} · ` +
            `${state.moment} · ${state.vibe}`;

        document.getElementById(
            "voteWizardActions"
        ).hidden = true;

        stages[3].hidden = true;

        document.getElementById(
            "voteConfirmation"
        ).hidden = false;

        document.getElementById(
            "voteConfirmation"
        ).scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // Back button.

    back.addEventListener("click", () => {
        if (state.step > 0) {
            state.step--;
            showStep();
        }
    });

    // Reset voting experience.

    document.getElementById(
        "voteAgain"
    ).addEventListener("click", () => {
        state.track = "";
        state.moment = "";
        state.vibe = "";
        state.step = 0;

        document.querySelectorAll(
            "[data-track], [data-moment], [data-vibe]"
        ).forEach(button => {
            button.classList.remove("selected");

            button.setAttribute(
                "aria-pressed",
                "false"
            );
        });

        document.getElementById(
            "voteConfirmation"
        ).hidden = true;

        document.getElementById(
            "voteWizardActions"
        ).hidden = false;

        document.getElementById(
            "shareFeedback"
        ).textContent = "";

        showStep();
    });

    // Share or copy the final pick.

    document.getElementById(
        "shareVote"
    ).addEventListener("click", async () => {
        const message =
            `My Fan Frequency Pick 🎶\n` +
            `Track: ${songs[state.track]}\n` +
            `Moment: ${state.moment}\n` +
            `Vibe: ${state.vibe}\n` +
            `200 countries. One signal. Find yours.\n` +
            `https://thefrequencyeducational.github.io/vote.html`;

        const feedback = document.getElementById(
            "shareFeedback"
        );

        try {
            if (navigator.share) {
                await navigator.share({
                    title: "My Fan Frequency Pick",
                    text: message
                });

                feedback.textContent = "";
            } else if (
                navigator.clipboard &&
                window.isSecureContext
            ) {
                await navigator.clipboard.writeText(
                    message
                );

                feedback.textContent =
                    "Your pick was copied. Share it anywhere!";
            } else {
                throw new Error(
                    "Clipboard unavailable"
                );
            }
        } catch (error) {
            if (error.name === "AbortError") {
                return;
            }

            feedback.textContent =
                "Sharing unavailable. You can screenshot your pick above.";
        }
    });

    updateButtons();
})();
