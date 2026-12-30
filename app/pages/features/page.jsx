
"use client";

import Navbar from "@/app/components/Navbar/Navbar";
import { motion } from "motion/react";
import {
  Sparkles,
  Palette,
  CalendarDays,
  Users,
  BarChart3,
  Send,
  ShieldCheck,
  Smartphone,
  Heart,
  Check,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Clock,
  MessageCircle,
  Globe,
  Eye,
  MousePointer2,
  Flower2,
  LayoutTemplate,
  Bell,
  Share2,
  Gift,
} from "lucide-react";
import Footer from "@/app/components/Footer/Footer";

const mainFeatures = [
  {
    number: "01",
    icon: LayoutTemplate,
    title: "Beautiful Invitation Templates",
    description:
      "Discover a thoughtfully curated collection of digital invitations for weddings, birthdays, engagements, and every special occasion.",
    color: "bg-[#E9BD65]/20",
    iconColor: "text-[#98712F]",
  },
  {
    number: "02",
    icon: Palette,
    title: "Personalized Designs",
    description:
      "Make every invitation uniquely yours. Customize names, event details, colors, photographs, and personal messages.",
    color: "bg-[#DCE5D8]",
    iconColor: "text-[#456347]",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Smart RSVP Management",
    description:
      "Collect guest responses, monitor attendance, and organize your event without the stress of manual follow-ups.",
    color: "bg-[#F1E1D7]",
    iconColor: "text-[#A66D4D]",
  },
  {
    number: "04",
    icon: Users,
    title: "Guest List Management",
    description:
      "Keep your guest information organized, manage invitations, and stay on top of who's joining your celebration.",
    color: "bg-[#E7E0F0]",
    iconColor: "text-[#78638D]",
  },
  {
    number: "05",
    icon: Send,
    title: "Instant Invitation Sharing",
    description:
      "Share your personalized invitations through WhatsApp, email, or a direct link. Reach your guests wherever they are.",
    color: "bg-[#DDEBE6]",
    iconColor: "text-[#467665]",
  },
  {
    number: "06",
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Understand how your invitations perform with useful insights into views, responses, and guest engagement.",
    color: "bg-[#F2E8D3]",
    iconColor: "text-[#A47C39]",
  },
];

const extraFeatures = [
  {
    icon: Globe,
    title: "Accessible Anywhere",
    description:
      "Your invitations are digital, so your guests can open them from anywhere using their phones or computers.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Security",
    description:
      "Keep control over your event information and guest access with privacy-conscious invitation management.",
  },
  {
    icon: Bell,
    title: "Guest Notifications",
    description:
      "Keep guests informed about important event details and updates.",
  },
  {
    icon: MessageCircle,
    title: "Personal Messages",
    description:
      "Give your invitations a personal touch with meaningful messages and guest communication.",
  },
];

const steps = [
  {
    number: "01",
    icon: LayoutTemplate,
    title: "Choose a Template",
    description:
      "Explore our collection and find a design that matches your celebration.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Personalize Everything",
    description:
      "Add your event details, names, photographs, and personal touches.",
  },
  {
    number: "03",
    icon: Share2,
    title: "Share & Celebrate",
    description:
      "Send your invitation and manage guest responses in one place.",
  },
];

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#A4772E] sm:text-xs">
      <span className="h-px w-7 bg-[#D5B47A]" />
      {children}
      <span className="h-px w-7 bg-[#D5B47A]" />
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <main className="overflow-hidden bg-[#FAF3E9] text-[#24150F]">
      <Navbar />

      {/* ================= HERO ================= */}

      <section className="relative px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:px-14 lg:pb-28">
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#E9BD65]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16">

          <Reveal className="text-center lg:text-left">
            <Eyebrow>Everything you need</Eyebrow>

            <h1 className="font-serif text-[43px] leading-[1.12] tracking-tight sm:text-6xl lg:text-[72px]">
              Thoughtful Features.
              <br />
              <span className="italic text-[#A4772E]">
                Beautiful
              </span>
              <br />
              Celebrations.
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#75675A] sm:text-base lg:mx-0">
              From stunning invitation designs to effortless
              guest management, discover everything you need
              to make your special moments unforgettable.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#all-features"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D5A84F] px-8 py-4 text-sm font-semibold text-[#382512] shadow-lg shadow-[#B78B36]/20 transition-all hover:-translate-y-1 hover:bg-[#E9BD65]"
              >
                Explore Features
                <ArrowRight size={17} />
              </a>

              <a
                href="/templates"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5B47A]/70 px-8 py-4 text-sm font-semibold text-[#49372A] transition-all hover:bg-white"
              >
                Explore Templates
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-[#75675A] lg:justify-start">
              <span className="flex items-center gap-2">
                <Check size={15} className="text-[#687A50]" />
                Easy to use
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-[#687A50]" />
                Beautiful designs
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-[#687A50]" />
                Simple sharing
              </span>
            </div>
          </Reveal>

          {/* Hero visual */}
          <Reveal>
            <div className="relative mx-auto max-w-[550px]">
              <div className="relative overflow-hidden rounded-t-[240px] rounded-b-[35px] border-[8px] border-white/60 bg-[#E7D9BF] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1100&q=90"
                  alt="Elegant wedding celebration"
                  className="h-[440px] w-full object-cover sm:h-[590px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24150F]/35 to-transparent" />
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-3 top-[18%] w-[52%] border border-[#D5B47A] bg-[#FFFCF5] p-3 shadow-2xl sm:-left-12 sm:p-5"
              >
                <div className="border border-[#D5B47A]/70 p-4 text-center sm:p-6">
                  <Flower2
                    className="mx-auto text-[#A4772E]"
                    size={25}
                  />
                  <p className="mt-4 text-[9px] uppercase tracking-[3px] text-[#A4772E]">
                    Together with their families
                  </p>
                  <h2 className="mt-4 font-serif text-3xl italic text-[#382512] sm:text-4xl">
                    You're
                    <br />
                    Invited
                  </h2>
                  <div className="mx-auto my-4 h-px w-12 bg-[#D5B47A]" />
                  <p className="font-serif text-xs italic text-[#8C755B]">
                    A celebration of love
                  </p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-xl border border-[#E6D7BD] bg-white p-4 shadow-xl sm:-right-8 sm:p-5"
              >
                <div className="rounded-full bg-[#E3EBD9] p-3 text-[#456347]">
                  <Check size={21} />
                </div>
                <div>
                  <p className="font-serif text-base text-[#382512]">
                    Made with love
                  </p>
                  <p className="mt-1 text-[10px] text-[#897968]">
                    Every detail matters
                  </p>
                </div>
              </motion.div>

              <Sparkles className="absolute -right-3 top-10 text-[#B78B36]" size={27} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FEATURE INTRO ================= */}

      <section className="bg-[#263E2B] px-5 py-16 text-center text-[#FAF3E9] sm:px-8 sm:py-20">
        <Reveal className="mx-auto max-w-3xl">
          <Sparkles className="mx-auto mb-6 text-[#E9BD65]" size={30} />

          <h2 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
            More Than Just an Invitation
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
            It's about making connections, bringing people
            together, and creating beautiful experiences
            before your celebration even begins.
          </p>
        </Reveal>
      </section>

      {/* ================= MAIN FEATURES ================= */}

      <section
        id="all-features"
        className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow>Designed around you</Eyebrow>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Everything to Make
              <br />
              Your Moments Special
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#817366] sm:text-base">
              Every detail has a purpose. Explore the tools
              that make creating and sharing invitations
              effortless.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mainFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <Reveal key={feature.number}>
                  <motion.article
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="group flex h-full flex-col rounded-2xl border border-[#EDE4D7] bg-[#FAF8F3] p-7 transition-shadow duration-300 hover:shadow-xl sm:p-9"
                  >
                    <div className="mb-8 flex items-center justify-between">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} ${feature.iconColor} transition-transform duration-300 group-hover:rotate-[-6deg]`}>
                        <Icon size={26} strokeWidth={1.6} />
                      </div>

                      <span className="font-serif text-2xl text-[#D8C7AD]">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl leading-snug text-[#302217] sm:text-2xl">
                      {feature.title}
                    </h3>

                    <p className="mt-4 flex-1 text-sm leading-7 text-[#817366]">
                      {feature.description}
                    </p>

                    <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-[#A4772E] transition-all group-hover:translate-x-1">
                      Discover more
                      <ArrowRight size={15} />
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CUSTOMIZATION ================= */}

      <section className="bg-[#F5EDE0] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <div className="relative mx-auto max-w-[540px]">
              <div className="overflow-hidden rounded-[25px] bg-[#E5D7C0]">
                <img
                  src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=1100&q=85"
                  alt="Elegant invitation styling"
                  className="h-[440px] w-full object-cover sm:h-[580px]"
                  loading="lazy"
                />
              </div>

              <div className="absolute -bottom-7 -right-2 max-w-[260px] rounded-2xl border border-[#E7D9C2] bg-[#FFFCF5] p-5 shadow-xl sm:-right-7 sm:p-7">
                <Palette className="mb-4 text-[#A4772E]" size={24} />
                <h3 className="font-serif text-xl text-[#302217]">
                  Your Style, Your Story.
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#817366]">
                  Make every invitation feel personal and meaningful.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <Eyebrow>Personalize your experience</Eyebrow>

            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              A Design That
              <br />
              Feels Like
              <br />
              <span className="italic text-[#A4772E]">
                You.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#75675A] sm:text-base">
              Your invitation is the first glimpse of your
              celebration. Give it a personal touch with
              beautiful designs and thoughtful details.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Choose from beautiful invitation styles",
                "Personalize names and event information",
                "Add meaningful messages and photographs",
                "Create an invitation that reflects your occasion",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#57483B]"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE5D8] text-[#456347]">
                    <Check size={14} />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <a
              href="/templates"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#263E2B] px-8 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#34513A]"
            >
              Explore Designs
              <ArrowRight size={17} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================= RSVP ================= */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow>Less stress, more celebration</Eyebrow>

            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Keep Every Guest
              <br />
              <span className="italic text-[#A4772E]">
                In The Loop.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#817366] sm:text-base">
              Forget the hassle of tracking replies manually.
              Keep your guest information organized and
              understand who's attending your special event.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {[
                {
                  icon: Users,
                  title: "Guest Management",
                  text: "Organize your guest information.",
                },
                {
                  icon: CalendarDays,
                  title: "RSVP Tracking",
                  text: "Keep track of guest responses.",
                },
                {
                  icon: BarChart3,
                  title: "Useful Insights",
                  text: "Understand invitation activity.",
                },
                {
                  icon: Clock,
                  title: "Save Time",
                  text: "Manage your event more easily.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9BD65]/20 text-[#98712F]">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#302217]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-[#817366]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Dashboard-inspired visual */}
          <Reveal>
            <div className="rounded-[25px] border border-[#E9DDCB] bg-[#FAF8F3] p-4 shadow-[0_20px_60px_rgba(50,35,15,0.08)] sm:p-7">
              <div className="flex items-center justify-between border-b border-[#E9DDCB] pb-5">
                <div>
                  <p className="font-serif text-xl text-[#302217]">
                    Event Overview
                  </p>
                  <p className="mt-1 text-xs text-[#817366]">
                    Your celebration at a glance
                  </p>
                </div>
                <div className="rounded-full bg-[#DCE5D8] px-3 py-1.5 text-[10px] font-semibold text-[#456347]">
                  Example preview
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  {
                    icon: Users,
                    title: "Guest list",
                    value: "Organized",
                  },
                  {
                    icon: Mail,
                    title: "Invitations",
                    value: "Shared",
                  },
                  {
                    icon: Eye,
                    title: "Activity",
                    value: "Track views",
                  },
                  {
                    icon: Check,
                    title: "Responses",
                    value: "Manage RSVPs",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#E9DDCB] bg-white p-4 sm:p-5"
                    >
                      <Icon size={20} className="text-[#A4772E]" />
                      <p className="mt-4 text-xs text-[#817366]">
                        {item.title}
                      </p>
                      <p className="mt-1 font-serif text-base text-[#302217]">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-[#E9DDCB] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-base text-[#302217]">
                    Stay organized
                  </p>
                  <BarChart3 size={19} className="text-[#A4772E]" />
                </div>

                <div className="mt-5 space-y-4">
                  {["Guest information", "Invitation activity", "Event responses"].map(
                    (item, index) => (
                      <div key={item}>
                        <div className="mb-2 flex justify-between text-xs text-[#75675A]">
                          <span>{item}</span>
                          <span>{["Manage", "Monitor", "Review"][index]}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#F0E9DD]">
                          <div
                            className="h-full rounded-full bg-[#A3B28E]"
                            style={{ width: ["90%", "70%", "80%"][index] }}
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= EXTRA FEATURES ================= */}

      <section className="bg-[#F5EDE0] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow>Every little detail</Eyebrow>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
              Little Things.
              <br />
              Big Difference.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#817366]">
              More thoughtful ways to make your invitation
              experience easier and more meaningful.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {extraFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <Reveal key={feature.title}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="h-full rounded-2xl border border-[#E8DCC9] bg-[#FFFCF7] p-7 transition-shadow hover:shadow-lg"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9BD65]/20 text-[#98712F]">
                      <Icon size={23} />
                    </div>

                    <h3 className="font-serif text-xl text-[#302217]">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#817366]">
                      {feature.description}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="bg-[#FAF3E9] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <Eyebrow>Simple from start to finish</Eyebrow>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
              Three Steps to Something Beautiful
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#817366]">
              A simple journey from choosing your design
              to sharing your special moment.
            </p>
          </Reveal>

          <div className="relative grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number}>
                  <div className="relative text-center">
                    <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#D5B47A] bg-white text-[#A4772E] shadow-sm">
                      <Icon size={34} strokeWidth={1.3} />
                      <span className="absolute -right-2 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#263E2B] font-serif text-xs text-white">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-[#302217]">
                      {step.title}
                    </h3>

                    <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#817366]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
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
              <Heart className="mx-auto mb-7 text-[#E9BD65]" size={30} />

              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#E9BD65] sm:text-xs">
                Your beautiful journey begins here
              </p>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                Make Every Invitation
                <br />
                Worth Remembering.
              </h2>

              <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                Create a beautiful invitation, share it
                with your loved ones, and make every
                celebration a little more special.
              </p>

              <a
                href="/templates"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#E9BD65] px-8 py-4 text-sm font-semibold text-[#302217] transition-all hover:-translate-y-1 hover:bg-[#F2CD82]"
              >
                Create Your Invitation
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer/>
    </main>
  );
}
