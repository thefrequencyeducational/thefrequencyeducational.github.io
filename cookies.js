
(() => {
    "use strict";

    const STORAGE_KEY = "thefrequency_cookie_preferences";

    const defaultPreferences = {
        necessary: true,
        analytics: false,
        marketing: false
    };

    function getPreferences() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) return null;

            const parsed = JSON.parse(saved);

            return {
                necessary: true,
                analytics: parsed.analytics === true,
                marketing: parsed.marketing === true
            };
        } catch {
            return null;
        }
    }

    function savePreferences(preferences) {
        const data = {
            necessary: true,
            analytics: Boolean(preferences.analytics),
            marketing: Boolean(preferences.marketing)
        };

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

        window.dispatchEvent(
            new CustomEvent("frequency-consent-updated", {
                detail: data
            })
        );

        closeBanner();
    }

    // Add all cookie-related CSS.
    const style = document.createElement("style");

    style.textContent = `
        .cookie-overlay {
            position: fixed;
            inset: 0;
            z-index: 9998;
            background: rgba(2, 9, 20, 0.75);
        }

        .cookie-banner {
            position: fixed;
            z-index: 9999;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%);
            width: min(94%, 560px);
            padding: 28px;
            background: #10243a;
            color: #f3f8ff;
            border: 1px solid #3972a0;
            border-radius: 20px;
            box-shadow: 0 15px 70px rgba(0,0,0,0.55);
            font-family: "DM Sans", Arial, sans-serif;
            max-height: 85vh;
            overflow-y: auto;
        }

        .cookie-banner[hidden],
        .cookie-overlay[hidden],
        .cookie-main[hidden],
        .cookie-preferences[hidden] {
            display: none !important;
        }

        .cookie-banner h2 {
            font-family: "Outfit", Arial, sans-serif;
            font-size: 26px;
            margin: 0 0 12px;
            color: #f3f8ff;
        }

        .cookie-banner h3 {
            font-size: 16px;
            color: #f3f8ff;
            margin: 0;
        }

        .cookie-banner p {
            color: #b9c9df;
            font-size: 13px;
            line-height: 1.7;
            margin: 0 0 20px;
        }

        .cookie-buttons {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 20px;
        }

        .cookie-btn {
            width: 100%;
            min-height: 46px;
            padding: 12px 16px;
            border-radius: 10px;
            font-family: inherit;
            font-weight: 700;
            font-size: 14px;
            cursor: pointer;
            transition: background 0.2s ease;
        }

        .cookie-primary {
            background: #49a9ff;
            border: 1px solid #49a9ff;
            color: #071427;
        }

        .cookie-primary:hover {
            background: #70d9ff;
        }

        .cookie-secondary {
            background: #173d63;
            border: 1px solid #70d9ff;
            color: #f3f8ff;
        }

        .cookie-secondary:hover {
            background: #245c8d;
        }

        .cookie-text-btn {
            background: transparent;
            color: #b9c9df;
            border: 1px solid #396082;
        }

        .cookie-text-btn:hover {
            background: #1b3855;
        }

        .cookie-option {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            padding: 16px 0;
            border-bottom: 1px solid #315575;
        }

        .cookie-option p {
            margin: 6px 0 0;
            font-size: 12px;
        }

        .cookie-option input {
            width: 20px;
            height: 20px;
            flex-shrink: 0;
            accent-color: #49a9ff;
            cursor: pointer;
        }

        .cookie-settings-link {
            border: 0;
            background: none;
            color: inherit;
            font: inherit;
            font-size: 12px;
            text-decoration: underline;
            cursor: pointer;
            padding: 5px;
        }

        .cookie-banner a {
            color: #70d9ff;
            text-decoration: underline;
        }

        .cookie-banner button:focus-visible,
        .cookie-settings-link:focus-visible,
        .cookie-banner input:focus-visible {
            outline: 2px solid #70d9ff;
            outline-offset: 3px;
        }

        @media (max-width: 600px) {
            .cookie-banner {
                width: calc(100% - 24px);
                bottom: 12px;
                padding: 20px;
                border-radius: 15px;
                box-sizing: border-box;
            }

            .cookie-banner h2 {
                font-size: 23px;
            }

            .cookie-banner p {
                font-size: 12px;
            }
        }
    `;

    document.head.appendChild(style);

    // Background overlay.
    const overlay = document.createElement("div");
    overlay.className = "cookie-overlay";
    overlay.hidden = true;

    // Cookie consent window.
    const banner = document.createElement("section");

    banner.className = "cookie-banner";
    banner.hidden = true;
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "true");
    banner.setAttribute("aria-labelledby", "cookieTitle");

    banner.innerHTML = `
        <div class="cookie-main" id="cookieMain">
            <h2 id="cookieTitle">
                🍪 Your Privacy Matters
            </h2>

            <p>
                We use local storage to remember your
                preferences. Analytics and marketing options
                are included to demonstrate how a real
                campaign website could manage consent.
                No advertising or analytics trackers are
                currently active.
            </p>

            <div class="cookie-buttons">
                <button class="cookie-btn cookie-primary"
                        id="cookieAccept"
                        type="button">
                    Accept All
                </button>

                <button class="cookie-btn cookie-secondary"
                        id="cookieReject"
                        type="button">
                    Reject All
                </button>

                <button class="cookie-btn cookie-text-btn"
                        id="cookieManage"
                        type="button">
                    Manage Preferences
                </button>
            </div>
        </div>

        <div class="cookie-preferences"
             id="cookiePreferences"
             hidden>

            <h2>Cookie Preferences</h2>

            <p>
                Choose your preferences below.
                Optional categories are part of this
                educational demonstration and do not
                enable real tracking.
            </p>

            <div class="cookie-option">
                <div>
                    <h3>Necessary</h3>
                    <p>
                        Remember your consent preferences.
                        Always enabled.
                    </p>
                </div>

                <input type="checkbox"
                       checked
                       disabled
                       aria-label="Necessary storage">
            </div>

            <div class="cookie-option">
                <div>
                    <h3>Analytics</h3>
                    <p>
                        Would help measure website visits
                        and campaign performance.
                        Not active in this prototype.
                    </p>
                </div>

                <input type="checkbox"
                       id="cookieAnalytics"
                       aria-label="Analytics preference">
            </div>

            <div class="cookie-option">
                <div>
                    <h3>Marketing</h3>
                    <p>
                        Would support advertising measurement
                        and personalisation.
                        Not active in this prototype.
                    </p>
                </div>

                <input type="checkbox"
                       id="cookieMarketing"
                       aria-label="Marketing preference">
            </div>

            <div class="cookie-buttons">
                <button class="cookie-btn cookie-primary"
                        id="cookieSave"
                        type="button">
                    Save Preferences
                </button>

                <button class="cookie-btn cookie-secondary"
                        id="cookieRejectSettings"
                        type="button">
                    Reject All
                </button>

                <button class="cookie-btn cookie-text-btn"
                        id="cookieBack"
                        type="button">
                    Back
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(banner);

    const main = banner.querySelector("#cookieMain");
    const settings = banner.querySelector("#cookiePreferences");
    const analytics = banner.querySelector("#cookieAnalytics");
    const marketing = banner.querySelector("#cookieMarketing");

    let previousFocus = null;

    function openBanner(showSettings = false) {
        previousFocus = document.activeElement;

        const saved = getPreferences() || defaultPreferences;

        analytics.checked = saved.analytics;
        marketing.checked = saved.marketing;

        main.hidden = showSettings;
        settings.hidden = !showSettings;

        overlay.hidden = false;
        banner.hidden = false;

        document.body.style.overflow = "hidden";

        const firstButton = showSettings
            ? banner.querySelector("#cookieSave")
            : banner.querySelector("#cookieAccept");

        firstButton.focus();
    }

    function closeBanner() {
        banner.hidden = true;
        overlay.hidden = true;

        document.body.style.overflow = "";

        if (previousFocus && previousFocus.isConnected) {
            previousFocus.focus();
        }
    }

    function showPreferences() {
        const saved = getPreferences() || defaultPreferences;

        analytics.checked = saved.analytics;
        marketing.checked = saved.marketing;

        main.hidden = true;
        settings.hidden = false;

        banner.querySelector("#cookieSave").focus();
    }

    // Buttons.
    banner.querySelector("#cookieAccept").addEventListener(
        "click",
        () => {
            savePreferences({
                analytics: true,
                marketing: true
            });
        }
    );

    banner.querySelector("#cookieReject").addEventListener(
        "click",
        () => {
            savePreferences(defaultPreferences);
        }
    );

    banner.querySelector("#cookieManage").addEventListener(
        "click",
        showPreferences
    );

    banner.querySelector("#cookieSave").addEventListener(
        "click",
        () => {
            savePreferences({
                analytics: analytics.checked,
                marketing: marketing.checked
            });
        }
    );

    banner.querySelector("#cookieRejectSettings").addEventListener(
        "click",
        () => {
            savePreferences(defaultPreferences);
        }
    );

    banner.querySelector("#cookieBack").addEventListener(
        "click",
        () => {
            settings.hidden = true;
            main.hidden = false;

            banner.querySelector("#cookieManage").focus();
        }
    );

    // Keep keyboard focus inside the modal.
    banner.addEventListener("keydown", event => {
        if (event.key !== "Tab") return;

        const focusable = [...banner.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), a[href]'
        )].filter(element => {
            return element.getClientRects().length > 0;
        });

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (
            !event.shiftKey &&
            document.activeElement === last
        ) {
            event.preventDefault();
            first.focus();
        }
    });

    // Add a Cookie Settings button to every footer.
    const footer = document.querySelector(".site-footer");

    if (footer) {
        const settingsButton = document.createElement("button");

        settingsButton.className = "cookie-settings-link";
        settingsButton.type = "button";
        settingsButton.textContent = "Cookie Settings";

        settingsButton.addEventListener("click", () => {
            openBanner(true);
        });

        footer.appendChild(settingsButton);
    }

    // Show banner only when no choice has been saved.
    if (!getPreferences()) {
        openBanner();
    }
})();
