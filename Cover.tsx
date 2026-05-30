"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Cover() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imgY     = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY    = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade     = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({ x: ((e.clientX - r.left) / r.width - 0.5) * 22, y: ((e.clientY - r.top) / r.height - 0.5) * 14 });
  };

  return (
    <section
      ref={ref}
      id="cover"
      onMouseMove={onMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      className="relative flex items-center justify-center overflow-hidden"
      style={{ height: "100dvh", minHeight: "100svh", background: "var(--bg)" }}
    >
      {/* ═══ HERO PHOTO — Ken Burns + parallax + mouse 3D ═══ */}
      <motion.div className="absolute inset-0 z-0" style={{ y: imgY, scale: imgScale }}>
        <motion.div
          className="absolute"
          style={{ inset: "-10%" }}
          animate={{ x: mouse.x * 0.48, y: mouse.y * 0.48 }}
          transition={{ type: "spring", stiffness: 50, damping: 16 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero.jpg"
            alt="Irfan Efendi & Syarifah Intan Maughfiroh"
            style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top", display:"block" }}
          />
        </motion.div>
      </motion.div>

      {/* ═══ EDGE BLENDING — foto menyatu sempurna ke background ═══ */}
      {/* Top */}
      <div className="absolute top-0 inset-x-0 z-[2]"
        style={{ height:"22%", background:"linear-gradient(to bottom,var(--bg) 0%,rgba(247,243,237,0) 100%)" }}/>
      {/* Bottom — lebih tebal agar seamless */}
      <div className="absolute bottom-0 inset-x-0 z-[2]"
        style={{ height:"58%", background:"linear-gradient(to top,var(--bg) 0%,rgba(247,243,237,0.95) 22%,rgba(247,243,237,0) 100%)" }}/>
      {/* Left */}
      <div className="absolute inset-y-0 left-0 z-[2]"
        style={{ width:"18%", background:"linear-gradient(to right,var(--bg) 0%,rgba(247,243,237,0) 100%)" }}/>
      {/* Right */}
      <div className="absolute inset-y-0 right-0 z-[2]"
        style={{ width:"18%", background:"linear-gradient(to left,var(--bg) 0%,rgba(247,243,237,0) 100%)" }}/>
      {/* Warm tint */}
      <div className="absolute inset-0 z-[1]" style={{ background:"rgba(247,243,237,0.06)" }}/>

      {/* Gold top line */}
      <div className="absolute top-0 inset-x-0 h-px z-[3]"
        style={{ background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.75),rgba(240,223,160,0.95),rgba(201,168,76,0.75),transparent)" }}/>

      {/* ═══ CORNER ORNAMENTS ═══ */}
      {[
        { pos:"top-5 left-5",     rot:0   },
        { pos:"top-5 right-5",    rot:90  },
        { pos:"bottom-24 right-5",rot:180 },
        { pos:"bottom-24 left-5", rot:270 },
      ].map(({ pos, rot }, i) => (
        <motion.div key={i} className={`absolute ${pos} z-[4]`}
          style={{ width:48, height:48, transform:`rotate(${rot}deg)` }}
          initial={{ opacity:0, scale:0 }} animate={{ opacity:1, scale:1 }}
          transition={{ delay:0.2 + i*0.1, duration:0.6, ease:[0.34,1.56,0.64,1] }}>
          <svg viewBox="0 0 48 48" fill="none">
            <path d="M4 4 L4 20 L7 20 L7 7 L20 7 L20 4 Z"
              stroke="rgba(201,168,76,0.55)" strokeWidth="1" fill="none"/>
            <circle cx="4" cy="4" r="2" fill="rgba(201,168,76,0.58)"/>
            <path d="M4 24 L4 28 L8 28" stroke="rgba(201,168,76,0.3)" strokeWidth="0.7" fill="none"/>
          </svg>
        </motion.div>
      ))}

      {/* ═══ TEXT ═══ */}
      <motion.div
        className="relative z-[5] flex flex-col items-center text-center px-6 pb-24"
        style={{ y: textY, opacity: fade }}
      >
        <motion.p
          initial={{ opacity:0, y:-12 }} animate={{ opacity:1, y:0 }}
          transition={{ delay:0.08, duration:0.9 }}
          style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.75)",
            fontSize:"0.56rem", letterSpacing:"0.46em", textTransform:"uppercase", marginBottom:"20px" }}
        >
          Walimatul Ursy
        </motion.p>

        {/* Groom — UTAMA */}
        <div className="overflow-hidden">
          <motion.h1 className="shimmer"
            initial={{ y:"110%" }} animate={{ y:0 }}
            transition={{ delay:0.22, duration:1.05, ease:[0.76,0,0.24,1] }}
            style={{ fontFamily:"'Cormorant Garamond',serif",
              fontSize:"clamp(3rem,13vw,8rem)", fontWeight:300, lineHeight:0.92, letterSpacing:"-0.015em" }}
          >
            Irfan Efendi
          </motion.h1>
        </div>

        <motion.span
          initial={{ opacity:0, scale:0.2 }} animate={{ opacity:1, scale:1 }}
          transition={{ delay:0.5, duration:0.65, ease:[0.34,1.56,0.64,1] }}
          style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.3rem,5vw,3.5rem)",
            color:"var(--gold)", fontStyle:"italic", fontWeight:300, display:"block", margin:"3px 0" }}
        >
          &amp;
        </motion.span>

        {/* Bride */}
        <div className="overflow-hidden mb-6">
          <motion.h2 className="shimmer"
            initial={{ y:"110%" }} animate={{ y:0 }}
            transition={{ delay:0.36, duration:1.05, ease:[0.76,0,0.24,1] }}
            style={{ fontFamily:"'Cormorant Garamond',serif",
              fontSize:"clamp(1.6rem,8vw,4.8rem)", fontWeight:300, lineHeight:0.95, letterSpacing:"-0.01em" }}
          >
            Syarifah Intan Maughfiroh
          </motion.h2>
        </div>

        <motion.div className="h-px mb-5"
          style={{ width:160, background:"linear-gradient(90deg,transparent,var(--gold),transparent)" }}
          initial={{ scaleX:0 }} animate={{ scaleX:1 }}
          transition={{ delay:0.68, duration:0.95 }}/>

        <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
          transition={{ delay:0.88, duration:0.8 }}
          className="flex flex-col items-center gap-1 mb-8">
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
            color:"rgba(28,26,24,0.75)", fontSize:"clamp(0.95rem,2.8vw,1.2rem)" }}>
            Mugi-mugi Dados Keluarga Sakinah
          </p>
          <p style={{ fontFamily:"'EB Garamond',serif", color:"rgba(160,120,48,0.72)",
            fontSize:"0.8rem", letterSpacing:"0.16em" }}>
            Sabtu, 13 Juni 2026 · Banyuwangi
          </p>
        </motion.div>

        <motion.a href="#about" initial={{ opacity:0 }} animate={{ opacity:1 }}
          transition={{ delay:1.2 }}
          className="bounce flex flex-col items-center gap-2 cursor-pointer">
          <span style={{ fontFamily:"'EB Garamond',serif", color:"rgba(160,120,48,0.58)",
            fontSize:"0.6rem", letterSpacing:"0.32em", textTransform:"uppercase" }}>
            Lihat Undangan
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="rgba(160,120,48,0.48)" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
        </motion.a>
      </motion.div>
    </section>
  );
}
