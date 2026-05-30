"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props { onOpen: () => void; }

export default function Loader({ onOpen }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{ background:"var(--bg)" }}
      exit={{ opacity:0, scale:1.04 }}
      transition={{ duration:0.9, ease:[0.76,0,0.24,1] }}
    >
      {/* Blurred hero background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero.jpg" alt=""
          style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top",
            filter:"blur(24px) saturate(0.55) brightness(1.08)", transform:"scale(1.18)", opacity:0.25 }}/>
        <div className="absolute inset-0" style={{ background:"rgba(247,243,237,0.86)" }}/>
      </div>

      {/* Outer rotating ring */}
      <motion.div className="absolute"
        animate={{ rotate:360 }} transition={{ duration:32, repeat:Infinity, ease:"linear" }}>
        <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
          <circle cx="170" cy="170" r="158" stroke="url(#rg1)" strokeWidth="0.6" strokeDasharray="6 14"/>
          <circle cx="170" cy="170" r="135" stroke="rgba(201,168,76,0.1)" strokeWidth="0.4" strokeDasharray="2 18"/>
          {[0,45,90,135,180,225,270,315].map(a => (
            <g key={a} transform={`rotate(${a} 170 170)`}>
              <circle cx="170" cy="13" r="3" fill="var(--gold)" opacity="0.42"/>
            </g>
          ))}
          <defs>
            <linearGradient id="rg1" x1="0" y1="0" x2="340" y2="340">
              <stop offset="0%" stopColor="rgba(160,120,48,0.22)"/>
              <stop offset="50%" stopColor="rgba(226,196,114,0.62)"/>
              <stop offset="100%" stopColor="rgba(160,120,48,0.22)"/>
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Inner counter ring */}
      <motion.div className="absolute"
        animate={{ rotate:-360 }} transition={{ duration:24, repeat:Infinity, ease:"linear" }}>
        <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="104" stroke="rgba(201,168,76,0.16)" strokeWidth="0.5" strokeDasharray="1 9"/>
        </svg>
      </motion.div>

      {/* Centre */}
      <div className="relative z-10 flex flex-col items-center text-center px-8 max-w-sm mx-auto">

        <motion.div className="mb-5"
          initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }}
          transition={{ delay:0.15, duration:0.7, ease:[0.34,1.56,0.64,1] }}>
          <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
            <path d="M25 3 L27.3 18 L43 16 L29 25 L40 42 L25 33 L10 42 L21 25 L7 16 L22.7 18 Z"
              fill="url(#sg1)" opacity="0.88"/>
            <circle cx="25" cy="25" r="5" fill="var(--gold)"/>
            <circle cx="25" cy="25" r="2.2" fill="var(--bg)"/>
            <defs>
              <linearGradient id="sg1" x1="0" y1="0" x2="50" y2="50">
                <stop offset="0%" stopColor="#E2C472"/>
                <stop offset="100%" stopColor="#A07830"/>
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        <motion.p
          initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
          transition={{ delay:0.3, duration:0.8 }}
          style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.68)",
            fontSize:"0.54rem", letterSpacing:"0.5em", textTransform:"uppercase", marginBottom:"18px" }}
        >
          Undangan Pernikahan
        </motion.p>

        <motion.div initial={{ opacity:0, y:22 }} animate={{ opacity:1, y:0 }}
          transition={{ delay:0.45, duration:1, ease:"easeOut" }}>
          <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300,
            fontSize:"clamp(2.2rem,10vw,4rem)", lineHeight:1.05, color:"var(--ink)" }}>
            Irfan Efendi
          </h1>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
            fontSize:"clamp(1.3rem,5vw,2rem)", color:"var(--gold)", margin:"4px 0" }}>
            &amp;
          </p>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300,
            fontSize:"clamp(1.4rem,7vw,2.8rem)", lineHeight:1.1, color:"var(--ink)" }}>
            Syarifah Intan Maughfiroh
          </h2>
        </motion.div>

        <motion.div className="h-px w-28 mx-auto my-5"
          style={{ background:"linear-gradient(90deg,transparent,var(--gold),transparent)" }}
          initial={{ scaleX:0 }} animate={{ scaleX:1 }}
          transition={{ delay:0.72, duration:0.9 }}/>

        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }}
          transition={{ delay:0.9, duration:0.8 }}
          style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)",
            fontSize:"0.9rem", letterSpacing:"0.12em", marginBottom:"36px" }}>
          13 Juni 2026 &nbsp;·&nbsp; Banyuwangi
        </motion.p>

        <AnimatePresence>
          {ready && (
            <motion.button
              initial={{ opacity:0, y:18, scale:0.88 }}
              animate={{ opacity:1, y:0, scale:1 }}
              transition={{ duration:0.7, ease:[0.34,1.56,0.64,1] }}
              onClick={onOpen}
              className="btn"
              style={{ minWidth:"210px" }}
              whileHover={{ scale:1.05 }}
              whileTap={{ scale:0.96 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Buka Undangan
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-8 left-8 right-8 h-px" style={{ background:"rgba(201,168,76,0.1)" }}>
        <motion.div className="h-full"
          style={{ background:"linear-gradient(90deg,var(--gold-deep),var(--gold-light))" }}
          initial={{ width:"0%" }} animate={{ width:"100%" }}
          transition={{ duration:2, ease:"easeInOut" }}/>
      </div>
    </motion.div>
  );
}
