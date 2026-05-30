"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Divider from "./Divider";

function ProfileCard({ initial, role, fullName, parent, delay }: {
  initial: string; role: string; fullName: string; parent: string; delay: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:48, rotateX:10 }}
      animate={inView?{opacity:1,y:0,rotateX:0}:{}}
      transition={{ delay, duration:0.88, ease:[0.23,1,0.32,1] }}
      style={{ perspective:1000 }}
    >
      <motion.div
        className="card p-7 flex flex-col items-center text-center relative overflow-hidden cursor-default"
        style={{ rotateX:tilt.y, rotateY:tilt.x, transformStyle:"preserve-3d" }}
        onMouseMove={e => {
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({ x:((e.clientX-r.left)/r.width-0.5)*16, y:((e.clientY-r.top)/r.height-0.5)*-16 });
        }}
        onMouseLeave={() => setTilt({x:0,y:0})}
        animate={{ rotateX:tilt.y, rotateY:tilt.x }}
        transition={{ duration:0.32, ease:"easeOut" }}
      >
        <div className="absolute inset-x-0 top-0 h-px" style={{ background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.5),transparent)" }}/>
        <div className="absolute inset-0 pointer-events-none" style={{ background:"radial-gradient(ellipse at 50% 0%,rgba(201,168,76,0.055) 0%,transparent 65%)" }}/>

        {/* Crown */}
        <div className="mb-4" style={{ transform:"translateZ(14px)" }}>
          <svg width="50" height="24" viewBox="0 0 50 24" fill="none">
            <path d="M0 22 L9 4 L17 13 L25 2 L33 13 L41 4 L50 22 Z" stroke="rgba(201,168,76,0.48)" strokeWidth="0.8" fill="none"/>
            <circle cx="25" cy="2" r="1.7" fill="rgba(201,168,76,0.65)"/>
            <circle cx="9" cy="4" r="1.2" fill="rgba(201,168,76,0.48)"/>
            <circle cx="41" cy="4" r="1.2" fill="rgba(201,168,76,0.48)"/>
          </svg>
        </div>

        {/* Avatar */}
        <div className="w-22 h-22 rounded-full mb-4 flex items-center justify-center"
          style={{ width:84, height:84, background:"linear-gradient(135deg,rgba(201,168,76,0.12),rgba(201,168,76,0.04))", border:"1.5px solid rgba(201,168,76,0.32)", boxShadow:"0 0 18px rgba(201,168,76,0.08)", transform:"translateZ(22px)" }}>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2rem", color:"var(--gold-deep)", fontStyle:"italic" }}>
            {initial}
          </span>
        </div>

        <p style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.58)", fontSize:"0.5rem", letterSpacing:"0.28em", textTransform:"uppercase", marginBottom:"3px", transform:"translateZ(12px)" }}>
          {role}
        </p>
        <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.4rem,4vw,1.9rem)", fontWeight:400, color:"var(--ink)", transform:"translateZ(20px)", lineHeight:1.15 }}>
          {fullName}
        </h3>
        <div className="h-px w-8 my-3" style={{ background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.4),transparent)", transform:"translateZ(8px)" }}/>
        <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"0.86rem", color:"var(--ink-soft)", lineHeight:1.65, transform:"translateZ(8px)" }}>
          {parent}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section id="about" className="sec batik relative overflow-hidden" style={{ background:"var(--bg)" }}>
      <div className="max-w-4xl mx-auto relative z-10">
        <div ref={ref} className="text-center mb-10">
          <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ duration:0.8 }}
            style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.62)", fontSize:"0.55rem", letterSpacing:"0.44em", textTransform:"uppercase", marginBottom:"10px" }}>
            Pengantin
          </motion.p>
          <motion.h2 initial={{ opacity:0, y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.18, duration:0.95 }}
            style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.8rem,6vw,3rem)", fontWeight:300, color:"var(--ink)" }}>
            Matur Sembah Nuwun
          </motion.h2>
          <motion.p initial={{ opacity:0, y:12 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.35, duration:0.9 }}
            className="mt-5 max-w-lg mx-auto"
            style={{ fontFamily:"'EB Garamond',serif", fontSize:"clamp(0.9rem,2.5vw,1.05rem)", fontStyle:"italic", color:"var(--ink-soft)", lineHeight:1.85 }}>
            &ldquo;Kanthi rahayuning Gusti Ingkang Maha Kuwaos, kula kekalih ngaturaken pangajeng-ajeng
            dhumateng para tamu ingkang kinurmatan, mugi kersa rawuh ing adicara pawiwahan suci kula.&rdquo;
          </motion.p>
        </div>

        <Divider />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <ProfileCard initial="I" role="Temanten Kakung" fullName="Irfan Efendi"
            parent="Putra saking Bapak H. Efendi & Ibu Hj. Siti Aisyah" delay={0.08}/>
          <ProfileCard initial="S" role="Temanten Putri" fullName="Syarifah Intan Maughfiroh"
            parent="Putri saking Bapak H. Maughfiroh & Ibu Hj. Syarifah" delay={0.22}/>
        </div>

        <motion.div initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, amount:0.35 }} transition={{ duration:0.95 }}
          className="card mt-12 p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{ background:"radial-gradient(ellipse at 50% 0%,rgba(201,168,76,0.045) 0%,transparent 65%)" }}/>
          <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"clamp(0.9rem,2.5vw,1.06rem)", color:"var(--ink-mid)", lineHeight:2.05, fontStyle:"italic" }}>
            &#8220;Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup
            dari jenismu sendiri supaya kamu mendapat ketenangan hati dan dijadikan-Nya kasih sayang
            di antara kamu.&#8221;
          </p>
          <p className="mt-4" style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.52)", fontSize:"0.5rem", letterSpacing:"0.2em" }}>
            — QS. Ar-Rum : 21 —
          </p>
        </motion.div>
      </div>
    </section>
  );
}
