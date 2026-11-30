"use client";

import { useEffect, useState } from "react";

const ITER = 1000000;

function b64urlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  const bin = atob(b64 + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

type Stage = "init" | "nolink" | "ask" | "working" | "open";

export default function TrackerClient() {
  const [html, setHtml] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("init");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState(false);
  const [linkKey, setLinkKey] = useState<Uint8Array | null>(null);

  useEffect(() => {
    const m = window.location.hash.match(/k=([A-Za-z0-9_-]+)/);
    if (!m) {
      setStage("nolink");
      return;
    }
    try {
      setLinkKey(b64urlToBytes(m[1]));
      setStage("ask");
    } catch {
      setStage("nolink");
    }
  }, []);

  const unlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkKey || !pass) return;
    setErr(false);
    setStage("working");
    try {
      const res = await fetch("/tk-payload.txt", { cache: "no-store" });
      if (!res.ok) throw new Error("payload missing");
      const payload = b64ToBytes((await res.text()).trim());
      const salt = payload.slice(0, 16);
      const iv = payload.slice(16, 28);
      const ct = payload.slice(28);
      const enc = new TextEncoder().encode(pass);
      const pk = await crypto.subtle.importKey("raw", enc, "PBKDF2", false, ["deriveKey"]);
      const fullSalt = new Uint8Array(salt.length + linkKey.length);
      fullSalt.set(salt, 0);
      fullSalt.set(linkKey, salt.length);
      const key = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: fullSalt as BufferSource, iterations: ITER, hash: "SHA-256" },
        pk,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"]
      );
      const plain = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: iv as BufferSource },
        key,
        ct as BufferSource
      );
      setHtml(new TextDecoder().decode(plain));
      setStage("open");
    } catch {
      setErr(true);
      setStage("ask");
    }
  };

  if (html !== null && stage === "open") {
    return (
      <div className="flex flex-col flex-1 items-center w-full">
        <main
          className="w-full max-w-3xl px-6 sm:px-10 py-8 sm:py-10 flex flex-col gap-7"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    );
  }

  if (stage === "ask" || stage === "working") {
    return (
      <div className="flex flex-col flex-1 items-center w-full justify-center">
        <main className="w-full max-w-3xl px-6 sm:px-10 py-8 sm:py-10 flex flex-col gap-4 items-start fade-up">
          <span className="monogram" aria-hidden>
            SF
          </span>
          <div className="label">Private page</div>
          <h1 className="display text-[32px] sm:text-4xl font-medium text-foreground">
            Enter passphrase.
          </h1>
          <form onSubmit={unlock} className="flex flex-col gap-3 w-full max-w-sm">
            <input
              type="password"
              autoComplete="current-password"
              autoFocus
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Passphrase"
              className="card"
              style={{ padding: "12px 14px", fontSize: 15, width: "100%", outline: "none" }}
            />
            <button
              type="submit"
              disabled={stage === "working"}
              className="label"
              style={{
                padding: "11px 16px",
                borderRadius: 999,
                background: "var(--foreground)",
                color: "var(--background)",
                cursor: "pointer",
                alignSelf: "flex-start",
              }}
            >
              {stage === "working" ? "Unlocking..." : "Unlock"}
            </button>
            {err && <p className="text-sm text-muted">That did not unlock. Check the link and passphrase.</p>}
          </form>
        </main>
      </div>
    );
  }

  if (stage === "nolink") {
    return (
      <div className="flex flex-col flex-1 items-center w-full justify-center">
        <main className="w-full max-w-3xl px-6 sm:px-10 py-8 sm:py-10 flex flex-col gap-4 items-start fade-up">
          <span className="monogram" aria-hidden>
            SF
          </span>
          <div className="label">Private page</div>
          <h1 className="display text-[32px] sm:text-4xl font-medium text-foreground">
            Nothing to see here.
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            This page only opens from Sam&apos;s private link.
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 items-center w-full justify-center">
      <main className="w-full max-w-3xl px-6 sm:px-10 py-8 sm:py-10">
        <div className="label">Loading</div>
      </main>
    </div>
  );
}
