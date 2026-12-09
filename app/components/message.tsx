/** 
   * Tailwind styling created with claude AI
   * 
   * please finish the styling for the profile part in tailwind based on this screenshot. Rewrite the existing css to tailwind as well and make the css more readable
   * ## Added return code blocks for frontend files and css files.
  */

import "../app.css"

export default function Message({ role, content, timestamp, pfp }: { role: string; content: string; timestamp: number; pfp: string }) {
    var imgSrc = ""

    if (!role.includes("you")) {
        imgSrc = pfp;
    } else {
        imgSrc = "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y";
    }

    return (
        <div className="flex items-start gap-4">
            <img className="size-12 shrink-0 rounded-[10%] object-cover" src={imgSrc} alt="Avatar" />
            <div className="min-w-0">
                <div className="flex items-baseline gap-3">
                    <p className="font-bold">{role.split(":")[0]}</p>
                    <p className="text-xs text-muted">
                        {new Date(timestamp).toLocaleString("de-AT", { dateStyle: "short", timeStyle: "short" })}
                    </p>
                </div>
                <p className="break-words whitespace-pre-wrap">{content}</p>
            </div>
        </div>
    );

}
