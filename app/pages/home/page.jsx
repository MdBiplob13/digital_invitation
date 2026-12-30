
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Mail,
  CalendarDays,
  Users,
  BarChart3,
  ShieldCheck,
  Sparkles,
  Send,
  Gift,
  BriefcaseBusiness,
  PartyPopper,
  Flower2,
  Clock3,
  Star,
  Play,
} from "lucide-react";
import Navbar from "@/app/components/Navbar/Navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const categories = [
  {
    name: "Weddings",
    description: "Make your special day unforgettable.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=85",
    icon: Heart,
    count: "120+ Designs",
  },
  {
    name: "Birthdays",
    description: "Celebrate another beautiful year.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=85",
    icon: Gift,
    count: "85+ Designs",
  },
  {
    name: "Engagements",
    description: "Begin your forever with an invitation.",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&q=85",
    icon: Sparkles,
    count: "60+ Designs",
  },
  {
    name: "Corporate",
    description: "Professional invitations for every occasion.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=85",
    icon: BriefcaseBusiness,
    count: "45+ Designs",
  },
];

const features = [
  {
    icon: Flower2,
    title: "Beautiful Templates",
    description:
      "Discover thoughtfully designed invitations for weddings, birthdays, and every special celebration.",
  },
  {
    icon: Sparkles,
    title: "Easy Customization",
    description:
      "Personalize colors, names, event details, and messages to create something truly yours.",
  },
  {
    icon: CalendarDays,
    title: "Smart RSVP",
    description:
      "Collect guest responses and keep track of who's attending your special event.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "See invitation views, responses, and guest activity from one simple dashboard.",
  },
  {
    icon: Send,
    title: "Instant Sharing",
    description:
      "Share your invitations easily through WhatsApp, email, or a personal invitation link.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Control",
    description:
      "Manage your guest list and keep your event information under your control.",
  },
];

const templates = [
  {
    title: "The Royal Bloom",
    category: "Wedding",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=800&q=85",
  },
  {
    title: "Golden Memories",
    category: "Wedding",
    price: "Popular",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=85",
  },
  {
    title: "A Day to Celebrate",
    category: "Birthday",
    price: "New",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=85",
  },
  {
    title: "Forever Begins",
    category: "Engagement",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=85",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    role: "Bride",
    quote:
      "The invitations were absolutely beautiful. Everything felt so personal and elegant. Our guests loved them!",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
  },
  {
    name: "David K.",
    role: "Event Host",
    quote:
      "Creating invitations was incredibly easy. The RSVP tracking saved us so much time and effort.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
  },
  {
    name: "Emily R.",
    role: "Happy Customer",
    quote:
      "A wonderful experience from beginning to end. Beautiful designs and an effortless way to invite everyone.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&q=80",
  },
];

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-16">
      <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[3px] text-[#A4772E] sm:text-xs">
        <span className="h-px w-7 bg-[#D5B47A]" />
        {eyebrow}
        <span className="h-px w-7 bg-[#D5B47A]" />
      </span>

      <h2 className="font-serif text-3xl leading-tight text-[#24150F] sm:text-4xl md:text-5xl">
        {title}
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#75675A] sm:text-base">
        {description}
      </p>
    </Reveal>
  );
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTemplates =
    activeCategory === "All"
      ? templates
      : templates.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="overflow-hidden bg-[#FAF3E9] text-[#24150F]">
      <Navbar />

      {/* ================= HERO ================= */}

      <section
        id="home"
        className="relative min-h-[760px] pt-28 sm:pt-32 lg:min-h-[820px] lg:pt-40"
      >
        <div className="absolute right-0 top-20 -z-0 h-[450px] w-[450px] rounded-full bg-[#E9BD65]/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-8 lg:px-14 lg:pb-28">

          {/* Hero Content */}
          <div className="relative z-10 text-center lg:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D5B47A]/50 bg-white/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#896526] sm:text-xs">
                <Sparkles size={13} />
                Invite · Celebrate · Together
              </span>

              <h1 className="mt-7 font-serif text-[43px] leading-[1.08] tracking-[-1.5px] text-[#24150F] sm:text-6xl lg:text-[68px] xl:text-[76px]">
                Every Moment
                <br />
                Deserves a
                <br />
                <span className="relative italic text-[#A4772E]">
                  Beautiful
                </span>{" "}
                Invitation.
              </h1>

              <p className="mx-auto mt-7 max-w-[490px] text-sm leading-7 text-[#716356] sm:text-base sm:leading-8 lg:mx-0">
                Turn your special moments into unforgettable
                invitations. Create, personalize, and share
                beautiful digital invitations with the people
                who matter most.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <a
                  href="#templates"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#D5A84F] px-8 py-4 text-sm font-semibold text-[#382512] shadow-lg shadow-[#B78B36]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E9BD65]"
                >
                  Create Your Invitation
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5B47A]/70 bg-white/50 px-8 py-4 text-sm font-semibold text-[#49372A] transition-all hover:bg-white"
                >
                  <Play size={15} />
                  How It Works
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
                <div className="flex -space-x-3">
                  {testimonials.map((person) => (
                    <img
                      key={person.name}
                      src={person.image}
                      alt={person.name}
                      className="h-10 w-10 rounded-full border-[3px] border-[#FAF3E9] object-cover"
                    />
                  ))}
                </div>

                <div className="text-left">
                  <div className="flex gap-1 text-[#C4943D]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={12}
                        fill="currentColor"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-[#75675A]">
                    Loved by people celebrating life's moments
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Hero Visual */}
          <Reveal className="relative mx-auto w-full max-w-[600px]">
            <div className="relative h-[450px] sm:h-[560px] lg:h-[650px]">

              <div className="absolute right-0 top-5 h-[85%] w-[83%] overflow-hidden rounded-t-[220px] rounded-b-[40px] bg-[#E7D9BF]">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=90"
                  alt="Romantic wedding celebration"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24150F]/35 via-transparent to-transparent" />
              </div>

              <motion.div
                animate={{ y: [0, -12, 0], rotate: [-2, 0, -2] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 top-[17%] z-10 w-[58%] rounded-sm bg-[#FFFCF5] p-3 shadow-[0_20px_70px_rgba(40,25,10,0.18)] sm:p-5"
              >
                <div className="border border-[#D5B47A] p-4 text-center sm:p-7">
                  <span className="text-[9px] uppercase tracking-[3px] text-[#A4772E]">
                    Together with their families
                  </span>

                  <h3 className="mt-5 font-serif text-2xl italic text-[#473324] sm:text-4xl">
                    You're
                    <br />
                    Invited
                  </h3>

                  <div className="mx-auto my-5 h-px w-16 bg-[#D5B47A]" />

                  <p className="font-serif text-xs italic text-[#79664E] sm:text-sm">
                    To celebrate love
                  </p>

                  <Flower2
                    size={24}
                    className="mx-auto mt-5 text-[#A4772E]"
                    strokeWidth={1}
                  />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[5%] right-0 z-20 w-[48%] rounded-xl border border-[#E6D7BD] bg-[#FFFCF5] p-4 shadow-xl sm:p-5"
              >
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-[#E9BD65]/25 p-2 text-[#94702D]">
                    <CalendarDays size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#95816A]">
                      Your special day
                    </p>
                    <p className="font-serif text-sm text-[#382A1E]">
                      Save the Date
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#E8DECE] pt-3">
                  <span className="text-xs text-[#766958]">
                    Invitation ready
                  </span>
                  <Check size={17} className="text-[#687A50]" />
                </div>
              </motion.div>

              <div className="absolute left-[5%] top-[5%] -z-0 h-16 w-16 rounded-full border border-[#D5B47A]/50" />
              <Sparkles className="absolute right-[4%] top-[3%] text-[#B78B36]" size={27} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section id="features" className="relative bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <SectionHeading
            eyebrow="Everything in one place"
            title="Make Every Invitation Special"
            description="From beautiful designs to effortless guest management, everything you need to celebrate is right here."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Reveal key={feature.title}>
                  <motion.div
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.25 }}
                    className="group h-full rounded-2xl border border-[#EDE4D7] bg-[#FAF8F3] p-7 transition-shadow duration-300 hover:shadow-[0_15px_40px_rgba(55,37,15,0.07)] sm:p-9"
                  >
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9BD65]/20 text-[#97712E] transition-all duration-300 group-hover:bg-[#D5B47A] group-hover:text-white">
                      <Icon size={26} strokeWidth={1.5} />
                    </div>

                    <h3 className="font-serif text-xl text-[#302217] sm:text-2xl">
                      {feature.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#817366]">
                      {feature.description}
                    </p>

                    <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-[#A4772E] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                      Discover more <ArrowRight size={14} />
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}

      <section className="bg-[#F5EDE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <SectionHeading
            eyebrow="Celebrate every occasion"
            title="An Invitation for Every Moment"
            description="Whatever the occasion, find a design that captures its feeling and makes your guests feel special."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <Reveal key={category.name}>
                  <motion.a
                    href="#templates"
                    whileHover={{ y: -8 }}
                    className="group relative block overflow-hidden rounded-2xl bg-[#E5D7C0]"
                  >
                    <div className="relative h-[340px] overflow-hidden sm:h-[390px]">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1811]/90 via-[#1E1811]/15 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md">
                          <Icon size={20} />
                        </div>

                        <h3 className="font-serif text-2xl text-white sm:text-3xl">
                          {category.name}
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-white/75">
                          {category.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-4 text-xs text-white">
                          <span>{category.count}</span>
                          <ArrowUpRight
                            size={19}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section
        id="how-it-works"
        className="bg-[#FAF3E9] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <SectionHeading
            eyebrow="Simple as three steps"
            title="Your Invitation, Made Easy"
            description="Creating a beautiful invitation doesn't have to be complicated. Start with an idea and share something special."
          />

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative mx-auto max-w-[530px]">
                <div className="overflow-hidden rounded-[28px]">
                  <img
                    src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1100&q=85"
                    alt="Friends celebrating together"
                    className="h-[400px] w-full object-cover sm:h-[550px]"
                    loading="lazy"
                  />
                </div>

                <div className="absolute -bottom-6 -right-3 rounded-2xl border border-[#E8D8B9] bg-white p-5 shadow-xl sm:-right-8 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-[#E9BD65]/20 p-3 text-[#94702D]">
                      <Users size={22} />
                    </div>
                    <div>
                      <p className="font-serif text-2xl text-[#302217]">
                        All together
                      </p>
                      <p className="mt-1 text-xs text-[#897968]">
                        Every special person matters
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="space-y-9 pt-5 lg:pt-0">
              {[
                {
                  number: "01",
                  title: "Choose Your Design",
                  description:
                    "Explore our collection of elegant invitation templates and choose the one that matches your occasion.",
                },
                {
                  number: "02",
                  title: "Make It Yours",
                  description:
                    "Add your names, event date, venue, photos, and a personal message. Customize every little detail.",
                },
                {
                  number: "03",
                  title: "Share & Celebrate",
                  description:
                    "Send your invitation to friends and family. Manage RSVPs and stay connected with your guests.",
                },
              ].map((step) => (
                <Reveal key={step.number}>
                  <div className="flex gap-5 sm:gap-7">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D5B47A] font-serif text-lg text-[#A4772E]">
                      {step.number}
                    </div>

                    <div>
                      <h3 className="font-serif text-xl text-[#302217] sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-7 text-[#817366]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TEMPLATES ================= */}

      <section
        id="templates"
        className="bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <SectionHeading
            eyebrow="Our curated collection"
            title="Find the Perfect Invitation"
            description="Discover designs that reflect your personality and bring your celebration to life."
          />

          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {["All", "Wedding", "Birthday", "Engagement"].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-[#263E2B] text-white shadow-lg"
                      : "border border-[#E6DCCB] bg-[#FAF8F3] text-[#75675A] hover:border-[#D5B47A]"
                  }`}
                >
                  {category}
                </button>
              )
            )}
          </div>

          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredTemplates.map((template) => (
              <motion.div
                layout
                key={template.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#F1E8DA]">
                  <img
                    src={template.image}
                    alt={template.title}
                    className="h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[390px]"
                    loading="lazy"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#FAF3E9]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#82622E] backdrop-blur-sm">
                    {template.price}
                  </span>

                  <button
                    aria-label={`Preview ${template.title}`}
                    className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF3E9] text-[#49372A] opacity-0 shadow-lg transition-all duration-300 hover:bg-[#E9BD65] group-hover:opacity-100"
                  >
                    <ArrowUpRight size={19} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A4772E]">
                      {template.category}
                    </p>
                    <h3 className="mt-2 font-serif text-xl text-[#302217]">
                      {template.title}
                    </h3>
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-[#A4772E] transition-transform group-hover:translate-x-1"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full border border-[#D5B47A] px-8 py-4 text-sm font-semibold text-[#765727] transition-all hover:bg-[#263E2B] hover:text-white hover:border-[#263E2B]"
            >
              Explore All Templates
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="relative overflow-hidden bg-[#263E2B] py-20 text-[#FAF3E9] sm:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-14">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#E9BD65] sm:text-xs">
              More than an invitation
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Because Every
              <br />
              Moment Matters.
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-white/65 sm:text-base">
              Your celebrations deserve more than ordinary
              invitations. Bring beautiful designs, meaningful
              connections, and effortless event management
              together in one place.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Beautiful designs for every occasion",
                "Simple and effortless customization",
                "Manage guests and responses easily",
                "Share special moments instantly",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-white/85"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E9BD65] text-[#263E2B]">
                    <Check size={14} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="relative mx-auto max-w-[530px]">
              <div className="overflow-hidden rounded-[30px] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1100&q=85"
                  alt="Elegant wedding table setting"
                  className="h-[420px] w-full object-cover sm:h-[540px]"
                  loading="lazy"
                />
              </div>

              <div className="absolute -bottom-7 -left-3 max-w-[260px] rounded-2xl bg-[#FAF3E9] p-5 text-[#302217] shadow-2xl sm:-left-8 sm:p-7">
                <Sparkles className="mb-3 text-[#A4772E]" size={24} />
                <p className="font-serif text-2xl">
                  Made with love.
                </p>
                <p className="mt-2 text-xs leading-6 text-[#817366]">
                  Thoughtful details that make your moments memorable.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}

      <section className="bg-[#F5EDE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <SectionHeading
            eyebrow="Kind words from our community"
            title="Loved by Those Who Celebrate"
            description="Every celebration has a story. We're grateful to be a small part of so many beautiful memories."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((person) => (
              <Reveal key={person.name}>
                <div className="h-full rounded-2xl border border-[#E9DDCB] bg-[#FFFCF7] p-7 sm:p-9">
                  <div className="flex gap-1 text-[#C4943D]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        fill="currentColor"
                      />
                    ))}
                  </div>

                  <p className="mt-7 font-serif text-xl leading-8 text-[#46372A]">
                    "{person.quote}"
                  </p>

                  <div className="mt-9 flex items-center gap-4 border-t border-[#E9DDCB] pt-6">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-12 w-12 rounded-full object-cover"
                      loading="lazy"
                    />

                    <div>
                      <p className="text-sm font-semibold text-[#302217]">
                        {person.name}
                      </p>
                      <p className="mt-1 text-xs text-[#8C7A68]">
                        {person.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="bg-[#FAF3E9] px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[28px] bg-[#263E2B] px-6 py-20 text-center sm:px-12 sm:py-28">
            <div className="absolute inset-0 opacity-20">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=85"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute inset-0 bg-[#17291C]/80" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <Sparkles
                size={32}
                className="mx-auto mb-7 text-[#E9BD65]"
              />

              <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#E9BD65] sm:text-xs">
                Your special moment starts here
              </span>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                Make Your Next
                <br />
                Celebration Unforgettable.
              </h2>

              <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                Create something beautiful, invite the people
                you love, and make memories that last forever.
              </p>

              <a
                href="#templates"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#E9BD65] px-8 py-4 text-sm font-semibold text-[#302217] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2CD82]"
              >
                Start Your Invitation
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

    </main>
  );
}
