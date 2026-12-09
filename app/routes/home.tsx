import React, { act, useEffect } from "react";
import type { Route } from "./+types/home";
import Message from "../components/message";
import DM from "../components/DM_Account"
import "../app.css"
import { API } from "../lib/config";
import { api } from "~/api/clients";
import Profile from "~/components/Profile";
import Avatar from "~/components/Avatar";
import { ChatIcon, ChevronIcon, SearchIcon, SendIcon, SmileIcon, UnreadIcon } from "~/components/Icons";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Chatty" },
    { name: "description", content: "Internal Chat Platform for company communication" },
  ];
}

export async function clientLoader({ params, }: Route.ClientLoaderArgs) {
  var loaderData = { "history": new Map<string, string>(), "dms": {} };

  const historyRes = await api(`/api/chat/history`, {
    method: "POST",
    headers: {
      'Accept': 'application/json',
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      "id": 0
    })
  }).catch((e) => {
    // do nothing as history is already empty
  });

  const dmRes = await api(`/api/chat/dms`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  }).catch((e) => {
    // do nothing as dms are already empty
  });

  if (historyRes !== undefined) {
    if (historyRes.ok) {
      const data = await historyRes.json();

      for (const message of data) {
        loaderData.history.set(message[0], message[1]);
      }
    }
  }

  if (dmRes !== undefined) {
    if (dmRes.ok) {
      const data = await dmRes.json();

      loaderData.dms = data;
    }
  }

  return loaderData;
}

function reducer(state: { value: boolean[] }, action: { type: string, active: number }) {
  if (action.type === 'invert_state') {
    var newState = [...state.value];
    newState[action.active] = !state.value[action.active];
    return {
      value: newState
    }
  }
  throw Error('Unknown action.');
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const [history, setHistory] = React.useState<Map<string, string>>(new Map());
  const [dms, setDMs] = React.useState({})
  const [message, setMessage] = React.useState("");
  const [rows, setRows] = React.useState(1);
  const [err, setErr] = React.useState("");
  const [active, setActive] = React.useState(1);
  const activeRef = React.useRef(active);
  React.useLayoutEffect(() => {
    activeRef.current = active;
  }, [active]);
  const [typing, typingDispatch] = React.useReducer(reducer, { value: [false, false, false] });
  const [sending, sendingDispatch] = React.useReducer(reducer, { value: [false, false, false] });
  const [chat, setChat] = React.useState({ "id": "", "name": "", "description": "", "is_active": false, "pfp": "" });
  const [showProfile, setShowProfile] = React.useState(false);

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

    void loadChat();
    loadHistory();

  }, [active])

  /*
    Function to send a message to the backend API and update the chat history.
  */
  async function sendMessage(text: string) {
    if (text === "" || sending.value[active]) {
      setErr("please await last message");
      return;
    }

    const resId = active;

    setMessage("");
    sendingDispatch({ type: 'invert_state', active: resId })
    typingDispatch({ type: 'invert_state', active: resId })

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

    sendingDispatch({ type: 'invert_state', active: resId })
    typingDispatch({ type: 'invert_state', active: resId })
    setErr("");
  }

  async function loadHistory() {
    const historyId = activeRef.current;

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

        setHistory(new Map())

        for (const message of data) {
          setHistory((prevHistory) => new Map(prevHistory).set(message[0], message[1]));
        }
      }
    }
  }

  async function reset() {
    await api(`/api/chat/history`, {
      method: "DELETE",
      headers: {
        'Accept': 'application/json',
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "id": chat.id
      })
    }).then(res => res.ok)

    window.location.reload();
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
    <div className="flex h-dvh bg-frame pt-8">
      {/* Sidebar */}
      <nav className="ml-[5vw] flex w-[24vw] min-w-60 shrink-0 flex-col rounded-tl-4xl bg-sidebar text-on-dark drop-shadow-xl">
        <h1 className="px-5 py-6 text-2xl">Firmen Name</h1>

        <div className="mx-4 mb-2 flex items-center gap-3 rounded-full bg-frame px-3 py-1.5 text-accent-text">
          <SearchIcon className="size-5" />
          <p>Suchen</p>
        </div>

        <div className="flex items-center gap-3 px-6 py-1 text-accent-text">
          <UnreadIcon className="size-5 shrink-0" />
          <p className="truncate">Ungelesene Nachrichten</p>
        </div>
        <div className="flex items-center gap-3 px-6 py-1 text-accent-text">
          <ChatIcon className="size-5 shrink-0" />
          <p className="truncate">Direktnachrichten</p>
        </div>

        <div className="mx-4 mt-12 min-h-0 overflow-y-auto">
          <h2 className="mb-2 text-accent-text">Kürzlich verwendet</h2>
          {dms && typeof dms === "object" && Object.values(dms).map((element: { id: number; name: string; is_active: boolean; pfp: string }) => (
            <DM key={element.id} id={element.id} name={element.name} status={element.is_active} pfp={element.pfp} setActive={setActive} active={active} />
          ))}
        </div>
      </nav>

      {/* Conversation: header / scrolling history / input */}
      <main className="flex min-w-0 flex-1 flex-col bg-bg">
        <header className="flex items-center justify-between border-b border-border px-4 py-3 shadow-sm">
          <button className="flex cursor-pointer items-center gap-4 text-left" onClick={() => setShowProfile(!showProfile)}>
            <Avatar src={`data:image/png;base64,${chat.pfp}`} name={chat.name} online={chat.is_active} />
            <div>
              <h1 className="text-lg leading-tight">{chat.name}</h1>
              <p className="text-sm text-muted">{chat.description} · {chat.is_active ? "online" : "offline"}</p>
            </div>
            <ChevronIcon className="size-5" />
          </button>
          <button className="cursor-pointer rounded-lg border border-text px-4 py-1 hover:bg-muted hover:text-bg" onClick={() => reset()}>
            Restart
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
          {typing.value[active] && (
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
      </main>

      {/* Profile panel */}
      {showProfile && (
        <aside className="flex w-[21vw] min-w-72 shrink-0 flex-col overflow-y-auto border-l border-border bg-bg">
          <Profile id={chat.id} name={chat.name} description={chat.description} is_active={chat.is_active} pfp={`data:image/png;base64,${chat.pfp}`} />
        </aside>
      )}
    </div>
  );

}
