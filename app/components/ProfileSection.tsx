/** 
   * Created with claude AI
   * 
   * please finish the styling for the profile part in tailwind based on this screenshot. Rewrite the existing css to tailwind as well and make the css more readable
   * ## Added return code blocks for frontend files and css files.
  */

import type { ReactNode } from "react";

export function ProfileSection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section>
            <h2 className="mb-1 text-lg font-semibold text-heading">{title}</h2>
            <div className="text-sm text-muted">{children}</div>
        </section>
    );
}

/** Current date and time in an IANA zone such as "Europe/Vienna"; empty if the zone is unknown. */
export function localTime(timeZone: string) {
    try {
        return new Date().toLocaleString("de-AT", { timeZone, dateStyle: "medium", timeStyle: "short" });
    } catch {
        return "";
    }
}
