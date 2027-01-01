import React, { act, useEffect } from "react";
import type { Route } from "./+types/home";
import Message from "../components/message";
import DM from "../components/DM_Account"
import "../app.css"
import { API } from "../lib/config";
import { api } from "~/api/clients";
import Profile from "~/components/Profile";
import Avatar from "~/components/Avatar";
import AccountButton from "~/components/AccountButton";
import DMOverview, { type DMEntry } from "~/components/DMOverview";
import { BackIcon, ChatIcon, CloseIcon, ChevronIcon, SearchIcon, SendIcon, SmileIcon, UnreadIcon } from "~/components/Icons";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Chatty" },
    { name: "description", content: "Internal Chat Platform for company communication" },
  ];
}

export async function clientLoader({ params, }: Route.ClientLoaderArgs) {
  var loaderData = { "history": new Map<string, string>(), "dms": {} };

  const dmRes = await api(`/api/chat/dms`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  }).catch((e) => {
    // do nothing as dms are already empty
  });

  if (dmRes !== undefined) {
    if (dmRes.ok) {
      const data = await dmRes.json();

      loaderData.dms = data;
    }
  }

  return loaderData;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const [history, setHistory] = React.useState<Map<string, string>>(new Map());
  const [dms, setDMs] = React.useState({})
  const [message, setMessage] = React.useState("");
  const [rows, setRows] = React.useState(1);
  const [err, setErr] = React.useState("");
  const [active, setActive] = React.useState(0);
  const activeRef = React.useRef(active);
  React.useLayoutEffect(() => {
    activeRef.current = active;
  }, [active]);
  const [typing, setTyping] = React.useState(false);
  const [chat, setChat] = React.useState({ "id": "", "name": "", "description": "", "is_active": false, "pfp": "" });
  const [showProfile, setShowProfile] = React.useState(false);
  // Mobile only: the sidebar fills the screen until a chat or the overview is opened
  const [navOpen, setNavOpen] = React.useState(true);

  function openChat(id: number) {
    setActive(id);
    setNavOpen(false);
  }

  function openOverview() {
    setShowProfile(false);
    setActive(0);
    setNavOpen(false);
  }

  function backToNav() {
    setShowProfile(false);
    setNavOpen(true);
  }

  const messageList = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (loaderData !== null) {
      setHistory(loaderData.history);
      setDMs(loaderData.dms);
    }
  }, [loaderData]);

  useEffect(() => {
    const list = messageList.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [history]);

  useEffect(() => {
    async function loadChat() {
      await api(`/api/chat/dms/${active}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      }).then((res) => res.json())
        .then((data) => {
          setChat(data[0]);
        });
    }

    if (active !== 0) {
      void loadChat();
      loadHistory();
    }

  }, [active]);

  useEffect(() => {
    const interval = setInterval(async () => {
      console.log("checking typing state for active chat", activeRef.current);
      await loadTyping();
    }, 5000);

    return () => clearInterval(interval);
  });

  async function loadTyping() {
    const dmRes = await api(`/api/chat/dms/typing`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        "id": activeRef.current
      })
    }).catch((e) => {
      // do nothing
    });

    if (dmRes !== undefined) {
      if (dmRes.ok) {
        const data = await dmRes.json();

        console.log("typing state for active chat", activeRef.current, data);

        setTyping(data.typing);
      }
    }
  }

  /*
    Function to send a message to the backend API and update the chat history.
  */
  async function sendMessage(text: string) {
    if (text === "" || typing) {
      setErr("please await last message");
      return;
    }

    const resId = active;

    setMessage("");

    setHistory((prevHistory) => new Map(prevHistory).set("you:" + Date.now(), text));

    const res = await api(`/api/chat/sendMsg`, {
      method: "POST",
      headers: {
        'Accept': 'application/json',
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "id": resId,
        "message": text
      })
    });

    if (!res.ok) {
      throw new Response("Failed to fetch", { status: res.status });
    }

    await loadHistory();

    setTyping(false);
    setErr("");
  }

  async function loadHistory() {
    const historyId = activeRef.current;
    if (!historyId) return;

    const historyRes = await api(`/api/chat/history`, {
      method: "POST",
      headers: {
        'Accept': 'application/json',
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "id": historyId
      })
    });

    if (historyRes !== undefined) {
      if (historyRes.ok) {
        const data = await historyRes.json();

        const nextHistory = new Map<string, string>();
        for (const message of data as { role: string; content: string }[]) {
          nextHistory.set(message.role, message.content);
        }
        setHistory(nextHistory);
      }
    }
  }

  function handleKeyInput(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      sendMessage(message);
      e.preventDefault();
      setRows(1);
    }
  }

  /** 
   * Tailwind styling created using Claude AI.
   * 
   * please finish the styling for the profile part in tailwind based on this screenshot. Rewrite the existing css to tailwind as well and make the css more readable
   * ## Added return code blocks for frontend files and css files.
  */

  return (
    <div className="flex h-dvh bg-frame md:pt-8">
      {/* Sidebar: on mobile it is the whole screen until a chat or the overview is opened */}
      <nav className={`${navOpen ? "flex" : "hidden"} w-full min-w-60 shrink-0 flex-col bg-sidebar text-on-dark drop-shadow-xl md:ml-[5vw] md:flex md:w-[24vw] md:rounded-tl-4xl`}>
        <h1 className="px-5 py-6 text-2xl">Nusstari</h1>

        <div className="mx-4 mb-2 flex items-center gap-3 rounded-full bg-frame px-3 py-1.5 text-accent-text">
          <SearchIcon className="size-5" />
          <p>Suchen</p>
        </div>

        {/*<div className="flex items-center gap-3 px-6 py-1 text-accent-text">
          <UnreadIcon className="size-5 shrink-0" />
          <p className="truncate">Ungelesene Nachrichten</p>
        </div>*/}
        <button
          className={`mx-2 flex cursor-pointer items-center gap-3 rounded-lg px-4 py-1 text-left text-accent-text hover:bg-frame`}
          onClick={openOverview}
        >
          <ChatIcon className="size-5 shrink-0" />
          <p className="truncate">Direktnachrichten</p>
        </button>

        <div className="mx-4 mt-12 min-h-0 overflow-y-auto">
          <h2 className="mb-2 text-accent-text">Kürzlich verwendet</h2>
          {dms && typeof dms === "object" && Object.values(dms).map((element: { id: number; name: string; is_active: boolean; pfp: string }) => (
            <DM key={element.id} id={element.id} name={element.name} status={element.is_active} pfp={element.pfp} setActive={openChat} active={active} />
          ))}
        </div>

        <AccountButton />
      </nav>

      {/* Main area: DM overview when no chat is open, otherwise the conversation */}
      <main className={`${navOpen ? "hidden" : "flex"} min-w-0 flex-1 flex-col bg-bg md:flex`}>
        {active === 0 ? (
          <DMOverview dms={Object.values(dms) as DMEntry[]} onOpen={openChat} onBack={backToNav} />
        ) : (<>
          <header className="flex items-center justify-between gap-2 border-b border-border px-2 py-3 shadow-sm md:px-4">
            {/* Back to the chat list, mobile only */}
            <button
              className="shrink-0 cursor-pointer p-1 md:hidden"
              onClick={backToNav}
              aria-label="Zurück zur Chatliste"
            >
              <BackIcon className="size-6" />
            </button>
            <button className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left md:flex-none md:gap-4" onClick={() => setShowProfile(!showProfile)}>
              <Avatar className="size-10 md:size-12" src={`data:image/png;base64,${chat.pfp}`} name={chat.name} online={chat.is_active} />
              <div className="min-w-0">
                <h1 className="truncate text-lg leading-tight">{chat.name}</h1>
                <p className="truncate text-sm text-muted">{chat.description} · {chat.is_active ? "online" : "offline"}</p>
              </div>
              <ChevronIcon className="size-5 shrink-0" />
            </button>
          </header>

          <div ref={messageList} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-3">
            {Array.from(history.entries()).map(([role, content], index) => (
              <Message
                key={index}
                pfp={`data:image/png;base64,${chat.pfp}`}
                role={role}
                content={content}
                timestamp={Date.parse(role.slice(role.indexOf(":") + 1))}
              />
            ))}
          </div>

          <div className="px-3 pb-3">
            {typing && (
              <div className="flex items-center gap-3 px-1 pb-1 text-sm text-muted">
                <p>{chat.name} schreibt</p>
                <div className="flex gap-1">
                  <span className="size-2 animate-typing rounded-full" />
                  <span className="size-2 animate-typing rounded-full [animation-delay:0.5s]" />
                  <span className="size-2 animate-typing rounded-full [animation-delay:1s]" />
                </div>
              </div>
            )}
            <p className="text-primary">{err}</p>

            <div className="flex flex-col gap-2 rounded-lg border border-border px-4 py-2 text-muted">
              <textarea
                className="w-full resize-y bg-transparent text-text outline-none"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => handleKeyInput(e)}
                placeholder={`Nachricht an ${chat.name}`}
                rows={rows}
              />
              <div className="flex items-center justify-between border-t border-border pt-2">
                <SmileIcon className="size-5" />
                <button className="flex cursor-pointer items-center gap-2" onClick={() => sendMessage(message)}>
                  Senden
                  <SendIcon className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </>)}
      </main>

      {/* Profile panel */}
      {showProfile && active !== 0 && (
        <aside className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg md:static md:z-auto md:w-[21vw] md:min-w-72 md:shrink-0 md:border-l md:border-border">
          {/* Full-screen on mobile, so it needs its own close button */}
          <button
            className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-frame/60 p-1.5 text-on-dark md:hidden"
            onClick={() => setShowProfile(false)}
            aria-label="Profil schließen"
          >
            <CloseIcon className="size-6" />
          </button>
          <Profile id={chat.id} name={chat.name} description={chat.description} is_active={chat.is_active} pfp={`data:image/png;base64,${chat.pfp}`} />
        </aside>
      )}
    </div>
  );

}
