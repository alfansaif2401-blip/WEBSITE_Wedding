"use client";

import { useState, RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props { audioRef: RefObject<HTMLAudioElement | null>; }

export default function AudioController({ audioRef }: Props) {
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      let v = a.volume;
      const t = setInterval(() => {
        v = Math.max(0, v - 0.05);
        if (audioRef.current) audioRef.current.volume = v;
        if (v <= 0) { audioRef.current?.pause(); clearInterval(t); }
      }, 60);
    } else {
      a.volume = 0;
      a.play().catch(() => {});
      let v = 0;
      const t = setInterval(() => {
        v = Math.min(0.42, v + 0.035);
        if (audioRef.current) audioRef.current.volume = v;
        if (v >= 0.42) clearInterval(t);
      }, 80);
    }
    setPlaying(!playing);
  };

  return (
    <motion.div
      className="fixed bottom-6 right-5 z-50 flex items-center gap-3"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <motion.span
        initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4 }}
        style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-faint)", fontSize:"0.6rem", letterSpacing:"0.28em", textTransform:"uppercase" }}
      >
        {playing ? "Musik" : "Bisu"}
      </motion.span>

      <motion.button
        onClick={toggle}
        aria-label={playing ? "Matikan musik" : "Putar musik"}
        className="relative flex items-center justify-center rounded-full"
        style={{
          width:48, height:48,
          background:"rgba(253,250,246,0.9)",
          border:"1px solid rgba(201,168,76,0.32)",
          boxShadow:"0 4px 18px rgba(28,26,24,0.1), inset 0 1px 0 rgba(255,255,255,0.8)",
          backdropFilter:"blur(10px)",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
      >
        {playing && (
          <>
            <motion.span className="absolute inset-0 rounded-full"
              style={{ border:"1px solid rgba(201,168,76,0.28)" }}
              animate={{ scale:[1,1.7], opacity:[0.5,0] }}
              transition={{ duration:1.8, repeat:Infinity, ease:"easeOut" }}
            />
            <motion.span className="absolute inset-0 rounded-full"
              style={{ border:"1px solid rgba(201,168,76,0.14)" }}
              animate={{ scale:[1,2.2], opacity:[0.3,0] }}
              transition={{ duration:1.8, repeat:Infinity, ease:"easeOut", delay:0.5 }}
            />
          </>
        )}
        <AnimatePresence mode="wait">
          {playing ? (
            <motion.span key="on" initial={{ opacity:0,rotate:-90 }} animate={{ opacity:1,rotate:0 }} exit={{ opacity:0,rotate:90 }} transition={{ duration:0.2 }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold-deep)" strokeWidth="1.5">
                <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
              </svg>
            </motion.span>
          ) : (
            <motion.span key="off" initial={{ opacity:0,rotate:90 }} animate={{ opacity:1,rotate:0 }} exit={{ opacity:0,rotate:-90 }} transition={{ duration:0.2 }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold-deep)" strokeWidth="1.5">
                <line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v9M9 5l12-2v8"/>
                <circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}
