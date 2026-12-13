/**
 * Generated using Claude AI:
 * i want to check if the user is logged in on every reload.
 * I do have router in my project but i am not sure how to use it for this
 */

import { Outlet, redirect } from "react-router";
import { api } from "~/api/clients";

export async function clientLoader() {
    const res = await api("/api/chat/loggedIn", { method: "GET" });

    if (!res.ok) {
        throw redirect("/login");
    }

    return null;
}

// also run on a full page load, not only on in-app navigation
clientLoader.hydrate = true as const;

export function HydrateFallback() {
    return <p>Loading...</p>;
}

export default function Protected() {
    return <Outlet />;
}