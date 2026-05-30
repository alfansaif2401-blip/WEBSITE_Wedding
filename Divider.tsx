"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Divider() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  return (
    <div ref={ref} className="div-line">
      <motion.div className="h-px flex-1"
        style={{ background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.4))" }}
        initial={{ scaleX:0, originX:"right" }} animate={inView?{scaleX:1}:{}} transition={{ duration:0.9 }}
      />
      <motion.div
        initial={{ opacity:0, scale:0, rotate:-180 }}
        animate={inView?{opacity:1,scale:1,rotate:0}:{}}
        transition={{ delay:0.3, duration:0.65, ease:[0.34,1.56,0.64,1] }}
      >
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <path d="M13 2L14.1 9.5L21 8.5L15 13L20 21L13 17L6 21L11 13L5 8.5L11.9 9.5Z" fill="var(--gold)" opacity="0.68"/>
          <circle cx="13" cy="13" r="2.8" fill="var(--gold)" opacity="0.45"/>
        </svg>
      </motion.div>
      <motion.div className="h-px flex-1"
        style={{ background:"linear-gradient(90deg,rgba(201,168,76,0.4),transparent)" }}
        initial={{ scaleX:0, originX:"left" }} animate={inView?{scaleX:1}:{}} transition={{ duration:0.9 }}
      />
    </div>
  );
}
