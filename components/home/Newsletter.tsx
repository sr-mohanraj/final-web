"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Loader2 } from "lucide-react";
import { Reveal } from "../Reveal";

type Status = "idle" | "loading" | "success" | "error";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section className="container-page py-24 sm:py-28">
      <Reveal>
        <div className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900 px-6 py-14 text-center sm:px-14">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-seafoam-300">
            <Mail className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
            Stay updated on new catalog items &amp; markets
          </h2>
          <p className="mt-3 max-w-md text-sm text-ice-200/80">
            Occasional updates on seasonal availability, certifications, and new export markets. No spam.
          </p>

          {status === "success" ? (
            <p className="mt-6 flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-seafoam-300">
              <CheckCircle2 className="h-5 w-5" aria-hidden /> Thanks - you&apos;re on the list.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="focus-ring min-h-[44px] flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm text-white placeholder:text-ice-200/50"
              />
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-maroon-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-600 disabled:opacity-60"
              >
                {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                Subscribe
              </button>
            </form>
          )}
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm text-maroon-300">
              {error}
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
