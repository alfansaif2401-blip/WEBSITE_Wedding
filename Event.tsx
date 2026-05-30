"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Divider from "./Divider";

const MAPS = "https://maps.app.goo.gl/D1D93KgfVkSZyEeF6";

function DetailRow({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-start gap-4 p-4" style={{ background:"rgba(201,168,76,0.04)", border:"1px solid rgba(201,168,76,0.1)" }}>
      <div className="w-8 flex-shrink-0 flex justify-center mt-0.5">{icon}</div>
      <div>
        <p style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.52)", fontSize:"0.48rem", letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"2px" }}>{label}</p>
        <p style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink)", fontSize:"1.03rem" }}>{value}</p>
        {sub && <p style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontSize:"0.82rem" }}>{sub}</p>}
      </div>
    </div>
  );
}

export default function Event() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.18 });
  return (
    <section id="event" className="sec batik relative overflow-hidden" style={{ background:"var(--bg)" }}>
      <div className="max-w-xl mx-auto relative z-10">
        <div ref={ref} className="text-center mb-10">
          <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ duration:0.8 }}
            style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.62)", fontSize:"0.55rem", letterSpacing:"0.44em", textTransform:"uppercase", marginBottom:"10px" }}>
            Tatacara Pawiwahan
          </motion.p>
          <motion.h2 initial={{ opacity:0, y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.18, duration:0.95 }}
            style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.8rem,6vw,3rem)", fontWeight:300, color:"var(--ink)" }}>
            Walimatul Ursy
          </motion.h2>
          <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.32 }}
            className="mt-3 italic"
            style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontSize:"0.94rem" }}>
            Mugi kersa rawuh ing adicara ing ngandhap punika
          </motion.p>
        </div>

        <Divider />

        <motion.div initial={{ opacity:0, y:40, scale:0.97 }}
          whileInView={{ opacity:1, y:0, scale:1 }}
          viewport={{ once:true, amount:0.18 }}
          transition={{ duration:0.88, ease:[0.23,1,0.32,1] }}
          className="card relative overflow-hidden">
          <div className="h-px w-full" style={{ background:"linear-gradient(90deg,transparent,var(--gold),transparent)" }}/>

          <div className="p-7 sm:p-8">
            {/* Title row */}
            <div className="flex items-start gap-4 mb-7">
              <div className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                style={{ background:"rgba(201,168,76,0.07)", border:"1px solid rgba(201,168,76,0.18)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(160,120,48,0.78)" strokeWidth="1.3">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                </svg>
              </div>
              <div>
                <p style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.58)", fontSize:"0.5rem", letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:"3px" }}>Pahargyan Agung</p>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.85rem", fontWeight:400, color:"var(--ink)", lineHeight:1 }}>Resepsi Pernikahan</h3>
              </div>
            </div>

            {/* Detail rows */}
            <div className="space-y-3 mb-7">
              <DetailRow
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(160,120,48,0.68)" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
                label="Hari & Tanggal" value="Sabtu, 13 Juni 2026"
              />
              <DetailRow
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(160,120,48,0.68)" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                label="Waktu" value="11.00 – 14.00 WIB"
              />
              <DetailRow
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(160,120,48,0.68)" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
                label="Lokasi" value="Pendopo Agung Banyuwangi"
                sub="Jl. Diponegoro, Banyuwangi"
              />
            </div>

            {/* Maps button — exact link */}
            <motion.a href={MAPS} target="_blank" rel="noopener noreferrer"
              className="btn w-full" whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              Lihat di Google Maps
            </motion.a>
          </div>
          <div className="h-px w-full" style={{ background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.22),transparent)" }}/>
        </motion.div>

        {/* Dress code */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.8 }}
          className="card mt-6 p-5 text-center">
          <p style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.58)", fontSize:"0.5rem", letterSpacing:"0.28em", textTransform:"uppercase", marginBottom:"12px" }}>
            Busana yang Diharapkan
          </p>
          <div className="flex justify-center flex-wrap gap-5">
            {["Jawi Jangkep","Kebaya Nasional","Batik Resmi"].map(s => (
              <div key={s} className="flex items-center gap-2">
                <span style={{ color:"var(--gold)", fontSize:"0.7rem" }}>✦</span>
                <span style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-mid)", fontSize:"0.94rem" }}>{s}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
