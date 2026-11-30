"use client";

import { useEffect, useState } from "react";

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

export default function TrackerClient() {
  const [html, setHtml] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const run = async () => {
      const m = window.location.hash.match(/k=([A-Za-z0-9_-]+)/);
      if (!m) {
        setFailed(true);
        return;
      }
      try {
        const res = await fetch("/tracker-payload.txt", { cache: "no-store" });
        if (!res.ok) throw new Error("payload missing");
        const payload = b64ToBytes((await res.text()).trim());
        const iv = payload.slice(0, 12);
        const tag = payload.slice(12, 28);
        const ct = payload.slice(28);
        const keyBytes = b64urlToBytes(m[1]);
        const key = await crypto.subtle.importKey(
          "raw",
          keyBytes as BufferSource,
          { name: "AES-GCM" },
          false,
          ["decrypt"]
        );
        const data = new Uint8Array(ct.length + tag.length);
        data.set(ct, 0);
        data.set(tag, ct.length);
        const plain = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: iv as BufferSource },
          key,
          data as BufferSource
        );
        setHtml(new TextDecoder().decode(plain));
      } catch {
        setFailed(true);
      }
    };
    run();
  }, []);

  if (html !== null) {
    return (
      <div className="flex flex-col flex-1 items-center w-full">
        <main
          className="w-full max-w-3xl px-6 sm:px-10 py-8 sm:py-10 flex flex-col gap-7"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    );
  }

  if (failed) {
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
