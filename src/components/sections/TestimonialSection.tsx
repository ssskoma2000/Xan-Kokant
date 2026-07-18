"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";

const testimonials = [
  {
    name: "Abu Sahiy",
    text: "Oshiga gap yo'q, super atmosfera. A 5-star experience all around.",
    rating: 5,
    flag: "🇺🇿",
    location: "Tashkent, Uzbekistan"
  },
  {
    name: "Muhammadsidiq",
    text: "We came from Andijan. The atmosphere is amazing, perfect decor and service. Kokand pilaf and somsa are top tier!",
    rating: 5,
    flag: "🇺🇿",
    location: "Andijan, Uzbekistan"
  },
  {
    name: "Chiara Alberti",
    text: "Great restaurant serving traditional Uzbek dishes. The food is really tasty! The price is adequate, I recommend.",
    rating: 5,
    flag: "🇮🇹",
    location: "Rome, Italy"
  },
  {
    name: "Alexei Volkov",
    text: "Authentic Kokand cuisine in a luxurious setting. The gold-decorated interior is stunning. Definitely a must-visit in Tashkent.",
    rating: 5,
    flag: "🇷🇺",
    location: "Moscow, Russia"
  },
  {
    name: "Sophie Laurent",
    text: "An extraordinary culinary journey. The fusion of traditional Uzbek flavors with modern presentation is remarkable.",
    rating: 5,
    flag: "🇫🇷",
    location: "Paris, France"
  },
  {
    name: "Ahmet Yilmaz",
    text: "The VIP room service was outstanding. Perfect for business dinners. The shashlik and plov were delicious.",
    rating: 5,
    flag: "🇹🇷",
    location: "Istanbul, Turkey"
  }
];

export function TestimonialSection() {
  const t = useTranslations('Testimonials');
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={sectionRef} className="w-full py-24 md:py-32 bg-gradient-to-b from-[#050505] via-[#080704] to-[#050505] relative overflow-hidden">
      {/* Background elements */}
      <motion.div className="absolute inset-0 opacity-[0.03]" style={{ y: backgroundY }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[url('/images/restoran-rasmlari/unnamed.jpg')] bg-cover bg-center rounded-full" />
      </motion.div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--gold-500)]/3 rounded-full blur-[180px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 md:mb-16">
          <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--gold-500)]/60 mb-4">
            {t('badge')}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-gradient-gold mb-4">
            {t('title')}
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)] to-transparent opacity-60" />
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="testimonial-card glass rounded-xl p-6 md:p-8 border border-white/5 hover:border-[var(--gold-500)]/20 transition-all duration-500 group hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--gold-500)]/5"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <motion.svg
                    key={j}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 + j * 0.05 }}
                    className="w-4 h-4 text-[var(--gold-500)]" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 font-light text-sm leading-relaxed mb-6 italic">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Guest Info */}
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--gold-500)]/20 to-[var(--gold-500)]/5 flex items-center justify-center text-lg border border-[var(--gold-500)]/10">
                  {review.flag}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif text-sm text-[var(--gold-400)]">{review.name}</h4>
                    <svg className="w-3.5 h-3.5 text-[#1DA1F2]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.051 1.5 11.448 1.5c-1.603 0-3.37.915-4.246 2.252-.417-.166-.868-.25-1.336-.25-2.107 0-3.818 1.788-3.818 3.998 0 .495.083.965.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.076 1.693 1.88 2.978 2.2-1.087.36-2.215.55-3.368.55-.607 0-1.2-.08-1.764-.23 1.067 1.444 2.958 2.5 5.124 2.5 6.15 0 9.514-5.097 9.514-9.5 0-.144-.003-.288-.01-.43.652-.476 1.1-1.17 1.33-1.956.46.158.954.242 1.468.242 2.11 0 3.818-1.79 3.818-4 0-.173-.012-.344-.033-.514 1.16-.688 1.942-1.99 1.942-3.486z" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider opacity-50 text-gray-500">{review.location}</span>
                    <span className="text-[8px] uppercase tracking-widest text-[var(--gold-500)]/60 border border-[var(--gold-500)]/20 px-1.5 py-0.5 rounded">
                      {t('verified')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
