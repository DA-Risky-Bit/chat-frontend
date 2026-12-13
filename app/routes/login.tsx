import React, { useEffect, useState, type FormEvent } from "react"
import { useNavigate } from "react-router";
import { api } from "~/api/clients";


export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const checkLoggedIn = async () => {
            const checkRes = await api(`/api/chat/loggedIn`, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (checkRes.ok) {
                navigate('/');
            }
        };

        void checkLoggedIn();
    }, [navigate]);

    const submit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            login();
        } catch (err: any) {
            console.error(err)
        } finally {
            console.log("SUCCESS")
        }
    }

    async function login() {
        if (email !== "" && password !== "") {
            console.log("SENDING REQUEST WITH: ", email, password)
            const loginRes = await api(`/api/chat/login`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "email": email,
                    "password": password
                })
            });

            if (loginRes.ok) {
                navigate('/');
            }
        }
    }

    /* 
        Style created using Claude AI

        please style this page according to my prototype:,
        please use tailwind, this is my current app.css. 
    */

    const inputClass =
        "h-15 w-full rounded-[20px] bg-bg px-5 text-2xl text-text placeholder:text-muted " +
        "shadow-[inset_0_2px_6px_rgb(0_0_0/0.3)] outline-none focus-visible:ring-2 focus-visible:ring-primary";

    const checkboxClass =
        "size-7.5 shrink-0 cursor-pointer appearance-none rounded-lg bg-[#d9d9d9] " +
        "checked:bg-secondary checked:after:block checked:after:text-center checked:after:text-white " +
        "checked:after:content-['✓'] focus-visible:ring-2 focus-visible:ring-primary";

    return (
        <main className="relative flex min-h-full w-full flex-wrap items-center justify-center gap-x-48 gap-y-10 overflow-hidden bg-bg px-6 pt-28 pb-12 lg:pt-12">
            {/* decorative blobs */}
            <svg aria-hidden="true" viewBox="0 0 130 120" className="pointer-events-none absolute top-0 left-0 w-40 lg:w-65">
                <path className="fill-sidebar" d="M55.5 58.5C109.5 41 132.5 0 137.5 -18.5V-35L-55 -31V129C-50.5 134.667 -12.5 129 9 114C30.5 99 35.4325 65.0033 55.5 58.5Z" />
                <path fill="#3a352f" d="M-16.5 43.5C37.5 26 60.5 -15 65.5 -33.5V-50L-127 -46V114C-122.5 119.667 -84.5 114 -63 99C-41.5 84 -36.5675 50.0033 -16.5 43.5Z" />
            </svg>
            <svg aria-hidden="true" viewBox="418 209 222 151" className="pointer-events-none absolute right-0 bottom-0 w-64 lg:w-111">
                <path className="fill-sidebar" d="M509.808 292.083C450.305 328.89 430 331 408 380.132V399L647 394.426V211.467C641.413 204.987 594.234 211.467 567.54 228.619C540.847 245.772 535 276.5 509.808 292.083Z" />
                <path fill="#3a352f" d="M617.732 283.589C557.982 301.072 532.532 342.033 527 360.516V377L740 373.004V213.155C735.021 207.494 692.974 213.155 669.184 228.141C645.395 243.127 639.937 277.091 617.732 283.589Z" />
            </svg>

            <header className="relative w-full max-w-85">
                <h1 className="text-7xl font-black tracking-tight">
                    <span className="text-accent">Cha</span>
                    <span className="text-frame">TTY</span>
                </h1>
                <p className="mt-8 text-2xl leading-tight text-frame">
                    Melde dich an, um mit deinen Kontakten zu chatten
                </p>
            </header>

            <form
                onSubmit={submit}
                className="relative flex w-full max-w-125 flex-col rounded-3xl bg-bg p-8.5 pb-13 shadow-[0_0_48px_10px_rgb(0_0_0/0.2)]"
            >
                <label htmlFor="email" className="mb-4 text-2xl font-bold text-frame">Benutzername *</label>
                <input id="email" type="email" autoComplete="username" required placeholder="Benutzername"
                    className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />

                <label htmlFor="password" className="mt-9 mb-4 text-2xl font-bold text-frame">Passwort *</label>
                <input id="password" type="password" autoComplete="current-password" required placeholder="Passwort"
                    className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} />

                <div className="mt-3 flex flex-col gap-2 text-muted">
                    <label className="flex items-center justify-between gap-4">
                        <span>Ich stimme den <a href="/agb" className="text-[#0088ff] hover:underline">AGB</a> zu *</span>
                        <input type="checkbox" required className={checkboxClass} />
                    </label>
                    <label className="flex items-center justify-between gap-4">
                        <span>Ich stimme der <a href="/datenschutz" className="text-[#0088ff] hover:underline">Datenschutzbestimmung</a> zu *</span>
                        <input type="checkbox" required className={checkboxClass} />
                    </label>
                </div>

                <a href="/passwort-vergessen" className="mt-5 self-end text-xl text-primary underline underline-offset-4">
                    Passwort vergessen?
                </a>

                <button type="submit"
                    className="mt-5 h-15 cursor-pointer rounded-full bg-secondary text-2xl text-white shadow-[0_8px_8px_rgb(0_0_0/0.25)] transition hover:brightness-125 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                    Login →
                </button>
            </form>
        </main>
    );
}