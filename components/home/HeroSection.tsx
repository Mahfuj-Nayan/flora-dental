"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  ShieldCheck,
  Smile,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  const t = useTranslations("Home.Hero");

  const anatomy = [
    {
      icon: "🛡️",
      titleKey: "anatomy.enamel.title",
      descKey: "anatomy.enamel.desc",
    },
    {
      icon: "〰️",
      titleKey: "anatomy.dentin.title",
      descKey: "anatomy.dentin.desc",
    },
    {
      icon: "❄️",
      titleKey: "anatomy.pulp.title",
      descKey: "anatomy.pulp.desc",
    },
    {
      icon: "🦷",
      titleKey: "anatomy.root.title",
      descKey: "anatomy.root.desc",
    },
  ];

  const benefits = [
    {
      icon: ShieldCheck,
      titleKey: "benefits.safeAndSterile.title",
      descKey: "benefits.safeAndSterile.desc",
    },
    {
      icon: Smile,
      titleKey: "benefits.painFree.title",
      descKey: "benefits.painFree.desc",
    },
    {
      icon: Sparkles,
      titleKey: "benefits.lastingCare.title",
      descKey: "benefits.lastingCare.desc",
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-hero-start via-hero-mid to-hero-end">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-6 lg:pt-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-8">
          {/* =========================================================
              LEFT — CONTENT
          ========================================================= */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 space-y-6 sm:space-y-8 lg:col-span-2"
          >
            {/* Heading (Centered on mobile/tablet, left on desktop) */}
            <div className="flex flex-col items-center space-y-4 text-center sm:space-y-6 lg:items-start lg:text-left">
              <h1 className="text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
                {t("title1")}
                <span className="text-primary-brand">{t("title2")}</span>
                <br />
                {t("title3")}
              </h1>

              {/* Subtitle */}
              <p className="hidden max-w-xl text-lg leading-relaxed text-foreground-muted sm:block">
                {t("subtitle")}
              </p>
            </div>

            {/* =======================================================
                CTA BUTTONS (Centered on mobile/tablet, left on desktop)
            ======================================================= */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="flex w-full justify-center gap-2 pt-0 sm:gap-4 sm:pt-2 lg:justify-start"
            >
              <Button
                variant="btn-primary"
                size="pill"
                className="group h-10 flex-1 gap-1.5 px-3 text-xs duration-300 min-[400px]:px-4 sm:h-auto sm:flex-none sm:gap-2 sm:px-5 sm:text-sm"
              >
                <CalendarDays className="h-4 w-4 sm:h-5 sm:w-5" />

                <span>{t("buttons.bookAppointment")}</span>

                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
              </Button>

              <Button
                variant="outline-custom"
                size="pill"
                className="h-10 flex-1 px-3 text-xs duration-300 min-[400px]:px-4 sm:h-auto sm:flex-none sm:px-5 sm:text-sm"
              >
                {t("buttons.ourServices")}
              </Button>
            </motion.div>

            {/* =======================================================
                BENEFITS
            ======================================================= */}
            <div className="grid grid-cols-3 gap-2 pt-1 sm:pt-4 md:max-w-[75%] sm:max-w-[75%] md:mx-auto sm:mx-auto lg:mx-0 lg:max-w-none">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex min-w-0 flex-col items-center text-center"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-100 text-primary-brand dark:bg-cyan-900 sm:h-11 sm:w-11 lg:h-12 lg:w-12">
                    <benefit.icon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                  </div>

                  <h3 className="mt-1.5 text-[10px] font-semibold leading-tight text-foreground min-[400px]:text-xs sm:mt-2 sm:text-sm">
                    {t(benefit.titleKey)}
                  </h3>

                  <p className="mt-1 hidden text-xs text-foreground-muted lg:block md:block">
                    {t(benefit.descKey)}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* =========================================================
              RIGHT — TOOTH & ANIMATIONS
          ========================================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              order-2
              relative
              flex
              h-[340px]
              items-center
              justify-center
              sm:h-[400px]
              md:h-[440px]
              lg:col-span-3
              lg:-mt-24
              lg:h-[650px]
            "
          >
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
              className="
                absolute
                h-[250px]
                w-[250px]
                rounded-full
                bg-gradient-to-r
                from-cyan-400/30
                via-sky-300/30
                to-cyan-400/30
                blur-3xl
                sm:h-[320px]
                sm:w-[320px]
                md:h-[360px]
                md:w-[360px]
                lg:h-[520px]
                lg:w-[520px]
                lg:-translate-x-20
                dark:from-cyan-400/60
                dark:via-sky-300/60
                dark:to-cyan-400/60
              "
            />

            {/* ORIGINAL CSS BORDER ORBIT */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="
                absolute
                rounded-full
                border-2
                border-cyan-300/30
                h-[300px]
                w-[260px]
                sm:h-[380px]
                sm:w-[340px]
                md:h-[460px]
                md:w-[400px]
                lg:h-[600px]
                lg:w-[520px]
                lg:-translate-x-20
              "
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
              className="
                relative
                z-20
                translate-x-0
                md:-translate-x-2
                lg:-translate-x-20
              "
            >
              <img
                src="/tooth-hero.png"
                alt={t("imageAlt")}
                className="
                  w-44
                  object-contain
                  drop-shadow-[0_20px_40px_rgba(0,0,0,0.22)]
                  min-[400px]:w-52
                  sm:w-52
                  md:w-68
                  lg:w-[340px]
                  lg:drop-shadow-[0_30px_60px_rgba(0,0,0,0.25)]
                "
              />
            </motion.div>

            {/* Desktop Anatomy Panel */}
            <div className="absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-4 lg:flex">
              {anatomy.map((item, index) => (
                <motion.div
                  key={item.titleKey}
                  initial={{
                    opacity: 0,
                    x: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15,
                  }}
                  className="flex items-start gap-2 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-outline bg-transparent shadow-lg backdrop-blur-md">
                    <span className="text-3xl text-primary-brand">
                      {item.icon}
                    </span>
                  </div>

                  <div className="max-w-[220px]">
                    <h3 className="text-lg font-semibold text-foreground-subtle">
                      {t(item.titleKey)}
                    </h3>

                    <p className="mt-1 text-sm leading-7 text-foreground-muted">
                      {t(item.descKey)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mobile / Tablet Anatomy Panel */}
          <div className="order-3 grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-x-12 sm:gap-y-8 lg:hidden">
            {anatomy.map((item, index) => (
              <motion.div
                key={item.titleKey}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -20 : 20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                }}
                className="flex items-start gap-2 sm:gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-outline bg-transparent shadow-lg backdrop-blur-md sm:h-12 sm:w-12">
                  <span className="text-2xl text-primary-brand sm:text-3xl">
                    {item.icon}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-foreground-subtle sm:text-base">
                    {t(item.titleKey)}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-foreground-muted sm:text-sm sm:leading-6">
                    {t(item.descKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="z-30 mx-auto my-12 flex w-fit items-center gap-3 rounded-full border border-border-outline bg-surface-glass px-4 py-2.5 shadow-lg backdrop-blur-md sm:px-5 sm:py-3 lg:my-16"
        >
          <Clock className="h-5 w-5 text-primary-brand" />

          <div className="leading-tight">
            <p className="text-[11px] text-foreground-muted sm:text-xs">
              {t("workingHours.openToday")}
            </p>

            <p className="text-xs font-semibold text-foreground sm:text-sm">
              {t("workingHours.hours")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
