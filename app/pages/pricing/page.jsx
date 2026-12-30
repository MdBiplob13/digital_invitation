
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Check,
  X,
  Sparkles,
  Crown,
  Heart,
  ArrowRight,
  HelpCircle,
  ShieldCheck,
  Mail,
  ChevronDown,
  Minus,
} from "lucide-react";

import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

const plans = [
  {
    name: "Free",
    description: "A lovely beginning for your special moments.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    label: "GET STARTED",
    icon: Heart,
    features: [
      "1 digital invitation",
      "Basic invitation templates",
      "Personalized event details",
      "Shareable invitation link",
      "Up to 20 guest responses",
      "Basic RSVP management",
    ],
    unavailable: [
      "Premium designs",
      "Custom music",
      "Guest list export",
      "Remove branding",
      "Advanced analytics",
    ],
    button: "Start for free",
    popular: false,
  },
  {
    name: "Premium",
    description: "Everything you need to make it unforgettable.",
    monthlyPrice: 499,
    yearlyPrice: 399,
    label: "MOST POPULAR",
    icon: Sparkles,
    features: [
      "Unlimited digital invitations",
      "All premium templates",
      "Personalized event details",
      "Custom invitation messages",
      "Unlimited guest responses",
      "Advanced RSVP management",
      "Custom music",
      "Guest list export",
      "Remove DawatNama branding",
    ],
    unavailable: [
      "Advanced analytics",
    ],
    button: "Choose Premium",
    popular: true,
  },
  {
    name: "Ultimate",
    description: "The complete experience for grand celebrations.",
    monthlyPrice: 899,
    yearlyPrice: 699,
    label: "FOR BIG MOMENTS",
    icon: Crown,
    features: [
      "Everything in Premium",
      "Unlimited digital invitations",
      "Exclusive luxury templates",
      "Custom music and photos",
      "Unlimited guest responses",
      "Advanced RSVP management",
      "Guest list export",
      "Remove DawatNama branding",
      "Advanced guest analytics",
      "Priority customer support",
    ],
    unavailable: [],
    button: "Go Ultimate",
    popular: false,
  },
];

const faqs = [
  {
    question: "Can I create an invitation for free?",
    answer:
      "Yes! You can start with our Free plan and create a digital invitation using our basic templates. You can upgrade whenever you need more features.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Absolutely. You can upgrade your plan whenever you want. Your existing invitation details will remain available.",
  },
  {
    question: "How do I share my digital invitation?",
    answer:
      "Once your invitation is ready, you will receive a shareable link. Send it to your guests through WhatsApp, Messenger, email, or any other platform.",
  },
  {
    question: "Do my guests need an account?",
    answer:
      "No. Your guests can open your invitation and respond to your RSVP without creating an account.",
  },
  {
    question: "Are the prices one-time or recurring?",
    answer:
      "The prices displayed are sample subscription prices for this design. You can configure the actual billing and payment options when you integrate a payment provider.",
  },
];

const comparisonFeatures = [
  ["Digital invitations", "1", "Unlimited", "Unlimited"],
  ["Basic templates", true, true, true],
  ["Premium templates", false, true, true],
  ["Custom invitation message", true, true, true],
  ["Guest RSVP", "20 guests", "Unlimited", "Unlimited"],
  ["Custom music", false, true, true],
  ["Guest list export", false, true, true],
  ["Remove branding", false, true, true],
  ["Advanced analytics", false, false, true],
  ["Priority support", false, false, true],
];

function FeatureValue({ value }) {
  if (value === true) {
    return <Check size={18} className="mx-auto text-[#42684D]" />;
  }

  if (value === false) {
    return <X size={17} className="mx-auto text-[#C9C2B5]" />;
  }

  return (
    <span className="text-sm font-medium text-[#526253]">
      {value}
    </span>
  );
}

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  const formatPrice = (price) =>
    price === 0 ? "৳0" : `৳${price}`;

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF8F2] text-[#263B2D]">
      <Navbar />

      {/* HERO */}
      <section className="relative px-5 pb-16 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute left-[-100px] top-10 h-72 w-72 rounded-full bg-[#E8E6D8] opacity-60 blur-3xl" />
        <div className="pointer-events-none absolute right-[-100px] top-20 h-80 w-80 rounded-full bg-[#F0E5D5] opacity-60 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCD9C9] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#64745E]"
          >
            <Sparkles size={14} />
            Simple & transparent pricing
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl leading-[1.15] tracking-tight text-[#263B2D] sm:text-6xl lg:text-7xl"
          >
            Every beautiful moment
            <br />
            <span className="font-normal italic text-[#A77D48]">
              deserves a beautiful invite.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77796D] sm:text-lg"
          >
            Choose a plan that feels right for your celebration.
            Create something meaningful, share it with the people
            you love, and make every invitation memorable.
          </motion.p>

          {/* BILLING TOGGLE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <span
              className={`text-sm ${
                !yearly
                  ? "font-semibold text-[#263B2D]"
                  : "text-[#929287]"
              }`}
            >
              Monthly
            </span>

            <button
              type="button"
              onClick={() => setYearly(!yearly)}
              aria-label="Toggle yearly pricing"
              aria-pressed={yearly}
              className={`relative h-7 w-14 rounded-full transition-colors duration-300 ${
                yearly ? "bg-[#385641]" : "bg-[#B6B5A5]"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-300 ${
                  yearly ? "left-8" : "left-1"
                }`}
              />
            </button>

            <span
              className={`text-sm ${
                yearly
                  ? "font-semibold text-[#263B2D]"
                  : "text-[#929287]"
              }`}
            >
              Yearly
            </span>

            <span className="rounded-full bg-[#E8EDDF] px-3 py-1 text-xs font-semibold text-[#4D704D]">
              Save up to 20%
            </span>
          </motion.div>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="relative px-5 pb-24">
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const price = yearly
              ? plan.yearlyPrice
              : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className={`relative flex flex-col rounded-[28px] border p-7 sm:p-9 ${
                  plan.popular
                    ? "border-[#385641] bg-[#304B38] text-white shadow-[0_25px_70px_rgba(38,59,45,0.17)] lg:-mt-4 lg:mb-[-16px]"
                    : "border-[#E8E4D9] bg-white text-[#263B2D] shadow-[0_15px_45px_rgba(52,57,43,0.04)]"
                }`}
              >
                {plan.popular && (
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#C9A36A] px-5 py-2 text-[10px] font-bold tracking-[0.2em] text-white shadow-lg">
                    MOST LOVED PLAN
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      plan.popular
                        ? "bg-white/10 text-[#E5C58E]"
                        : "bg-[#F2F0E7] text-[#657B5E]"
                    }`}
                  >
                    <Icon size={23} strokeWidth={1.6} />
                  </div>

                  {!plan.popular && (
                    <span className="text-[10px] font-bold tracking-[0.2em] text-[#A59D8B]">
                      {plan.label}
                    </span>
                  )}
                </div>

                <h2
                  className={`mt-7 font-serif text-3xl ${
                    plan.popular ? "text-white" : "text-[#263B2D]"
                  }`}
                >
                  {plan.name}
                </h2>

                <p
                  className={`mt-2 min-h-12 text-sm leading-6 ${
                    plan.popular
                      ? "text-white/65"
                      : "text-[#898A7E]"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-8 flex items-end gap-2">
                  <span className="font-serif text-5xl tracking-tight">
                    {formatPrice(price)}
                  </span>
                  <span
                    className={`mb-2 text-sm ${
                      plan.popular
                        ? "text-white/60"
                        : "text-[#929287]"
                    }`}
                  >
                    / {price === 0 ? "forever" : "month"}
                  </span>
                </div>

                {yearly && price > 0 && (
                  <p
                    className={`mt-2 text-xs ${
                      plan.popular
                        ? "text-white/50"
                        : "text-[#929287]"
                    }`}
                  >
                    Billed yearly · {formatPrice(price * 12)} / year
                  </p>
                )}

                <Link
                  href="/pages/templates"
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 ${
                    plan.popular
                      ? "bg-[#D6B77E] text-[#263B2D] hover:bg-[#E4C995]"
                      : "bg-[#304B38] text-white hover:bg-[#42634A]"
                  }`}
                >
                  {plan.button}
                  <ArrowRight size={17} />
                </Link>

                <div
                  className={`my-8 h-px ${
                    plan.popular ? "bg-white/15" : "bg-[#EAE7DE]"
                  }`}
                />

                <p
                  className={`mb-5 text-xs font-bold uppercase tracking-[0.16em] ${
                    plan.popular
                      ? "text-[#E5C58E]"
                      : "text-[#8C8B7C]"
                  }`}
                >
                  What's included
                </p>

                <ul className="flex flex-1 flex-col gap-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <Check
                        size={17}
                        className={`mt-0.5 shrink-0 ${
                          plan.popular
                            ? "text-[#D6B77E]"
                            : "text-[#6D8A64]"
                        }`}
                      />
                      <span
                        className={
                          plan.popular
                            ? "text-white/85"
                            : "text-[#626B5E]"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}

                  {plan.unavailable.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <X
                        size={17}
                        className={`mt-0.5 shrink-0 ${
                          plan.popular
                            ? "text-white/30"
                            : "text-[#C9C2B5]"
                        }`}
                      />
                      <span
                        className={
                          plan.popular
                            ? "text-white/35"
                            : "text-[#B4B1A7]"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs leading-6 text-[#99988D]">
          All prices are illustrative and shown in Bangladeshi Taka (BDT).
          Final payment and billing options can be configured later.
        </p>
      </section>

      {/* TRUST SECTION */}
      <section className="border-y border-[#EAE6DC] bg-[#F2F0E7] px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Simple & secure",
              description:
                "A smooth experience for you and your guests.",
            },
            {
              icon: Heart,
              title: "Made with love",
              description:
                "Beautiful invitations for moments that matter.",
            },
            {
              icon: Sparkles,
              title: "Easy to personalize",
              description:
                "Make every invitation feel uniquely yours.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#657B5E]">
                  <Icon size={21} />
                </div>
                <h3 className="mt-5 font-serif text-xl text-[#304B38]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#898A7E]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A77D48]">
              Compare plans
            </span>
            <h2 className="mt-4 font-serif text-3xl text-[#263B2D] sm:text-5xl">
              Find your perfect fit.
            </h2>
            <p className="mt-4 text-sm text-[#898A7E]">
              A closer look at what each plan brings to your celebration.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[#E8E4D9] bg-white shadow-sm">
            <table className="w-full min-w-[650px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F3F1E9]">
                  <th className="px-6 py-6 text-sm font-semibold text-[#304B38]">
                    Features
                  </th>
                  <th className="px-5 py-6 text-center font-serif text-lg text-[#304B38]">
                    Free
                  </th>
                  <th className="bg-[#E9EDE4] px-5 py-6 text-center font-serif text-lg text-[#304B38]">
                    Premium
                  </th>
                  <th className="px-5 py-6 text-center font-serif text-lg text-[#304B38]">
                    Ultimate
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <tr
                    key={feature[0]}
                    className={
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#FCFBF8]"
                    }
                  >
                    <td className="border-t border-[#F0EDE5] px-6 py-5 text-sm text-[#697265]">
                      {feature[0]}
                    </td>
                    <td className="border-t border-[#F0EDE5] px-5 py-5 text-center">
                      <FeatureValue value={feature[1]} />
                    </td>
                    <td className="border-t border-[#E2E8DC] bg-[#F7F8F3] px-5 py-5 text-center">
                      <FeatureValue value={feature[2]} />
                    </td>
                    <td className="border-t border-[#F0EDE5] px-5 py-5 text-center">
                      <FeatureValue value={feature[3]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-center text-xs text-[#A09D91]">
            Scroll horizontally to compare all plans on smaller screens.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F2F0E7] px-5 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#A77D48]">
              <HelpCircle size={23} />
            </div>

            <span className="mt-7 block text-xs font-bold uppercase tracking-[0.2em] text-[#A77D48]">
              Need to know more?
            </span>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#263B2D] sm:text-5xl">
              A few things
              <br />
              you might
              <span className="italic text-[#A77D48]">
                wonder.
              </span>
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#85867A]">
              We want you to feel confident before choosing.
              Here are some answers to common questions.
            </p>

            <a
              href="mailto:hello@dawatnama.app"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#385641] transition-colors hover:text-[#A77D48]"
            >
              <Mail size={17} />
              Still have questions? Contact us
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#D9DCCF] bg-white"
                      : "border-[#E5E2D8] bg-white/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(isOpen ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg text-[#304B38]">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#A77D48] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-7 text-[#85867A]">
                      {faq.answer}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#304B38] px-5 py-24 text-center text-white">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-3xl">
          <Sparkles
            size={25}
            className="mx-auto mb-7 text-[#D6B77E]"
          />

          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">
            Your next celebration
            <br />
            starts with an invitation.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Create something beautiful, share it with your loved ones,
            and let the celebration begin.
          </p>

          <Link
            href="/pages/templates"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D6B77E] px-8 py-4 text-sm font-semibold text-[#263B2D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E6CB9D]"
          >
            Create your invitation
            <ArrowRight size={18} />
          </Link>

          <p className="mt-6 text-xs tracking-wide text-white/40">
            Beautiful moments. Beautifully invited.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
