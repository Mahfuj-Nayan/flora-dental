// components/home/HeroSection.tsx

"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  ShieldCheck,
  Smile,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  const anatomy = [
    {
      icon: "🛡️",
      title: "Enamel",
      desc: "Protects your tooth from daily wear.",
    },
    {
      icon: "〰️",
      title: "Dentin",
      desc: "Supports enamel and absorbs pressure.",
    },
    {
      icon: "❄️",
      title: "Pulp",
      desc: "Contains nerves and blood vessels that keep it alive.",
    },
    {
      icon: "🦷",
      title: "Root",
      desc: "Anchors the tooth firmly to the bone.",
    },
  ];

  const benefits = [
    {
      icon: ShieldCheck,
      title: "Safe & Sterile",
      desc: "Your safety is our priority",
    },
    { icon: Smile, title: "Pain Free", desc: "Comfortable treatments" },
    { icon: Sparkles, title: "Lasting Care", desc: "Long-term oral health" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-hero-start via-hero-mid to-hero-end overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* LEFT SECTION - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Badge */}

            {/* Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                Healthy <span className="text-primary-brand">Smiles,</span>
                <br />
                Stronger You.
              </h1>
              <p className="text-lg text-foreground-muted leading-relaxed max-w-xl">
                State-of-the-art technology, gentle treatments, and a team that
                truly cares for your smile.
              </p>
            </div>
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <Button
                variant="btn-primary"
                size="pill"
                className="group gap-2 duration-300"
              >
                <CalendarDays className="h-5 w-5" />
                Book Appointment
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>

              <Button
                variant="outline-custom"
                size="pill"
                className="duration-300"
              >
                Our Services
              </Button>
            </motion.div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex flex-col items-center text-center space-y-2"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100 dark:bg-cyan-900 text-primary-brand">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-foreground-muted">
                    {benefit.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT - Tooth with Sparkles */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 relative flex items-center justify-center h-[650px] -mt-16 lg:-mt-24"
          >
            <div className=""></div>
            {/* Glow */}
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.3, 0.45, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute w-[520px] h-[520px] rounded-full bg-gradient-to-r from-cyan-400/30 via-sky-300/30 to-cyan-400/30 dark:from-cyan-400/60 dark:via-sky-300/60 dark:to-cyan-400/60 blur-3xl -translate-x-16 lg:-translate-x-20"
            />

            {/* Orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-cyan-300/30 -translate-x-16 lg:-translate-x-20"
            />

            {/* Tooth */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-20 -translate-x-16 lg:-translate-x-20"
            >
              <img
                src="/tooth-hero.png"
                alt="Tooth"
                className="w-72 lg:w-[340px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.25)]"
              />
            </motion.div>

            {/* Right Anatomy Panel */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-30">
              {anatomy.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.15,
                  }}
                  className="flex items-start gap-2 hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border-outline bg-transparent shadow-lg backdrop-blur-md">
                    <span className="text-3xl text-primary-brand">
                      {item.icon}
                    </span>
                  </div>

                  <div className="max-w-[220px]">
                    <h3 className="text-lg font-semibold text-foreground-subtle">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-7 text-foreground-muted">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-border-outline bg-surface-glass px-5 py-3 shadow-lg backdrop-blur-md"
        >
          <Clock className="h-5 w-5 text-primary-brand" />

          <div className="leading-tight">
            <p className="text-xs text-foreground-muted">Open Today</p>
            <p className="text-sm font-semibold text-foreground">
              9:00 AM – 8:00 PM
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
