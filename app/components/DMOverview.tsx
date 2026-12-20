/**
   * Created with claude AI
   *
   * Please add this dm overview page to the chat frontend that uses the /api/chat/dms endpoint to fetch all the available dms
   * and then sorts them into online and offline. When clicking onto the dms, the normal chat view is shown with the selected chat.
   * ## Added the DMOverview component.
  */

import Avatar from "./Avatar";
import { BackIcon, ChatIcon } from "./Icons";

export type DMEntry = { id: number; name: string; description: string; is_active: boolean; pfp: string };

type DMOverviewProps = {
    dms: DMEntry[];
    onOpen: (id: number) => void;
    onBack: () => void; // mobile only: back to the sidebar
};

export default function DMOverview({ dms, onOpen, onBack }: DMOverviewProps) {
    const online = dms.filter((dm) => dm.is_active);
    const offline = dms.filter((dm) => !dm.is_active);

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            {/* Mobile header with a way back to the sidebar */}
            <header className="flex items-center gap-2 border-b border-border px-2 py-3 shadow-sm md:hidden">
                <button className="shrink-0 cursor-pointer p-1" onClick={onBack} aria-label="Zurück zur Chatliste">
                    <BackIcon className="size-6" />
                </button>
                <h1 className="text-lg">Direktnachrichten</h1>
            </header>

            <div className="flex min-h-0 flex-1 flex-col gap-10 overflow-y-auto px-4 py-6 md:px-12 md:py-8">
                <DMGroup title="Online" dms={online} onOpen={onOpen} />
                <DMGroup title="Offline" dms={offline} onOpen={onOpen} />
            </div>
        </div>
    );
}

function DMGroup({ title, dms, onOpen }: { title: string; dms: DMEntry[]; onOpen: (id: number) => void }) {
    if (dms.length === 0) return null;

    return (
        <section>
            <h2 className="border-b-2 border-accent-text px-0.5 pb-1 text-xl text-heading">
                {title} - {dms.length}
            </h2>
            <ul>
                {dms.map((dm) => (
                    <li key={dm.id} className="border-b-2 border-accent-text">
                        <button
                            className="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-4 px-0.5 py-1.5 text-left hover:bg-accent-text/20 sm:grid-cols-[1fr_1fr_auto]"
                            onClick={() => onOpen(dm.id)}
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                <Avatar className="size-8" src={`data:image/png;base64,${dm.pfp}`} name={dm.name} online={dm.is_active} />
                                <div className="min-w-0 leading-tight">
                                    <p className="truncate text-heading">{dm.name}</p>
                                    <p className="truncate text-xs text-muted">{dm.is_active ? "Online" : "Offline"}</p>
                                </div>
                            </div>
                            <p className="hidden truncate text-center text-xs text-muted sm:block">{dm.description}</p>
                            <ChatIcon className="mr-4 size-5 fill-current text-sidebar dark:text-accent-text" aria-label={`Chat mit ${dm.name} öffnen`} />
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}
