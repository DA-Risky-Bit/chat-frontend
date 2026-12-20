/** 
   * Created with claude AI
   * 
   * please finish the styling for the profile part in tailwind based on this screenshot. Rewrite the existing css to tailwind as well and make the css more readable
   * ## Added return code blocks for frontend files and css files.
  */

import "../app.css"
import Avatar from "./Avatar";

type DMProps = {
    id: number;
    name: string;
    status: boolean;
    setActive: (id: number) => void;
    active: number;
    pfp: string;
};

export default function DM({ id, name, status, setActive, active, pfp }: DMProps) {
    const isActive = active === id;

    return (
        <div
            className={`group flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 ${isActive ? "bg-bg text-muted" : "text-muted-inv hover:bg-frame"
                }`}
            onClick={() => setActive(id)}
        >
            <Avatar className="size-10" src={`data:image/png;base64,${pfp}`} name={name} online={status} />
            <div className="min-w-0 leading-tight">
                <p className={`truncate ${isActive ? "text-heading" : "text-accent-text"}`}>{name}</p>
                <p className="text-xs">{status ? "Online" : "Offline"}</p>
            </div>
        </div>
    );
}
