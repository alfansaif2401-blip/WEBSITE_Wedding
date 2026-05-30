"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Loader          from "../components/Loader";
import AudioController from "../components/AudioController";
import Cover           from "../components/Cover";
import About           from "../components/About";
import Countdown       from "../components/Countdown";
import Event           from "../components/Event";
import Gift            from "../components/Gift";
import RSVP            from "../components/RSVP";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio("/audio/gamelan.mp3");
    a.loop = true;
    a.volume = 0;
    audioRef.current = a;
  }, []);

  const handleOpen = () => {
    setOpened(true);
    const a = audioRef.current;
    if (!a) return;
    a.play().catch(() => {});
    let v = 0;
    const t = setInterval(() => {
      v = Math.min(v + 0.035, 0.42);
      if (audioRef.current) audioRef.current.volume = v;
      if (v >= 0.42) clearInterval(t);
    }, 100);
  };

  return (
    <>
      <AnimatePresence>
        {!opened && <Loader onOpen={handleOpen} />}
      </AnimatePresence>

      <AnimatePresence>
        {opened && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          >
            <AudioController audioRef={audioRef} />
            <Cover />
            <About />
            <Countdown />
            <Event />
            <Gift />
            <RSVP />

            {/* Footer */}
            <footer className="batik relative py-16 px-6 text-center overflow-hidden"
              style={{ background: "var(--bg-warm)" }}>
              <div className="absolute top-0 inset-x-0 h-px"
                style={{ background: "linear-gradient(90deg,transparent,rgba(201,168,76,0.45),transparent)" }} />

              <div className="flex justify-center mb-6">
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <circle cx="26" cy="26" r="22" stroke="rgba(201,168,76,0.22)" strokeWidth="0.5"/>
                  <path d="M26 6 L27.8 18 L40 17 L29 24 L36 38 L26 32 L16 38 L23 24 L12 17 L24.2 18 Z"
                    stroke="rgba(201,168,76,0.5)" strokeWidth="0.8" fill="none"/>
                  <circle cx="26" cy="26" r="3.5" fill="rgba(201,168,76,0.18)" stroke="rgba(201,168,76,0.5)" strokeWidth="0.5"/>
                  <circle cx="26" cy="26" r="1.4" fill="var(--gold)" opacity="0.6"/>
                </svg>
              </div>

              <p className="shimmer mb-2"
                style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.5rem,5vw,2.3rem)", fontWeight:300 }}>
                Irfan &amp; Syarifah Intan
              </p>
              <div className="h-px w-14 mx-auto my-4"
                style={{ background:"linear-gradient(90deg,transparent,var(--gold),transparent)" }} />
              <p style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontSize:"0.88rem", fontStyle:"italic", lineHeight:1.85 }}>
                Mugi-mugi dados keluarga ingkang sakinah, mawaddah, warahmah.
                <br/>
                <span style={{ color:"var(--gold)" }}>✦</span> Matur sembah nuwun sanget <span style={{ color:"var(--gold)" }}>✦</span>
              </p>
              <p className="mt-8" style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-faint)", fontSize:"0.7rem", letterSpacing:"0.25em", textTransform:"uppercase" }}>
                13 · 06 · 2026 · Banyuwangi
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
