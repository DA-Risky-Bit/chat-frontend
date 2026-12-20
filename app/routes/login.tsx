import React, { useEffect, useState, type FormEvent } from "react"
import { useNavigate } from "react-router";
import { api } from "~/api/clients";


type Field = "email" | "password" | "agb" | "privacy";

const MSG_REQUIRED = "Bitte fülle alle Pflichtfelder aus.";
const MSG_CONSENT = "Zur Verwendung dieser Seite ist Ihre Zustimmung erforderlich";
const MSG_WRONG = "Benutzername oder Passwort ist falsch.";
const MSG_FAILED = "Anmeldung fehlgeschlagen. Bitte versuche es später erneut.";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [agb, setAgb] = useState(false);
    const [privacy, setPrivacy] = useState(false);
    const [invalid, setInvalid] = useState<Set<Field>>(new Set());
    const [errors, setErrors] = useState<string[]>([]);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    /** Clears the red state of the fields the user just changed. */
    function clearErrors(...fields: Field[]) {
        if (!fields.some((f) => invalid.has(f))) return;
        const next = new Set(invalid);
        fields.forEach((f) => next.delete(f));
        setInvalid(next);
        setErrors((prev) => prev.filter((m) => {
            if (m === MSG_REQUIRED) return next.has("email") || next.has("password");
            if (m === MSG_CONSENT) return next.has("agb") || next.has("privacy");
            if (m === MSG_WRONG) return next.has("email") && next.has("password");
            return true;
        }));
    }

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

    /** A wrong-credentials error belongs to both fields, a missing value only to its own. */
    function clearCredentials(field: "email" | "password") {
        if (errors.includes(MSG_WRONG)) clearErrors("email", "password");
        else clearErrors(field);
    }

    const submit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (submitting) return;

        // Check everything first; any error blocks the request
        const nextInvalid = new Set<Field>();
        const nextErrors: string[] = [];
        if (email.trim() === "") nextInvalid.add("email");
        if (password === "") nextInvalid.add("password");
        if (nextInvalid.size > 0) nextErrors.push(MSG_REQUIRED);
        if (!agb) nextInvalid.add("agb");
        if (!privacy) nextInvalid.add("privacy");
        if (!agb || !privacy) nextErrors.push(MSG_CONSENT);

        setInvalid(nextInvalid);
        setErrors(nextErrors);
        if (nextErrors.length > 0) return;

        setSubmitting(true);
        try {
            const loginRes = await api(`/api/chat/login`, {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (loginRes.ok) {
                navigate('/');
            } else if (loginRes.status === 401 || loginRes.status === 404) {
                setInvalid(new Set<Field>(["email", "password"]));
                setErrors([MSG_WRONG]);
            } else {
                setErrors([MSG_FAILED]);
            }
        } catch (err) {
            console.error(err);
            setErrors([MSG_FAILED]);
        } finally {
            setSubmitting(false);
        }
    };

    /* 
        Style created using Claude AI

        please style this page according to my prototype:,
        please use tailwind, this is my current app.css. 
    */

    const inputClass =
        "h-12 w-full rounded-2xl bg-bg px-4 text-lg text-text md:h-15 md:rounded-[20px] md:px-5 md:text-2xl placeholder:text-muted " +
        "shadow-[inset_0_2px_6px_rgb(0_0_0/0.3)] dark:shadow-[inset_0_2px_6px_rgb(255_255_255/0.25)] outline-none focus-visible:ring-2 focus-visible:ring-primary";

    const checkboxClass =
        "size-6 shrink-0 md:size-7.5 cursor-pointer appearance-none rounded-lg bg-[#d9d9d9] " +
        "checked:bg-secondary checked:after:block checked:after:text-center checked:after:text-white " +
        "checked:after:content-['✓'] focus-visible:ring-2 focus-visible:ring-primary";

    // Red outline instead of the inset shadow, like in the prototype
    const invalidInput = "shadow-none dark:shadow-none ring-1 ring-primary text-primary placeholder:text-primary/70";
    const err = (f: Field) => invalid.has(f);

    return (
        <main className="relative flex min-h-full w-full flex-wrap items-center justify-center gap-x-48 gap-y-8 overflow-hidden bg-bg px-4 pt-24 pb-24 md:gap-y-10 md:px-6 md:pt-28 md:pb-12 lg:pt-12">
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
                <h1 className="text-5xl font-black tracking-tight md:text-7xl">
                    <span className="text-accent">Cha</span>
                    <span className="text-heading">TTY</span>
                </h1>
                <p className="mt-4 text-lg leading-tight text-heading md:mt-8 md:text-2xl">
                    Melde dich an, um mit deinen Kontakten zu chatten
                </p>
            </header>

            <form
                onSubmit={submit}
                noValidate
                className="relative flex w-full max-w-125 flex-col rounded-3xl bg-bg p-6 pb-8 shadow-[0_0_24px_4px_rgb(0_0_0/0.15)] md:p-8.5 md:pb-13 md:shadow-[0_0_48px_10px_rgb(0_0_0/0.2)] dark:shadow-[0_0_24px_4px_rgb(255_255_255/0.15)] md:dark:shadow-[0_0_48px_10px_rgb(255_255_255/0.15)]"
            >
                <label htmlFor="email" className={`mb-2 text-lg font-bold md:mb-4 md:text-2xl ${err("email") ? "text-primary" : "text-heading"}`}>Benutzername *</label>
                <input id="email" type="email" autoComplete="username" required placeholder="Benutzername"
                    aria-invalid={err("email")} aria-describedby="login-errors"
                    className={`${inputClass} ${err("email") ? invalidInput : ""}`} value={email}
                    onChange={(e) => { setEmail(e.target.value); clearCredentials("email"); }} />

                <label htmlFor="password" className={`mt-6 mb-2 text-lg font-bold md:mt-9 md:mb-4 md:text-2xl ${err("password") ? "text-primary" : "text-heading"}`}>Passwort *</label>
                <input id="password" type="password" autoComplete="current-password" required placeholder="Passwort"
                    aria-invalid={err("password")} aria-describedby="login-errors"
                    className={`${inputClass} ${err("password") ? invalidInput : ""}`} value={password}
                    onChange={(e) => { setPassword(e.target.value); clearCredentials("password"); }} />

                <div className="mt-4 flex flex-col gap-2 text-sm text-muted md:mt-3 md:text-base">
                    <label className="flex items-center justify-between gap-4">
                        <span className={err("agb") ? "text-primary" : ""}>Ich stimme den <a href="/agb" className="text-[#0088ff] hover:underline">AGB</a> zu *</span>
                        <input type="checkbox" required className={checkboxClass} checked={agb} aria-invalid={err("agb")}
                            onChange={(e) => { setAgb(e.target.checked); clearErrors("agb"); }} />
                    </label>
                    <label className="flex items-center justify-between gap-4">
                        <span className={err("privacy") ? "text-primary" : ""}>Ich stimme der <a href="/datenschutz" className="text-[#0088ff] hover:underline">Datenschutzbestimmung</a> zu *</span>
                        <input type="checkbox" required className={checkboxClass} checked={privacy} aria-invalid={err("privacy")}
                            onChange={(e) => { setPrivacy(e.target.checked); clearErrors("privacy"); }} />
                    </label>
                </div>

                <a href="/passwort-vergessen" className="mt-5 self-end text-base text-primary md:text-xl underline underline-offset-4">
                    Passwort vergessen?
                </a>

                <button type="submit" disabled={submitting}
                    className="mt-5 h-12 cursor-pointer disabled:cursor-wait disabled:opacity-70 rounded-full bg-secondary text-xl md:h-15 md:text-2xl text-white shadow-[0_8px_8px_rgb(0_0_0/0.25)] transition hover:brightness-125 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                    Login →
                </button>

                <div id="login-errors" role="alert" className="mt-3 flex flex-col gap-1 px-4 text-center text-sm text-primary empty:hidden">
                    {errors.map((m) => <p key={m}>{m}</p>)}
                </div>
            </form>
        </main>
    );
}