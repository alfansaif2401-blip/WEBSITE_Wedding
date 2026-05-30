"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Divider from "./Divider";

type Attend = "" | "hadir" | "tidak";

export default function RSVP() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [form, setForm] = useState({ name:"", message:"", pax:"1", attend:"" as Attend });
  const [done, setDone] = useState(false);
  const ok = Boolean(form.name.trim() && form.attend);

  const submit = () => {
    if (!ok) return;
    const s = form.attend === "hadir" ? "🟢 Hadir" : "🔴 Berhalangan";
    const txt = encodeURIComponent(
      `✨ *RSVP — Walimatul Ursy Irfan & Syarifah Intan* ✨\n\n` +
      `👤 Nama      : ${form.name}\n` +
      `📌 Kehadiran : ${s}\n` +
      `👥 Jumlah    : ${form.pax} orang\n` +
      `💬 Pesan     :\n${form.message || "-"}\n\n` +
      `_Matur Sembah Nuwun_ 🙏`
    );
    window.open(`https://wa.me/6285853664685?text=${txt}`, "_blank");
    setDone(true);
  };

  return (
    <section id="rsvp" className="sec relative overflow-hidden batik" style={{ background:"var(--bg)" }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.022]"
        style={{ backgroundImage:"repeating-linear-gradient(0deg,var(--gold) 0,var(--gold) 1px,transparent 1px,transparent 55px),repeating-linear-gradient(90deg,var(--gold) 0,var(--gold) 1px,transparent 1px,transparent 55px)" }}/>
      <div className="absolute top-0 inset-x-0 h-px" style={{ background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.3),transparent)" }}/>

      <div className="max-w-md mx-auto relative z-10">
        <div ref={ref} className="text-center mb-10">
          <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ duration:0.8 }}
            style={{ fontFamily:"'Cinzel Decorative',serif", color:"rgba(160,120,48,0.62)", fontSize:"0.55rem", letterSpacing:"0.44em", textTransform:"uppercase", marginBottom:"10px" }}>
            Konfirmasi Kehadiran
          </motion.p>
          <motion.h2 initial={{ opacity:0, y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.18, duration:0.95 }}
            style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.8rem,6vw,3rem)", fontWeight:300, color:"var(--ink)" }}>
            RSVP
          </motion.h2>
          <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.32 }}
            className="mt-3 italic"
            style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontSize:"0.92rem" }}>
            Mohon konfirmasi paling lambat 7 hari sebelum acara
          </motion.p>
        </div>

        <Divider />

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity:0, scale:0.9, y:22 }} animate={{ opacity:1, scale:1, y:0 }}
              exit={{ opacity:0 }} transition={{ duration:0.65, ease:[0.23,1,0.32,1] }}
              className="card p-10 text-center mt-8">
              <motion.div animate={{ rotate:[0,12,-12,0], scale:[1,1.1,1] }} transition={{ delay:0.2, duration:0.75 }} className="text-5xl mb-5">🙏</motion.div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.85rem", color:"var(--ink)", fontWeight:300 }}>Terima Kasih</h3>
              <p className="mt-3" style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-soft)", fontStyle:"italic", lineHeight:1.8 }}>
                Konfirmasi Anda telah kami terima.<br/>Kami sangat menantikan kehadiran panjenengan.
              </p>
              <div className="h-px mt-7" style={{ background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.25),transparent)" }}/>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0 }} transition={{ delay:0.25, duration:0.88 }}
              className="card p-7 mt-8">
              <div className="space-y-5">

                {/* Name */}
                <div>
                  <label style={{ fontFamily:"'EB Garamond',serif", color:"rgba(160,120,48,0.7)", fontSize:"0.68rem", letterSpacing:"0.22em", textTransform:"uppercase", display:"block", marginBottom:"7px" }}>
                    Nama Lengkap
                  </label>
                  <input type="text" value={form.name} onChange={e => setForm({...form,name:e.target.value})}
                    placeholder="Masukkan nama Anda..." className="inp"/>
                </div>

                {/* Attendance */}
                <div>
                  <label style={{ fontFamily:"'EB Garamond',serif", color:"rgba(160,120,48,0.7)", fontSize:"0.68rem", letterSpacing:"0.22em", textTransform:"uppercase", display:"block", marginBottom:"9px" }}>
                    Kehadiran
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[{ v:"hadir", l:"🟢 Hadir", s:"Saya akan hadir" },{ v:"tidak", l:"🔴 Berhalangan", s:"Mohon maaf" }].map(({ v,l,s }) => (
                      <button key={v} onClick={() => setForm({...form,attend:v as Attend})}
                        className="p-4 text-center transition-all duration-250"
                        style={{
                          border: form.attend===v ? "1px solid rgba(201,168,76,0.68)" : "1px solid rgba(201,168,76,0.16)",
                          background: form.attend===v ? "rgba(201,168,76,0.07)" : "rgba(253,250,246,0.55)",
                          boxShadow: form.attend===v ? "0 0 14px rgba(201,168,76,0.09)" : "none",
                        }}>
                        <div style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink)", fontSize:"0.93rem" }}>{l}</div>
                        <div style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-faint)", fontSize:"0.72rem", marginTop:2 }}>{s}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pax */}
                <AnimatePresence>
                  {form.attend === "hadir" && (
                    <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }}
                      exit={{ opacity:0, height:0 }} transition={{ duration:0.36 }}>
                      <label style={{ fontFamily:"'EB Garamond',serif", color:"rgba(160,120,48,0.7)", fontSize:"0.68rem", letterSpacing:"0.22em", textTransform:"uppercase", display:"block", marginBottom:"7px" }}>
                        Jumlah Tamu
                      </label>
                      <div className="flex gap-2">
                        {["1","2","3","4","5+"].map(n => (
                          <button key={n} onClick={() => setForm({...form,pax:n})} className="flex-1 py-3 transition-all duration-200"
                            style={{
                              border: form.pax===n ? "1px solid rgba(201,168,76,0.68)" : "1px solid rgba(201,168,76,0.16)",
                              background: form.pax===n ? "rgba(201,168,76,0.07)" : "transparent",
                              color: form.pax===n ? "var(--gold-deep)" : "var(--ink-faint)",
                              fontFamily:"'Cormorant Garamond',serif", fontSize:"1.08rem",
                            }}>{n}</button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Message */}
                <div>
                  <label style={{ fontFamily:"'EB Garamond',serif", color:"rgba(160,120,48,0.7)", fontSize:"0.68rem", letterSpacing:"0.22em", textTransform:"uppercase", display:"block", marginBottom:"7px" }}>
                    Ucapan &amp; Doa <span style={{ opacity:0.4 }}>(Opsional)</span>
                  </label>
                  <textarea value={form.message} onChange={e => setForm({...form,message:e.target.value})}
                    placeholder="Sampaikan doa dan ucapan Anda..." rows={3} className="inp" style={{ resize:"none" }}/>
                </div>

                {/* Submit */}
                <motion.button onClick={submit} disabled={!ok}
                  className="btn w-full disabled:opacity-30 disabled:cursor-not-allowed"
                  whileHover={ok?{scale:1.02}:{}} whileTap={ok?{scale:0.97}:{}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 010 1.18C0 .65.21.14.61-.06A2 2 0 013 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                  </svg>
                  Kirim via WhatsApp
                </motion.button>

                <p className="text-center" style={{ fontFamily:"'EB Garamond',serif", color:"var(--ink-faint)", fontSize:"0.72rem", fontStyle:"italic" }}>
                  Konfirmasi paling lambat 7 hari sebelum 13 Juni 2026
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
