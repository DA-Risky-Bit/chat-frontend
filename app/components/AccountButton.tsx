/**
   * Created with claude AI
   *
   * please create the account view for users for my project, only create the user account button, and the account view popup,
   * that only gets shown when the user clicks on the button. Create it according to the style in the screenshot.
   * ## Added the AccountButton component and the SettingsIcon.
  */

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { api } from "~/api/clients";
import Avatar from "./Avatar";
import Profile from "./Profile";
import Settings from "./Settings";
import { CloseIcon, LogoutIcon, SettingsIcon } from "./Icons";

type Me = { id: number; name: string; description: string; is_active: boolean; pfp: string };

export default function AccountButton() {
    const [me, setMe] = useState<Me | null>(null);
    const [open, setOpen] = useState(false);
    // Which page the popup shows; settingsDirect = opened straight from the button icon, so "Zurück" closes it
    const [view, setView] = useState<"profile" | "settings">("profile");
    const [settingsDirect, setSettingsDirect] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const navigate = useNavigate();
    const wrapper = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        void (async () => {
            const res = await api(`/api/chat/dms/me`, {
                method: "POST",
                headers: { 'Accept': 'application/json', "Content-Type": "application/json" },
            }).catch(() => undefined);

            if (res?.ok) {
                const data = await res.json();
                setMe(Array.isArray(data) ? data[0] ?? null : data);
            }
        })();
    }, []);

    // Close the popup on a click outside of it or on Escape
    useEffect(() => {
        if (!open) return;

        const onClick = (e: MouseEvent) => {
            if (wrapper.current && !wrapper.current.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };

        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    function toggleProfile() {
        setView("profile");
        setOpen(!(open && view === "profile"));
    }

    function toggleSettings() {
        setSettingsDirect(true);
        setView("settings");
        setOpen(!(open && view === "settings"));
    }

    function openSettingsFromProfile() {
        setSettingsDirect(false);
        setView("settings");
    }

    function settingsBack() {
        if (settingsDirect) setOpen(false);
        else setView("profile");
    }

    async function logout() {
        setLoggingOut(true);
        await api(`/api/chat/logout`, { method: "POST" }).catch(() => undefined);
        navigate("/login");
    }

    if (!me) return null;

    const pfp = `data:image/png;base64,${me.pfp}`;

    return (
        <div ref={wrapper} className="relative mx-3 mt-auto mb-3 shrink-0">
            {/* Account view: full screen on mobile, popup above the button on desktop */}
            {open && (
                <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-bg text-text md:absolute md:inset-auto md:right-0 md:bottom-full md:left-0 md:z-auto md:mb-3 md:max-h-[80dvh] md:rounded-xl md:shadow-2xl">
                    <button
                        className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-frame/60 p-1.5 text-on-dark md:hidden"
                        onClick={() => setOpen(false)}
                        aria-label="Profil schließen"
                    >
                        <CloseIcon className="size-6" />
                    </button>
                    {view === "settings" ? (
                        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                            <Settings onBack={settingsBack} />
                        </div>
                    ) : (<>
                    {/* Only the profile scrolls, the buttons stay at the bottom */}
                    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                        <Profile id="me" name={me.name} description={me.description} is_active={me.is_active} pfp={pfp} />
                    </div>

                    <button onClick={openSettingsFromProfile} className="mx-4 mt-2 mb-2 flex shrink-0 cursor-pointer items-center gap-3 rounded-xl bg-frame px-4 py-2 text-sm text-on-dark shadow-md hover:opacity-90 dark:bg-sidebar">
                        <SettingsIcon className="size-5" />
                        Einstellungen
                    </button>

                    {/* Same red as the login button */}
                    <button
                        className="mx-4 mb-4 flex shrink-0 cursor-pointer items-center gap-3 rounded-xl bg-secondary px-4 py-2 text-sm text-white shadow-md transition hover:brightness-125 disabled:cursor-wait disabled:opacity-70"
                        onClick={() => void logout()}
                        disabled={loggingOut}
                    >
                        <LogoutIcon className="size-5" />
                        Abmelden
                    </button>
                    </>)}
                </div>
            )}

            {/* Account button: left part opens the profile, the icon on the right opens the settings */}
            <div className="flex w-full items-center rounded-xl bg-frame shadow-md">
                <button
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-l-xl py-3 pl-4 text-left hover:opacity-90"
                    onClick={toggleProfile}
                    aria-expanded={open && view === "profile"}
                >
                    <Avatar className="size-10" src={pfp} name={me.name} online={me.is_active} />
                    <div className="min-w-0 flex-1 leading-tight">
                        <p className="truncate text-on-dark">{me.name}</p>
                        <p className="text-xs text-muted-inv">{me.is_active ? "Online" : "Offline"}</p>
                    </div>
                </button>
                <button
                    className="shrink-0 cursor-pointer rounded-r-xl py-3 pr-4 pl-3 text-accent-text hover:opacity-80"
                    onClick={toggleSettings}
                    aria-label="Einstellungen"
                    aria-expanded={open && view === "settings"}
                >
                    <SettingsIcon className="size-8" />
                </button>
            </div>
        </div>
    );
}
