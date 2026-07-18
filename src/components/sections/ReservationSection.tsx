"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

export function ReservationSection() {
  const t = useTranslations('Reservation');
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ 
    date: "", 
    time: "", 
    guests: "2", 
    name: "", 
    phone: "", 
    requests: "" 
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ date: "", time: "", guests: "2", name: "", phone: "", requests: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const today = new Date().toISOString().split("T")[0];

  const timeSlots = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  const guestOptions = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <section id="reservation" className="w-full py-24 md:py-32 bg-gradient-to-b from-[#050505] via-[#080704] to-[#050505] relative overflow-hidden">
      {/* Background ambiance */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-[var(--gold-500)]/3 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/images/restoran-rasmlari/unnamed.jpg')] bg-cover bg-center opacity-[0.03] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 md:mb-16">
          <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--gold-500)]/60 mb-4">
            {t('badge')}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-gradient-gold mb-4">
            {t('title')}
          </h2>
          <p className="text-gray-400/80 font-light tracking-[0.2em] uppercase text-[10px] md:text-xs">
            {t('subtitle')}
          </p>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)] to-transparent opacity-60 mt-8" />
        </div>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto glass-gold rounded-2xl p-8 md:p-16 text-center relative overflow-hidden"
            >
              {/* Animated ring */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="w-24 h-24 mx-auto rounded-full border-2 border-[var(--gold-500)] flex items-center justify-center mb-8 relative"
              >
                <motion.div
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute inset-0"
                >
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="var(--gold-500)" strokeWidth="1" strokeDasharray="301.59" strokeDashoffset="60" opacity={0.3} />
                  </svg>
                </motion.div>
                <motion.svg
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="w-10 h-10 text-[var(--gold-500)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </motion.svg>
              </motion.div>

              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="font-serif text-2xl md:text-3xl text-[var(--gold-400)] mb-4"
              >
                {t('successTitle')}
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-gray-400 font-light text-sm"
              >
                {t('successText')}
              </motion.p>
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                onClick={() => setStatus("idle")} 
                className="mt-10 text-xs uppercase tracking-[0.3em] text-[var(--gold-500)] hover:text-white transition-all duration-300"
              >
                {t('newReservation')}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto glass-gold rounded-2xl p-6 md:p-10 lg:p-14 relative overflow-hidden golden-border"
            >
              {/* Top gold line */}
              <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)] to-transparent opacity-50" />

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Date */}
                <div className="space-y-2">
                  <label className="block text-[10px] md:text-xs uppercase tracking-[0.2em] text-[var(--gold-500)]/80">
                    {t('date')}
                  </label>
                  <div className="relative">
                    <input 
                      required 
                      type="date" 
                      name="date" 
                      min={today}
                      value={formData.date} 
                      onChange={handleChange} 
                      className="w-full bg-black/30 border border-white/5 rounded-lg px-4 py-3.5 text-white/90 text-sm focus:outline-none focus:border-[var(--gold-500)]/40 transition-all duration-300 appearance-none [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <label className="block text-[10px] md:text-xs uppercase tracking-[0.2em] text-[var(--gold-500)]/80">
                    {t('time')}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                        className={`px-4 py-2.5 rounded-lg text-xs tracking-wider transition-all duration-300 ${
                          formData.time === slot
                            ? "bg-[var(--gold-500)] text-black font-semibold shadow-[0_0_10px_rgba(212,175,55,0.2)]"
                            : "bg-black/20 border border-white/5 text-white/60 hover:text-white hover:border-white/20"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guests */}
                <div className="space-y-2">
                  <label className="block text-[10px] md:text-xs uppercase tracking-[0.2em] text-[var(--gold-500)]/80">
                    {t('guests')}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {guestOptions.map(n => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, guests: String(n) }))}
                        className={`w-10 h-10 rounded-lg text-xs transition-all duration-300 ${
                          formData.guests === String(n)
                            ? "bg-[var(--gold-500)] text-black font-semibold"
                            : "bg-black/20 border border-white/5 text-white/60 hover:text-white hover:border-white/20"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                    <span className="text-[10px] text-white/30 self-center ml-1">{t('people')}</span>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-[10px] md:text-xs uppercase tracking-[0.2em] text-[var(--gold-500)]/80">
                    {t('name')}
                  </label>
                  <input 
                    required 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="Your full name"
                    className="w-full bg-black/30 border border-white/5 rounded-lg px-4 py-3.5 text-white/90 text-sm placeholder:text-gray-600 focus:outline-none focus:border-[var(--gold-500)]/40 transition-all duration-300"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="block text-[10px] md:text-xs uppercase tracking-[0.2em] text-[var(--gold-500)]/80">
                    {t('phone')}
                  </label>
                  <input 
                    required 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    placeholder="+998 XX XXX XX XX"
                    className="w-full bg-black/30 border border-white/5 rounded-lg px-4 py-3.5 text-white/90 text-sm placeholder:text-gray-600 focus:outline-none focus:border-[var(--gold-500)]/40 transition-all duration-300"
                  />
                </div>

                {/* Special Requests */}
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-[10px] md:text-xs uppercase tracking-[0.2em] text-[var(--gold-500)]/80">
                    {t('requests')}
                  </label>
                  <textarea 
                    rows={3} 
                    name="requests" 
                    value={formData.requests} 
                    onChange={handleChange} 
                    placeholder="Any dietary requirements or special occasions?"
                    className="w-full bg-black/30 border border-white/5 rounded-lg px-4 py-3.5 text-white/90 text-sm placeholder:text-gray-600 focus:outline-none focus:border-[var(--gold-500)]/40 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="md:col-span-2 pt-4 flex flex-col items-center">
                  {status === "error" && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm mb-4"
                    >
                      {t('error')}
                    </motion.p>
                  )}
                  <button 
                    type="submit" 
                    disabled={status === "loading" || !formData.date || !formData.time}
                    className="relative group overflow-hidden border border-[var(--gold-500)] px-12 py-4 tracking-[0.2em] uppercase text-xs md:text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed transition-all w-full md:w-auto rounded-lg"
                  >
                    <span className="relative z-10 text-[var(--gold-500)] group-hover:text-black transition-colors duration-500">
                      {status === "loading" ? t('processing') : t('button')}
                    </span>
                    <div className="absolute inset-0 bg-[var(--gold-500)] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  </button>
                  <p className="mt-4 text-[10px] text-gray-600 tracking-wider">
                    {t('disclaimer')}
                  </p>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
