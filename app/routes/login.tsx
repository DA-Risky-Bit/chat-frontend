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
                navigate('/chat');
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
                navigate('/chat');
            }
        }
    }

    return (
        <>
            <form onSubmit={submit}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}></input>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}></input>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}