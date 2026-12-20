/**
   * Created with claude AI
   *
   * Please also add this settings view for the page, that only shows up, when you click on the settings button
   * in the account detail view, or when you click on the right icon of the account button
   * ## Added the Settings component and the theme helpers.
  */

import { useState } from "react";
import { ProfileSection } from "./ProfileSection";

const THEME_KEY = "theme";

/** Whether dark mode is on, read from the <html data-theme> attribute that root.tsx sets on load. */
function isDark() {
    return typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";
}

function setDark(dark: boolean) {
    if (dark) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
        localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {
        // storage blocked: the setting just won't survive a reload
    }
}

/** Inline script for <head>: applies the saved theme before the first paint, so there is no light flash. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function Settings({ onBack }: { onBack: () => void }) {
    const [dark, setDarkState] = useState(isDark);

    function toggle() {
        setDark(!dark);
        setDarkState(!dark);
    }

    const linkClass = "text-[#0088ff] underline hover:no-underline";

    return (
        <>
            <div className="h-24 shrink-0 bg-linear-to-b from-frame via-sidebar to-bg px-6 pt-5">
                <button className="cursor-pointer font-bold text-on-dark hover:underline" onClick={onBack}>
                    ← Zurück
                </button>
            </div>

            <div className="flex flex-col gap-8 px-6 pt-6 pb-6">
                <h1 className="text-3xl text-muted">Einstellungen verwalten</h1>

                <ProfileSection title="Darstellung">
                    <label className="flex cursor-pointer items-center justify-between gap-4">
                        <span>
                            <span className="block text-base">Dunkelmodus</span>
                            <span className="block text-xs">Aktivieren des Dunkelmodus</span>
                        </span>
                        <input type="checkbox" role="switch" className="peer sr-only" checked={dark} onChange={toggle} />
                        <span
                            aria-hidden="true"
                            className="relative h-5 w-8 shrink-0 rounded-full bg-frame transition dark:bg-sidebar peer-checked:bg-primary dark:peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-3"
                        />
                    </label>
                </ProfileSection>

                <ProfileSection title="Datenschutzbestimmung">
                    <p>
                        Durch Verwendung dieser Seite stimmen sie dieser{" "}
                        <a href="/datenschutz" className={linkClass}>Datenschutzbestimmung</a> zu
                    </p>
                </ProfileSection>

                <ProfileSection title="AGBs">
                    <p>
                        Durch Verwendung dieser Seite stimmen sie den Bedingungen in unseren{" "}
                        <a href="/agb" className={linkClass}>Allgemeinen Geschäftsbedingungen</a> zu
                    </p>
                </ProfileSection>
            </div>
        </>
    );
}
