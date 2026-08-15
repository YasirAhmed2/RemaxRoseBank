/**
 * Precision Workshop style reminder: Maintain asymmetric editorial composition, graphite surfaces,
 * Rose Signal accents, Swiss-influenced micro-labels, and only purposeful cinematic motion.
 */
import ContactMapSection from "@/components/ContactMapSection";
import DeviceCore from "@/components/DeviceCore";
import ReviewsSection from "@/components/ReviewsSection";
import ShopGallery from "@/components/ShopGallery";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BatteryCharging,
  Check,
  ChevronRight,
  CircleGauge,
  Cpu,
  Menu,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const precisionEase: [number, number, number, number] = [0.23, 1, 0.32, 1];

const services = [
  {
    id: "01",
    title: "Screen repair",
    detail: "Cracked glass, unresponsive touch, and display restoration for leading device brands.",
    icon: Smartphone,
  },
  {
    id: "02",
    title: "Battery care",
    detail: "Power diagnostics and precise battery replacement for a device that keeps its rhythm.",
    icon: BatteryCharging,
  },
  {
    id: "03",
    title: "Water recovery",
    detail: "Fast assessment and recovery work for moisture-related device issues.",
    icon: ShieldCheck,
  },
  {
    id: "04",
    title: "Precision setup",
    detail: "Device transfers, system setup, protection and performance-ready accessories.",
    icon: Cpu,
  },
];

const accessories = [
  { number: "01", title: "Power", label: "Chargers & cables", image: "/manus-storage/remax-accessories_a793bfe0.jpg" },
  { number: "02", title: "Protection", label: "Cases & glass", image: "/manus-storage/remax-protection-bench_61382e7a.jpg" },
  { number: "03", title: "Sound", label: "Earbuds & audio", image: "/manus-storage/remax-audio-bench_0ae8a17c.jpg" },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.24 },
  transition: { duration: 0.62, ease: precisionEase },
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const { theme, toggleTheme: setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 22);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const currentlyDark = theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : theme === "dark";
    setTheme?.();
    toast(currentlyDark ? "Light workshop mode enabled" : "Dark workshop mode enabled");
  }

  function inquireRepair() {
    scrollToId("contact");
    toast("Choose a contact route to arrange your device assessment.");
  }

  return (
    <main className="site-shell overflow-x-clip bg-background text-foreground">
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-8">
          <button className="brand-lockup" onClick={() => scrollToId("top")} aria-label="Remax Rose Bank home">
            <img src="/manus-storage/remax-rose-core-logo_05203d61.png" alt="" className="brand-mark" />
            <span className="brand-wordmark">REMAX<br />ROSE BANK</span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {["Services", "Accessories", "Gallery", "Reviews", "Contact"].map((item) => (
              <button
                key={item}
                className="nav-link"
                onClick={() => scrollToId(item.toLowerCase())}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="icon-button" aria-label="Toggle colour theme">
              <Sun className="h-[17px] w-[17px] dark:hidden" />
              <Moon className="hidden h-[17px] w-[17px] dark:block" />
            </button>
            <Button onClick={inquireRepair} className="header-cta hidden sm:inline-flex">
              Repair my device <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="icon-button lg:hidden" aria-label="Toggle navigation" aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="mobile-nav lg:hidden">
            {["Services", "Accessories", "Gallery", "Reviews", "Contact"].map((item) => (
              <button key={item} onClick={() => { setMobileOpen(false); scrollToId(item.toLowerCase()); }}>
                {item}<ChevronRight className="h-4 w-4" />
              </button>
            ))}
          </div>
        )}
      </header>

      <section id="top" className="hero-section relative isolate min-h-[740px] overflow-hidden pt-24 md:min-h-[820px]">
        <div className="hero-photo absolute inset-0" />
        <div className="hero-scrim absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-80" />
        <div className="absolute right-[-8%] top-[8%] hidden h-[620px] w-[620px] lg:block">
          <DeviceCore />
        </div>
        <div className="hero-brand-stamp absolute right-6 top-28 z-20 hidden items-center gap-3 xl:flex">
          <img src="/manus-storage/remax-rose-core-logo_05203d61.png" alt="" />
          <span>Rose Core<br />Calibration</span>
        </div>
        <div className="hero-vignette absolute inset-x-0 bottom-0 h-64" />

        <div className="relative z-10 mx-auto flex min-h-[615px] max-w-[1440px] flex-col justify-between px-5 pb-10 pt-14 md:min-h-[700px] md:px-8 md:pt-20">
          <div className="max-w-[800px]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: precisionEase }}
              className="eyebrow eyebrow--light"
            >
              <span /> Rosebank Mall · Johannesburg
            </motion.div>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: reduceMotion ? 0 : 0.08, ease: precisionEase }}
              className="hero-title mt-7 max-w-[780px]"
            >
              Your device,<br />
              <em>back in rhythm.</em>
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.17, ease: precisionEase }}
              className="hero-copy mt-7 max-w-[500px]"
            >
              Expert repairs, carefully selected accessories, and a better everyday connection — all from Remax Rose Bank.
            </motion.p>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.25, ease: precisionEase }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Button onClick={inquireRepair} className="hero-button">
                Start a repair <ArrowDownRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => scrollToId("accessories")} className="hero-ghost">
                Browse accessories
              </Button>
            </motion.div>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-white/20 pt-5 md:flex-row md:items-end">
            <div className="max-w-sm text-sm leading-6 text-white/70">Screen replacement · charging repair · protection · accessories</div>
            <div className="flex items-end gap-5 text-white/80">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">scroll to discover</span>
              <span className="line-down" />
            </div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Repair specialties">
        <div className="ticker-track">
          {["SCREEN REPAIR", "BATTERY CARE", "DEVICE TRANSFER", "ACCESSORY FITTING", "WATER RECOVERY", "SCREEN REPAIR", "BATTERY CARE", "DEVICE TRANSFER", "ACCESSORY FITTING", "WATER RECOVERY"].map((item, index) => (
            <span key={`${item}-${index}`}><i />{item}</span>
          ))}
        </div>
      </section>

      <section id="services" className="section-light relative overflow-hidden py-24 md:py-32">
        <div className="section-number section-number--right">01</div>
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <div className="eyebrow"><span /> Device care, properly done</div>
            <h2 className="section-title mt-6">Expert work.<br /><em>Clear direction.</em></h2>
          </motion.div>
          <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: precisionEase }}
                  className="service-card group bg-background p-6 md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">{service.id}</span>
                    <Icon className="h-5 w-5 text-[#E83E48]" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-12 text-2xl font-semibold tracking-[-0.04em] md:text-3xl">{service.title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">{service.detail}</p>
                  <button className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-transform duration-200 group-hover:translate-x-1" onClick={inquireRepair}>
                    Ask about this repair <ArrowUpRight className="h-4 w-4 text-[#E83E48]" />
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="process" className="process-section relative overflow-hidden bg-[#18191b] py-24 text-white md:py-32">
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_20%,#e83e48_0,transparent_25%),linear-gradient(90deg,rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.055)_1px,transparent_1px)] [background-size:auto,56px_56px,56px_56px]" />
        <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 md:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-24">
          <motion.div {...fadeUp}>
            <div className="eyebrow eyebrow--light"><span /> How we work</div>
            <h2 className="section-title section-title--light mt-6">From issue<br />to <em>in sync.</em></h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/65">No guesswork and no overwhelm. We focus on the next clear step to help you get moving again.</p>
            <Button onClick={inquireRepair} className="mt-9 hero-button">Bring your device <ArrowDownRight className="ml-2 h-4 w-4" /></Button>
          </motion.div>
          <div className="grid gap-3">
            {[
              ["01", "Assess", "We examine the issue and explain the route forward."],
              ["02", "Repair", "Your device receives careful, focused technical work."],
              ["03", "Reconnect", "Leave equipped with protection, power and peace of mind."],
            ].map(([number, title, detail], index) => (
              <motion.div
                key={number}
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: precisionEase }}
                className="process-row"
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#f58289]">{number}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
                <Check className="h-5 w-5 text-[#f58289]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="accessories" className="section-light relative overflow-hidden py-24 md:py-32">
        <div className="section-number">02</div>
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <motion.div {...fadeUp} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="eyebrow"><span /> Everyday upgrades</div>
            <h2 className="section-title mt-6">Carry the <em>right</em><br />tools forward.</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-muted-foreground">Purposeful accessories chosen to protect, power and extend the device you already rely on.</p>
          </motion.div>
          <div className="accessory-rail mt-14">
            {accessories.map((item, index) => (
              <motion.article
                key={item.number}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: precisionEase }}
                className="accessory-card"
              >
                <div className="accessory-image-wrap">
                  <img src={item.image} alt="" className="accessory-image" />
                  <div className="accessory-image-overlay" />
                  <span className="accessory-number">{item.number}</span>
                </div>
                <div className="flex items-end justify-between pt-5">
                  <div><h3>{item.title}</h3><p>{item.label}</p></div>
                  <button className="round-arrow" onClick={() => toast("Visit Remax Rose Bank to explore the accessory range.")} aria-label={`Explore ${item.title}`}><ArrowUpRight className="h-4 w-4" /></button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="repair-feature grid overflow-hidden bg-[#f2efed] lg:grid-cols-2">
        <div className="repair-feature-image relative min-h-[390px] lg:min-h-[620px]">
          <img src="/manus-storage/remax-repair-detail_8628558a.jpg" alt="Precision mobile repair in progress" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-transparent" />
          <div className="absolute bottom-7 left-7 flex items-center gap-3 text-xs text-white"><span className="h-2 w-2 rounded-full bg-[#E83E48] shadow-[0_0_0_5px_rgba(232,62,72,.24)]" /> Detail matters.</div>
        </div>
        <motion.div {...fadeUp} className="flex flex-col justify-between px-5 py-14 md:px-12 lg:px-20 lg:py-20">
          <div>
            <div className="eyebrow"><span /> The Rose Bank standard</div>
            <h2 className="mt-8 max-w-xl text-[clamp(2.5rem,5vw,5.7rem)] font-semibold leading-[.93] tracking-[-0.07em] text-[#171719]">Bring the damage.<br /><em className="not-italic text-[#E83E48]">Leave with momentum.</em></h2>
          </div>
          <div className="mt-12 grid max-w-xl gap-6 sm:grid-cols-2">
            <div><CircleGauge className="h-5 w-5 text-[#E83E48]" /><h3 className="mt-4 text-base font-semibold text-[#171719]">Clear diagnosis</h3><p className="mt-2 text-sm leading-6 text-[#6b6563]">Straightforward assessment before the next step.</p></div>
            <div><Zap className="h-5 w-5 text-[#E83E48]" /><h3 className="mt-4 text-base font-semibold text-[#171719]">Useful upgrades</h3><p className="mt-2 text-sm leading-6 text-[#6b6563]">The everyday essentials for the phone in your hand.</p></div>
          </div>
        </motion.div>
      </section>

      <ShopGallery />

      <ReviewsSection />

      <ContactMapSection />

      <section id="visit" className="visit-section bg-background py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="visit-card relative overflow-hidden bg-[#e83e48] px-6 py-14 text-white md:px-12 md:py-20">
            <div className="visit-dots absolute inset-0" />
            <div className="relative grid gap-12 lg:grid-cols-[1.12fr_.88fr] lg:items-end">
              <motion.div {...fadeUp}>
                <div className="eyebrow eyebrow--light"><span /> Find us in person</div>
                <h2 className="mt-7 max-w-3xl text-[clamp(2.7rem,6vw,6.6rem)] font-semibold leading-[.9] tracking-[-0.075em]">Rosebank Mall,<br /><em className="not-italic">Johannesburg.</em></h2>
              </motion.div>
              <motion.div {...fadeUp} className="border-t border-white/35 pt-7 lg:pb-1">
                <p className="max-w-sm text-base leading-7 text-white/85">Visit Remax Rose Bank for your next repair, a device check-up, or an accessory that makes your routine easier.</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button onClick={() => toast("Directions are ready to add once the exact shop pin is confirmed.")} className="visit-button">Get directions <ArrowUpRight className="ml-2 h-4 w-4" /></Button>
                  <Button variant="outline" onClick={() => scrollToId("services")} className="visit-ghost">Explore repairs</Button>
                </div>
              </motion.div>
            </div>
          </div>
          <footer className="flex flex-col justify-between gap-5 border-t border-border py-8 text-xs text-muted-foreground md:flex-row md:items-center">
            <div className="flex items-center gap-2"><img src="/manus-storage/remax-rose-core-logo_05203d61.png" alt="" className="h-5 w-5" /> Remax Rose Bank</div>
            <div className="flex flex-wrap gap-x-5 gap-y-2"><span>Rosebank Mall · Johannesburg</span><span>Repairs · Accessories · Device care</span></div>
          </footer>
        </div>
      </section>
    </main>
  );
}
