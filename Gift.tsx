"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Divider from "./Divider";

function BankCard({ bank, account, holder, delay }: { bank: string; account: string; holder: string; delay: number }) {
  const [copied, setCopied] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.22 });
  const copy = async () => { await navigator.clipboard.writeText(account); setCopied(true); setTimeout(() => setCopied(false), 2500); };

  return (
    <motion.div ref={ref} initial={{ opacity:0, y:40 }} animate={inView?{opacity:1,y:0}:{}}
      transition={{ delay, duration:0.85, ease:[0.23,1,0.32,1] }} className="card relative overflow-hidden">
      <motion.div className="absolute top-0 inset-x-0 h-px"
        style={{ background:"linear-gradient(90deg,transparent,var(--gold),transparent)" }}
        animate={{ opacity:[0.4,1,0.4] }} transition={{ duration:2.5, repeat:Infinity }}/>
      <div className="p-7">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 flex items-center justify-center flex-shrink-0 rounded"
            style={{ background:"linear-gradient(135deg,var(--gold),var(--gold-deep))", color:"var(--ink)", fontFamily:"'Cinzel Decorative',serif", fontSize:"0.68rem", fontWeight:700 }}>
            {bank}
          </div>
          <div>
            <p style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-faint)", fontSize:"0.76rem" }}>Nomor Rekening</p>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", color:"var(--ink)", fontSize:"clamp(1.2rem,4vw,1.65rem)", fontWeight:400, lineHeight:1.15 }}>
              {account}
            </p>
          </div>
        </div>
        <div className="h-px mb-4" style={{ background:"linear-gradient(90deg,rgba(201,168,76,0.18),transparent)" }}/>
        <p style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontSize:"0.86rem", marginBottom:"16px" }}>
          a/n <span style={{ color:"var(--ink)" }}>{holder}</span>
        </p>
        <motion.button onClick={copy} className="btn w-full" whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}>
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span key="ok" initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-5 }} transition={{ duration:0.18 }} style={{ display:"flex", alignItems:"center", gap:8 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Berhasil Disalin!
              </motion.span>
            ) : (
              <motion.span key="cp" initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-5 }} transition={{ duration:0.18 }} style={{ display:"flex", alignItems:"center", gap:8 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                Salin Nomor Rekening
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Gift() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.18 });
  return (
    <section id="gift" className="sec relative overflow-hidden" style={{ background:"var(--bg-warm)" }}>
      <div className="max-w-md mx-auto relative z-10">
        <div ref={ref} className="text-center mb-10">
          <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ duration:0.8 }}
            style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.62)", fontSize:"0.55rem", letterSpacing:"0.44em", textTransform:"uppercase", marginBottom:"10px" }}>
            Hadiah Pernikahan
          </motion.p>
          <motion.h2 initial={{ opacity:0, y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.18, duration:0.95 }}
            style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.8rem,6vw,3rem)", fontWeight:300, color:"var(--ink)" }}>
            Amplop Digital
          </motion.h2>
          <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.32 }}
            className="mt-4 italic max-w-xs mx-auto"
            style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontSize:"0.92rem", lineHeight:1.78 }}>
            Doa restu panjenengan adalah hadiah terindah bagi kami.
          </motion.p>
        </div>

        <Divider />

        <div className="mt-8">
          <BankCard bank="BCA" account="+62 858-5366-4685" holder="Irfan Efendi" delay={0.1}/>
        </div>

        <motion.p initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
          className="mt-7 text-center italic"
          style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-faint)", fontSize:"0.8rem" }}>
          Amplop fisik juga dapat diserahkan langsung saat resepsi.
        </motion.p>

        <motion.div className="flex justify-center mt-8" style={{ opacity:0.14 }}
          animate={{ y:[0,-8,0] }} transition={{ duration:4.5, repeat:Infinity, ease:"easeInOut" }}>
          <svg width="68" height="48" viewBox="0 0 68 48" fill="none">
            <rect x="2" y="4" width="64" height="40" rx="3" stroke="var(--gold)" strokeWidth="1"/>
            <path d="M2 8 L34 28 L66 8" stroke="var(--gold)" strokeWidth="0.9"/>
            <path d="M2 44 L24 26M66 44 L44 26" stroke="var(--gold)" strokeWidth="0.6"/>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
