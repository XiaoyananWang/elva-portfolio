"use client";

import { useState, type SubmitEvent } from "react";
import { Send } from "lucide-react";

// Your Formspree endpoint, from formspree.io
const FORMSPREE_URL = "https://formspree.io/f/mnpvbaay";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
    "w-full rounded-2xl border border-[#d6d0d3] bg-cream px-4 py-3.5 text-base text-ink placeholder:text-muted/70 focus:border-purple focus:outline-none focus:ring-2 focus:ring-lavender";

export default function ContactForm() {
    const [status, setStatus] = useState<Status>("idle");

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault(); // stop the browser from reloading the page
        const form = event.currentTarget;
        setStatus("sending");

        try {
            const response = await fetch(FORMSPREE_URL, {
                method: "POST",
                body: new FormData(form), // reads every input by its "name"
                headers: { Accept: "application/json" },
            });

            if (response.ok) {
                setStatus("sent");
                form.reset(); // clear the fields
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error"); // no internet, or Formspree is down
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex min-w-0 flex-[1.3_1_480px] flex-col gap-[18px] rounded-3xl border border-line bg-white p-6 sm:p-8"
        >
            <h2 className="text-[26px] font-semibold">Send me a message</h2>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-[15px] font-medium">
                    Your name
                    <input type="text" name="name" required placeholder="Jane Smith" className={inputClass} />
                </label>
                <label className="flex flex-col gap-2 text-[15px] font-medium">
                    Your email
                    <input type="email" name="email" required placeholder="jane@company.com" className={inputClass} />
                </label>
            </div>

            <label className="flex flex-col gap-2 text-[15px] font-medium">
                Message
                <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Hi Elva, I’d love to chat about…"
                    className={`${inputClass} resize-y`}
                />
            </label>

            <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-[50px] items-center gap-2.5 self-start rounded-full bg-ink px-7 font-medium text-white transition hover:bg-black disabled:opacity-60"
            >
                <Send size={18} aria-hidden="true" />
                {status === "sending" ? "Sending…" : "Send message"}
            </button>

            {/* aria-live: screen readers read this out when it changes */}
            <p aria-live="polite" className="text-[15px]">
                {status === "sent" && (
                    <span className="text-purple">Thank you! Your message is on its way, and I’ll reply within a day or two.</span>
                )}
                {status === "error" && (
                    <span className="text-[#b3261e]">Sorry, that didn’t send. Please try again, or message me on LinkedIn.</span>
                )}
            </p>
        </form>
    );
}