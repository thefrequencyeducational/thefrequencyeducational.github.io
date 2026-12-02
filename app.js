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
        
const watchBtn = document.getElementById("watchBtn");

if (watchBtn) {
    watchBtn.addEventListener("click", () => {
        window.location.href = "paid-ad.html";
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
    const genres = ["House", "Techno", "Trance", "EDM", "Drum & Bass", "Melodic Techno", "Progressive House", "Hardstyle", "Afro House", "Psytrance", "UK Garage", "Deep House"];
    const moods = ["Energetic", "Euphoric", "Deep", "Chill", "Uplifting", "Hypnotic"];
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
        ["Let's get to know you", "Let's start with a few details about you."],
        ["Choose your genres", "Pick as many as you like."],
        ["Choose your mood", "Pick one."],
        ["Pick your favourite artists", "Choose at least one."],
        ["Define your festival vibe", "Which experience sounds most like you?"]
    ];
    const people = [
        { name: "Alex", age: 24, city: "Amsterdam", initials: "AL", genres: ["House", "Progressive House", "EDM"], mood: "Euphoric", vibe: "Mainstage Energy", quote: "The best moments are the ones you share." },
        { name: "Maya", age: 23, city: "Brussels", initials: "MY", genres: ["Techno", "Melodic Techno", "Deep House"], mood: "Hypnotic", vibe: "Sunset to Night", quote: "One more set, then one more." },
        { name: "Noah", age: 26, city: "Berlin", initials: "NO", genres: ["Techno", "Hardstyle", "Drum & Bass"], mood: "Energetic", vibe: "Mainstage Energy", quote: "Meet me somewhere near the speakers." },
        { name: "Lena", age: 27, city: "Munich", initials: "LE", genres: ["Trance", "House", "Progressive House"], mood: "Uplifting", vibe: "Freedom & Unity", quote: "Good music feels better with good people." },
        { name: "Sam", age: 22, city: "Antwerp", initials: "SA", genres: ["Afro House", "Deep House", "UK Garage"], mood: "Chill", vibe: "Discover & Explore", quote: "Here to find my next favourite sound." },
        { name: "Jules", age: 25, city: "Paris", initials: "JU", genres: ["Psytrance", "Trance", "EDM"], mood: "Energetic", vibe: "Sunset to Night", quote: "New people, new sounds, same energy." }
    ];
    const $ = id => document.getElementById(id);
    const content = $("wizardContent");
    const nextButton = $("nextStep");
    const backButton = $("backStep");
    const feedback = $("wizardFeedback");
    const answers = { name: "", age: "", gender: "", social: "", genres: [], mood: "", artists: [], vibe: "" };
    let step = 0;

    const safe = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

    
function sceneDetails() {
    if (answers.vibe === "Discover & Explore") {
        return [
            "The Explorer",
            "You're always searching for new sounds and artists."
        ];
    }

    if (answers.vibe === "Freedom & Unity") {
        return [
            "The Connector",
            "For you, music is all about bringing people together."
        ];
    }

    if (answers.vibe === "Sunset to Night") {
        return [
            "The Dreamer",
            "You live for the atmosphere and unforgettable moments."
        ];
    }

    if (
        answers.genres.includes("Techno") ||
        answers.genres.includes("Melodic Techno")
    ) {
        return [
            "The Night Owl",
            "You love deep bass, late nights and underground energy."
        ];
    }

    return [
        "The Raver",
        "Big crowds, powerful drops and endless energy are your thing."
    ];
}


    function updatePreview() {
        const traits = [answers.mood, answers.vibe].filter(Boolean);
        $("previewTraits").innerHTML = traits.length
            ? traits.map(value => `<span class="tag">${safe(value)}</span>`).join("")
            : '<span class="tag muted-tag">Your mood</span>';
        $("previewGenres").innerHTML = answers.genres.length
            ? answers.genres.map(value => `<span class="tag">${safe(value)}</span>`).join("")
            : '<span class="tag muted-tag">Select a genre</span>';
        const [name, description] = sceneDetails();
        $("previewScene").textContent = answers.genres.length ? name : "Your scene awaits";
        $("previewDescription").textContent = answers.genres.length ? description : "Choose a few options to see your result.";
    }

    function choiceButton(label, type, selected, extra = "") {
        return `<button type="button" class="choice ${extra} ${selected ? "selected" : ""}" data-choice="${type}" data-value="${safe(label)}" aria-pressed="${selected}"><span>${safe(label)}</span><span class="checkmark">✓</span></button>`;
    }

    function savePersonalFields() {
        if (step !== 0) return;
        for (const field of ["name", "age", "gender", "social"]) {
            const el = $("field-" + field);
            if (el) answers[field] = el.value.trim();
        }
    }

    function showStep() {
        $("wizardEyebrow").textContent = `STEP ${step + 1} OF 5`;
        $("wizardHeading").textContent = steps[step][0];
        $("wizardHelp").textContent = steps[step][1];
        feedback.textContent = "";
        backButton.style.visibility = step === 0 ? "hidden" : "visible";
        nextButton.innerHTML = step === 4 ? 'Create My Signal <span>→</span>' : 'Next Step <span>→</span>';
        document.querySelectorAll(".progress-item").forEach((item, index) => {
            item.classList.toggle("active", index === step);
            item.classList.toggle("done", index < step);
        });

        if (step === 0) {
            content.innerHTML = `
                <h3>First, the basics</h3>
                <p class="subcopy">Tell us a little about yourself.</p>
                <div class="profile-fields">
                    <label class="field-label" for="field-name">First name <span>*</span>
                        <input id="field-name" type="text" placeholder="Your first name" maxlength="40" autocomplete="off" value="${safe(answers.name)}" required>
                    </label>
                    <label class="field-label" for="field-age">Age <span>*</span>
                        <input id="field-age" type="number" placeholder="Your age" min="16" max="100" inputmode="numeric" value="${safe(answers.age)}" required>
                    </label>
                    <label class="field-label" for="field-gender">Gender <span>*</span>
                        <select id="field-gender" required>
                            <option value="">Select an option</option>
                            ${["Woman", "Man", "Non-binary", "Prefer not to say"].map(g => `<option value="${g}" ${answers.gender === g ? "selected" : ""}>${g}</option>`).join("")}
                        </select>
                    </label>
                    <label class="field-label" for="field-social">Social media (optional)
                        <input id="field-social" type="text" maxlength="70" placeholder="@yourusername" autocomplete="off" value="${safe(answers.social)}">
                    </label>
                </div>
                </div>`;
        } else if (step === 1) {
            content.innerHTML = `<h3>Your music</h3><p class="subcopy">Choose the genres you listen to.</p><div class="choice-grid">${genres.map(g => choiceButton(g, "genre", answers.genres.includes(g))).join("")}</div>`;
        } else if (step === 2) {
            content.innerHTML = `<h3>Pick a mood</h3><p class="subcopy">What do you usually go for?</p><div class="choice-grid">${moods.map((name, index) => {
    const icons = ["⚡", "✨", "🌊", "🌙", "☀️", "🌀"];

    return `
        <button
            type="button"
            class="choice mood-choice ${answers.mood === name ? "selected" : ""}"
            data-choice="mood"
            data-value="${name}"
            aria-pressed="${answers.mood === name}"
        >
            <span class="mood-icon">${icons[index]}</span>
            <span>${name}</span>
            <span class="checkmark">✓</span>
        </button>
    `;
}).join("")}}</div>`;
        } else if (step === 3) {
            content.innerHTML = `<h3>Artists you like</h3><p class="subcopy">Pick one or more from our list.</p><div class="artist-choice-grid">${artists.map(([name, photo]) => `<button type="button" class="artist-choice ${answers.artists.includes(name) ? "selected" : ""}" data-choice="artist" data-value="${safe(name)}" aria-pressed="${answers.artists.includes(name)}"><img src="assets/${photo}" alt=""><span class="choice-tick">${answers.artists.includes(name) ? "✓" : ""}</span><strong>${safe(name)}</strong></button>`).join("")}</div>`;
        } else {
            content.innerHTML = `<h3>Pick your festival vibe</h3><p class="subcopy">Choose the experience you'd go for.</p><div class="vibe-choice-grid">${vibes.map(([name, detail]) => `<button type="button" class="vibe-choice ${answers.vibe === name ? "selected" : ""}" data-choice="vibe" data-value="${safe(name)}" aria-pressed="${answers.vibe === name}"><span>✧</span><span><strong>${safe(name)}</strong><small>${safe(detail)}</small></span></button>`).join("")}</div>`;
        }
        updatePreview();
    }

    content.addEventListener("input", event => {
        if (event.target.closest(".profile-fields")) {
            savePersonalFields();
            feedback.textContent = "";
        }
    });
    content.addEventListener("change", event => {
        if (event.target.closest(".profile-fields")) savePersonalFields();
    });
    content.addEventListener("click", event => {
        const button = event.target.closest("[data-choice]");
        if (!button) return;
        const type = button.dataset.choice;
        const value = button.dataset.value;
        if (type === "genre" || type === "artist") {
            const list = type === "genre" ? answers.genres : answers.artists;
            const idx = list.indexOf(value);
            if (idx === -1) list.push(value);
            else list.splice(idx, 1);
        } else if (type === "mood") answers.mood = value;
        else if (type === "vibe") answers.vibe = value;
        content.querySelectorAll(`[data-choice="${type}"]`).forEach(btn => {
            const v = btn.dataset.value;
            const selected = type === "genre" ? answers.genres.includes(v) : type === "artist" ? answers.artists.includes(v) : type === "mood" ? answers.mood === v : answers.vibe === v;
            btn.classList.toggle("selected", selected);
            btn.setAttribute("aria-pressed", String(selected));
            const tick = btn.querySelector(".choice-tick");
            if (tick) tick.textContent = selected ? "✓" : "";
        });
        feedback.textContent = "";
        updatePreview();
    });

    function findMatch() {
        const scored = people.map(person => {
            const common = person.genres.filter(g => answers.genres.includes(g));
            const score = common.length * 3 + (answers.mood === person.mood ? 3 : 0) + (answers.vibe === person.vibe ? 4 : 0);
            return { person, common, score };
        });
        const bestScore = Math.max(...scored.map(p => p.score));
        const top = scored.filter(p => p.score === bestScore);
        const match = top[Math.floor(Math.random() * top.length)];
        const percent = Math.min(97, 88 + Math.min(match.score, 9));
        return { ...match, percent };
    }

    function showResult() {
        const [scene, description] = sceneDetails();
        const { person, common, percent } = findMatch();
        document.querySelector(".wizard-heading").hidden = true;
        document.querySelector(".progress-track").hidden = true;
        backButton.parentElement.hidden = true;
        feedback.hidden = true;
        const tags = [...answers.genres, answers.mood, answers.vibe];
        content.innerHTML = `
            <div class="result-card">
                <div class="result-icon">≋</div>
                <p class="eyebrow eyebrow-gold" style="justify-content:center">SIGNAL COMPLETE</p>
                <h3>${safe(answers.name)}, your Signal Profile is ready!</h3>
                <p>${safe(description)}</p>
                <div class="result-tags">${tags.map(tag => `<span class="tag">${safe(tag)}</span>`).join("")}</div>
                <p class="your-scene-label">YOUR MUSIC PERSONALITY</p><h4 class="scene-name">${safe(scene)}</h4>
                <div class="match-section">
                    <p class="match-kicker">✦ WE FOUND SOMEONE ON YOUR FREQUENCY</p>
                    <p class="match-intro">Meet a possible festival friend who shares your taste in music.</p>
                    <div class="match-profile">
                        <div class="match-avatar" aria-hidden="true">${person.initials}</div>
                        <div class="match-person"><strong>${safe(person.name)}, ${person.age}</strong><span>📍 ${safe(person.city)}</span><small>“${safe(person.quote)}”</small></div>
                        <div class="match-percent"><strong>${percent}%</strong><span>Music match</span></div>
                    </div>
                    <div class="match-common"><strong>Shared frequencies</strong><div class="result-tags">${(common.length ? common : [answers.mood || scene]).map(g => `<span class="tag">${safe(g)}</span>`).join("")}</div></div>
                                   </div>
                <div class="result-actions"><a class="btn btn-coral" href="vote.html">Vote for Fan Frequency Pick <span>→</span></a><button class="btn btn-outline" id="startOver" type="button">Start Again</button></div>
     
            </div>`;
    }

    content.addEventListener("click", event => {
        if (!event.target.closest("#startOver")) return;
        Object.assign(answers, { name: "", age: "", gender: "", social: "", genres: [], mood: "", artists: [], vibe: "" });
        step = 0;
        document.querySelector(".wizard-heading").hidden = false;
        document.querySelector(".progress-track").hidden = false;
        backButton.parentElement.hidden = false;
        feedback.hidden = false;
        showStep();
    });
    backButton.addEventListener("click", () => {
        if (step > 0) { step--; showStep(); }
    });
    nextButton.addEventListener("click", () => {
        savePersonalFields();
        const valid = [
            !!answers.name && answers.name.length <= 40 && Number.isInteger(Number(answers.age)) && Number(answers.age) >= 16 && Number(answers.age) <= 100 && !!answers.gender,
            answers.genres.length > 0,
            !!answers.mood,
            answers.artists.length > 0,
            !!answers.vibe
        ];
        if (!valid[step]) {
            feedback.textContent = ["Enter your name, age (16-100) and gender selection.", "Pick at least one genre.", "Pick a mood.", "Pick at least one artist.", "Pick a festival vibe."][step];
            return;
        }
        if (step === 4) showResult();
        else { step++; showStep(); }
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