/** 
   * Tailwind styling created with claude AI
   * 
   * please finish the styling for the profile part in tailwind based on this screenshot. Rewrite the existing css to tailwind as well and make the css more readable
   * ## Added return code blocks for frontend files and css files.
  */

import { useEffect, useState } from "react";
import { api } from "~/api/clients";
import { localTime, ProfileSection } from "./ProfileSection";
import { MailIcon } from "./Icons";

export default function Profile({ id, name, description, is_active, pfp }: { id: string; name: string; description: string; is_active: boolean; pfp: string }) {
    const [profile, setProfile] = useState<{ id: string; job_title: string; biography: string; contact_info: string; timezone: string } | null>(null);

    useEffect(() => {
        async function loadProfile() {
            const response = await api(`/api/chat/dms/details/${id}`, {
                method: "POST",
                headers: {
                    'Accept': 'application/json',
                    "Content-Type": "application/json"
                }
            });
            const data = await response.json();
            console.log(data);
            return data[0];
        }

        void (async () => {
            const data = await loadProfile();
            setProfile(data);
        })();
    }, [id]);

    return (
        <>
            {/* Banner with the avatar overlapping its lower edge */}
            <div
                className={`relative mb-12 h-44 shrink-0 bg-linear-to-b via-sidebar to-frame shadow-lg ${is_active ? "from-online" : "from-offline"
                    }`}
            >
                <img
                    className="absolute -bottom-8 left-6 size-40 rounded-lg object-cover shadow-lg"
                    src={pfp}
                    alt={`${name} avatar`}
                />
            </div>

            {profile && (
                <div className="flex flex-col gap-8 px-6 pb-6">
                    <header>
                        <div className="flex flex-wrap items-baseline gap-x-2">
                            <h1 className="text-3xl">{name}</h1>
                            <span className="text-sm text-muted">{is_active ? "online" : "offline"}</span>
                        </div>
                        <p className="mt-1 text-sm text-muted">
                            {profile.job_title} · {description}
                        </p>
                    </header>

                    <ProfileSection title="Bio">
                        <p>{profile.biography}</p>
                    </ProfileSection>

                    <ProfileSection title="Kontakt">
                        <a className="flex items-center gap-2 break-all hover:underline" href={`mailto:${profile.contact_info}`}>
                            <MailIcon className="size-5 shrink-0" />
                            {profile.contact_info}
                        </a>
                    </ProfileSection>

                    <ProfileSection title="Zeitzone">
                        <p className="flex flex-wrap gap-x-3">
                            <span>{profile.timezone}</span>
                            <span>{localTime(profile.timezone)}</span>
                        </p>
                    </ProfileSection>
                </div>
            )}
        </>
    );
}
