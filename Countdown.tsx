"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Divider from "./Divider";

const WEDDING = new Date("2026-06-13T08:00:00");
function getLeft() {
  const d = WEDDING.getTime() - Date.now();
  if (d <= 0) return { days:0, hours:0, mins:0, secs:0 };
  return { days:Math.floor(d/86400000), hours:Math.floor((d%86400000)/3600000), mins:Math.floor((d%3600000)/60000), secs:Math.floor((d%60000)/1000) };
}

function FlipDigit({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, "0");
  const prev = useRef(str);
  const changed = prev.current !== str;
  useEffect(() => { prev.current = str; });

  return (
    <div className="flex flex-col items-center gap-2">
      <div style={{ perspective: 500 }}>
        <AnimatePresence mode="popLayout">
          <motion.div key={str}
            initial={{ rotateX:-88, opacity:0, y:-8 }}
            animate={{ rotateX:0,  opacity:1, y:0 }}
            exit={  { rotateX: 88, opacity:0, y: 8 }}
            transition={{ duration:0.42, ease:[0.23,1,0.32,1] }}
            className="card relative flex items-center justify-center overflow-hidden"
            style={{ width:"clamp(60px,14vw,86px)", height:"clamp(68px,16vw,96px)", transformOrigin:"center" }}
          >
            <div className="absolute top-0 inset-x-0 h-1/2 pointer-events-none"
              style={{ background:"linear-gradient(to bottom,rgba(255,255,255,0.45),transparent)" }}/>
            <div className="absolute inset-x-0 top-1/2 h-px" style={{ background:"rgba(201,168,76,0.15)" }}/>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.8rem,6vw,2.8rem)", fontWeight:500, color:"var(--ink)", letterSpacing:"-0.02em", lineHeight:1 }}>
              {str}
            </span>
          </motion.div>
        </AnimatePresence>
        {changed && (
          <motion.div className="absolute inset-0 pointer-events-none"
            initial={{ boxShadow:"0 0 0 0 rgba(201,168,76,0.45)" }}
            animate={{ boxShadow:"0 0 0 10px rgba(201,168,76,0)" }}
            transition={{ duration:0.55 }}
          />
        )}
      </div>
      <p style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:"0.48rem", letterSpacing:"0.28em", textTransform:"uppercase", color:"rgba(160,120,48,0.65)" }}>
        {label}
      </p>
    </div>
  );
}

function Colon() {
  return (
    <motion.span
      style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.8rem,5vw,2.8rem)", color:"rgba(201,168,76,0.45)", alignSelf:"center", marginBottom:"22px" }}
      animate={{ opacity:[0.35,1,0.35] }}
      transition={{ duration:1.4, repeat:Infinity }}
    >:</motion.span>
  );
}

export default function Countdown() {
  const [t, setT] = useState(getLeft());
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.18 });
  useEffect(() => {
    const id = setInterval(() => setT(getLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="countdown" className="sec relative overflow-hidden" style={{ background:"var(--bg-warm)" }}>
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div style={{ width:600, height:260, borderRadius:"50%", background:"radial-gradient(ellipse,rgba(201,168,76,0.08) 0%,transparent 70%)", opacity:0.9 }}/>
      </div>

      <div ref={ref} className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ duration:0.8 }}
          style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.62)", fontSize:"0.55rem", letterSpacing:"0.44em", textTransform:"uppercase", marginBottom:"10px" }}>
          Hitung Mundur
        </motion.p>
        <motion.h2 initial={{ opacity:0, y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.18, duration:0.95 }}
          style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.8rem,5.5vw,2.8rem)", fontWeight:300, color:"var(--ink)", marginBottom:"6px" }}>
          13 Juni 2026
        </motion.h2>
        <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.32, duration:0.8 }}
          style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontStyle:"italic", marginBottom:"40px" }}>
          Walimatul Ursy · Irfan &amp; Syarifah Intan
        </motion.p>

        <motion.div
          initial={{ opacity:0, y:28, scale:0.96 }}
          animate={inView?{opacity:1,y:0,scale:1}:{}}
          transition={{ delay:0.42, duration:0.88, ease:[0.23,1,0.32,1] }}
          className="flex items-start justify-center gap-2 sm:gap-4 flex-wrap"
        >
          <FlipDigit value={t.days}  label="Hari"  />
          <Colon/>
          <FlipDigit value={t.hours} label="Jam"   />
          <Colon/>
          <FlipDigit value={t.mins}  label="Menit" />
          <Colon/>
          <FlipDigit value={t.secs}  label="Detik" />
        </motion.div>

        <Divider />
      </div>
    </section>
  );
}
