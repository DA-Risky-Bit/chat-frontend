/*
    Created using Claude AI

    please create a 404 default error page for my Website according to the style of my prototype.
*/

import { Link } from "react-router";

export default function NotFound() {
    return (
        <main className="relative flex min-h-full w-full items-center justify-center overflow-hidden bg-bg px-6 py-28">
            <svg aria-hidden="true" viewBox="0 0 130 120" className="pointer-events-none absolute top-0 left-0 w-40 lg:w-65">
                <path className="fill-sidebar" d="M55.5 58.5C109.5 41 132.5 0 137.5 -18.5V-35L-55 -31V129C-50.5 134.667 -12.5 129 9 114C30.5 99 35.4325 65.0033 55.5 58.5Z" />
                <path fill="#3a352f" d="M-16.5 43.5C37.5 26 60.5 -15 65.5 -33.5V-50L-127 -46V114C-122.5 119.667 -84.5 114 -63 99C-41.5 84 -36.5675 50.0033 -16.5 43.5Z" />
            </svg>
            <svg aria-hidden="true" viewBox="418 209 222 151" className="pointer-events-none absolute right-0 bottom-0 w-64 lg:w-111">
                <path className="fill-sidebar" d="M509.808 292.083C450.305 328.89 430 331 408 380.132V399L647 394.426V211.467C641.413 204.987 594.234 211.467 567.54 228.619C540.847 245.772 535 276.5 509.808 292.083Z" />
                <path fill="#3a352f" d="M617.732 283.589C557.982 301.072 532.532 342.033 527 360.516V377L740 373.004V213.155C735.021 207.494 692.974 213.155 669.184 228.141C645.395 243.127 639.937 277.091 617.732 283.589Z" />
            </svg>

            <div className="relative flex w-full max-w-125 flex-col items-center rounded-3xl bg-bg p-8.5 py-13 text-center shadow-[0_0_48px_10px_rgb(0_0_0/0.2)] dark:shadow-[0_0_48px_10px_rgb(255_255_255/0.15)]">
                <h1 className="text-9xl font-black tracking-tight">
                    <span className="text-accent">4</span>
                    <span className="text-heading">04</span>
                </h1>
                <p className="mt-4 text-2xl text-heading">This page doesn't exist.</p>
                <Link
                    to="/"
                    className="mt-10 flex h-15 w-full items-center justify-center rounded-full bg-secondary text-2xl text-white shadow-[0_8px_8px_rgb(0_0_0/0.25)] transition hover:brightness-125 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                    Back to home →
                </Link>
            </div>
        </main>
    );
}