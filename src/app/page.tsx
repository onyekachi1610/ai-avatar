"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Maximize, Minimize } from "lucide-react";

const AGENT_NAME = process.env.NEXT_PUBLIC_D_ID_AGENT_NAME || "Emmanuel";
const AGENT_ID = process.env.NEXT_PUBLIC_D_ID_AGENT_ID || "v2_agt_HcPKKVt6";
const CLIENT_KEY =
  process.env.NEXT_PUBLIC_D_ID_CLIENT_KEY || "ck_abeazObaqWqyaE-AK2pUa";

export default function Home() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = useCallback(() => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element;
      webkitExitFullscreen?: () => Promise<void>;
    };
    const el = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };

    const active = doc.fullscreenElement || doc.webkitFullscreenElement;
    if (!active) {
      (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
    } else {
      (doc.exitFullscreen || doc.webkitExitFullscreen)?.call(doc);
    }
  }, []);

  useEffect(() => {
    const onChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element };
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  // ---- Keep the agent session alive across idle gaps ----
  // The D-ID plan caps the session at ~120s of inactivity and then prompts to
  // reconnect. We can't raise that cap from the API, so instead we reconnect
  // automatically (silently) the moment it drops, and — with ?keepalive=1 —
  // nudge the data channel every 90s to try to postpone the drop entirely.
  useEffect(() => {
    type DidApi = {
      functions?: { reconnect?: () => void; interrupt?: () => void };
      events?: {
        on?: (
          name: string,
          cb: (...args: unknown[]) => void
        ) => (() => void) | void;
      };
    };
    const getApi = () =>
      (window as Window & { DID_AGENTS_API?: DidApi }).DID_AGENTS_API;

    let cancelled = false;
    let apiPoll: ReturnType<typeof setInterval> | undefined;
    let keepAlive: ReturnType<typeof setInterval> | undefined;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;
    let lastDomClick = 0;
    let speaking = false;
    const offs: Array<() => void> = [];
    const wantKeepAlive =
      typeof location !== "undefined" &&
      new URLSearchParams(location.search).has("keepalive");

    const scheduleReconnect = () => {
      if (cancelled || reconnectTimer || attempts > 40) return;
      reconnectTimer = setTimeout(() => {
        reconnectTimer = undefined;
        attempts += 1;
        try {
          getApi()?.functions?.reconnect?.();
        } catch {
          /* ignore */
        }
      }, 1200);
    };

    const handleEvent = (name: string) => (...args: unknown[]) => {
      const blob = (name + " " + JSON.stringify(args)).toLowerCase();
      if (/speak|talk|playing|start/.test(blob)) speaking = true;
      if (/idle|stop|done|end|ready/.test(blob)) speaking = false;
      if (/disconnect|closed|fail|timeout|expired|reconnect/.test(blob)) {
        scheduleReconnect();
      }
    };

    const wire = (api: DidApi) => {
      [
        "connectionStateChange",
        "ConnectionStateChange",
        "connection",
        "connectionState",
        "videoStateChange",
        "newMessage",
        "error",
        "stateChange",
      ].forEach((n) => {
        try {
          const off = api.events?.on?.(n, handleEvent(n));
          if (typeof off === "function") offs.push(off);
        } catch {
          /* ignore */
        }
      });

      if (wantKeepAlive) {
        keepAlive = setInterval(() => {
          if (speaking) return; // never interrupt an answer in progress
          try {
            api.functions?.interrupt?.();
          } catch {
            /* ignore */
          }
        }, 90_000);
      }
    };

    apiPoll = setInterval(() => {
      const api = getApi();
      if (api && !cancelled) {
        clearInterval(apiPoll);
        apiPoll = undefined;
        wire(api);
      }
    }, 500);

    // Fallback: click D-ID's own "Reconnect" button if the widget shows it.
    const domPoll = setInterval(() => {
      const sr = document.getElementById("did-agent-container")?.shadowRoot;
      if (!sr) return;
      if (Date.now() - lastDomClick < 4000) return;
      sr.querySelectorAll("button").forEach((b) => {
        if (/reconnect/i.test(b.textContent || "")) {
          lastDomClick = Date.now();
          attempts += 1;
          (b as HTMLButtonElement).click();
        }
      });
    }, 1500);

    return () => {
      cancelled = true;
      if (apiPoll) clearInterval(apiPoll);
      if (keepAlive) clearInterval(keepAlive);
      clearInterval(domPoll);
      if (reconnectTimer) clearTimeout(reconnectTimer);
      offs.forEach((off) => {
        try {
          off();
        } catch {
          /* ignore */
        }
      });
    };
  }, []);

  useEffect(() => {
    // Point the D-ID agent at the Emmanuel Koomson voice (voice id comes from D_ID_VOICE_ID)
    fetch("/api/set-voice").catch((e) =>
      console.warn("Could not apply agent voice:", e)
    );

    // Remove any previously injected D-ID script
    const existingScript = document.querySelector('script[data-name="did-agent"]');
    if (existingScript) existingScript.remove();

    // Clear the container
    const container = document.getElementById("did-agent-container");
    if (container) container.innerHTML = "";

    // CSS to inject into D-ID's shadow DOM to force the video to fill 16:9
    const fillCSS = `
      .didagent__main__wrapper,
      .didagent__embedded__container,
      .didagent__embedded__video__container {
        width: 100% !important;
        height: 100% !important;
        max-width: 100% !important;
        max-height: 100% !important;
        overflow: hidden !important;
      }
      .didagent__embedded__video__container > video,
      .didagent__embedded__video__container video,
      video.didagent__embedded__video__idle,
      video.didagent__embedded__video__stream {
        width: 100% !important;
        height: 100% !important;
        min-width: 100% !important;
        min-height: 100% !important;
        max-width: none !important;
        max-height: none !important;
        object-fit: cover !important;
        object-position: center 20% !important;
        left: 0 !important;
        top: 0 !important;
        transform: none !important;
        position: absolute !important;
      }
      .didagent__background {
        display: none !important;
      }
    `;

    // Poll every 300ms to inject styles once D-ID has booted and attached its shadow root
    const timer = setInterval(() => {
      // D-ID injects its global styles into a <style id="d-id-agent-style"> in <head>
      const didGlobalStyle = document.getElementById("d-id-agent-style");
      if (didGlobalStyle && !didGlobalStyle.textContent?.includes("/* fill-override */")) {
        didGlobalStyle.textContent += `\n/* fill-override */\n${fillCSS}`;
      }

      // D-ID mounts its player into a shadow root — on <div#did-agent-container>
      // in this widget version, or a body-level .didagent_target in others.
      const shadowHosts: (Element | null)[] = [
        document.getElementById("did-agent-container"),
        ...document.querySelectorAll(".didagent_target"),
      ];
      shadowHosts.forEach((host) => {
        const sr = host?.shadowRoot;
        if (!sr || sr.getElementById("fill-override")) return;
        const s = document.createElement("style");
        s.id = "fill-override";
        s.textContent = fillCSS;
        sr.appendChild(s);
      });
    }, 300);

    // Mount the D-ID script
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://agent.d-id.com/v2/index.js";
    script.setAttribute("data-mode", "full");
    script.setAttribute("data-client-key", CLIENT_KEY);
    script.setAttribute("data-agent-id", AGENT_ID);
    script.setAttribute("data-name", "did-agent");
    script.setAttribute("data-monitor", "true");
    script.setAttribute("data-target-id", "did-agent-container");
    document.body.appendChild(script);

    return () => {
      clearInterval(timer);
      script.remove();
    };
  }, []);

  return (
    <main className="bg-[#070709] text-white min-h-screen w-screen flex flex-col items-center justify-center relative overflow-hidden font-sans">
      {/* MTN DigiFest Ghana Header */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-4 pointer-events-none">
        <div className="relative w-20 h-10 flex items-center justify-center bg-[#FFCC00] rounded-xl px-2 shadow-[0_0_20px_rgba(255,204,0,0.35)] pointer-events-auto">
          <Image
            src="/MTN_Logo.png"
            alt="MTN"
            width={70}
            height={28}
            className="object-contain"
            priority
          />
        </div>
        <div className="flex flex-col">
          <span className="text-[#FFCC00] font-bold tracking-widest text-xs uppercase">
            MTN DigiFest Ghana 2026
          </span>
          <span className="text-white/90 font-bold text-sm">
            {AGENT_NAME} • AI Keynote Presenter
          </span>
        </div>
      </div>

      {/* 16:9 Landscape Avatar Window */}
      <div
        className={`avatar-stage-wrap relative w-full h-screen flex items-center justify-center overflow-hidden pt-16 px-4 ${
          isFullscreen ? "is-fullscreen" : ""
        }`}
      >
        <div className={`aspect-16-9-window ${isFullscreen ? "is-fullscreen" : ""}`}>
          <div
            id="did-agent-container"
            className="w-full h-full relative overflow-hidden"
          />

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"}
            className="absolute bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-xs font-semibold text-white/90 backdrop-blur-md transition-colors hover:bg-black/90"
          >
            {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
            <span>{isFullscreen ? "Exit" : "Full screen"}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
