
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ChevronDown,
  ArrowRight,
  Heart,
  Sparkles,
  MessageCircle,
  Mail,
  HelpCircle,
  CreditCard,
  Palette,
  Users,
  ShieldCheck,
  Send,
  X,
} from "lucide-react";

import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

const categories = [
  { name: "All questions", icon: HelpCircle },
  { name: "Getting started", icon: Sparkles },
  { name: "Invitations", icon: Heart },
  { name: "Templates & design", icon: Palette },
  { name: "RSVP & guests", icon: Users },
  { name: "Pricing & payment", icon: CreditCard },
  { name: "Privacy & security", icon: ShieldCheck },
];

const questions = [
  {
    category: "Getting started",
    question: "What is DawatNama?",
    answer:
      "DawatNama is a digital invitation platform that helps you create beautiful, personalized invitations for your special occasions. You can customize your invitation, share it with guests, and manage their responses in one place.",
  },
  {
    category: "Getting started",
    question: "How do I create my first invitation?",
    answer:
      "Simply visit our Templates page, choose your event details, select a design, add your venue and event information, and preview your invitation. Once everything looks right, you can continue to share it with your guests.",
  },
  {
    category: "Getting started",
    question: "Do I need design skills to create an invitation?",
    answer:
      "Not at all! Our templates are designed to make the process simple. Choose a design you love and personalize it with your own event details.",
  },
  {
    category: "Invitations",
    question: "What types of events can I create invitations for?",
    answer:
      "You can create invitations for weddings, engagements, birthdays, anniversaries, family gatherings, corporate events, and many other special occasions.",
  },
  {
    category: "Invitations",
    question: "Can I edit my invitation after creating it?",
    answer:
      "Yes. You can update your invitation details and make changes whenever editing is available for your invitation. Remember to share the updated link or let your guests know about important changes.",
  },
  {
    category: "Invitations",
    question: "How do I share my invitation with guests?",
    answer:
      "Your invitation can be shared using its unique link. Copy the link and send it through WhatsApp, Messenger, email, or any other messaging platform.",
  },
  {
    category: "Invitations",
    question: "Can I add photos or music to my invitation?",
    answer:
      "Selected plans and designs may support additional personalization such as photos and music. Check the pricing page to compare the available features.",
  },
  {
    category: "Templates & design",
    question: "Can I change the invitation design later?",
    answer:
      "Design changes depend on the editing options available for your invitation. We recommend choosing your favorite design before sharing the invitation with guests.",
  },
  {
    category: "Templates & design",
    question: "Are the invitation templates mobile-friendly?",
    answer:
      "Yes. Our invitation experience is designed to look beautiful on phones, tablets, and desktop screens, so guests can comfortably view their invitations on different devices.",
  },
  {
    category: "Templates & design",
    question: "Will my invitation look exactly like the preview?",
    answer:
      "The preview gives you an idea of the final invitation. Small differences can occur across devices and screen sizes, but the design is intended to remain consistent.",
  },
  {
    category: "RSVP & guests",
    question: "What does RSVP mean?",
    answer:
      "RSVP lets your guests tell you whether they will attend your event. It helps you plan your guest list and prepare for your celebration.",
  },
  {
    category: "RSVP & guests",
    question: "Do guests need to create an account to RSVP?",
    answer:
      "Guests should be able to respond through the invitation experience without creating an account, depending on the RSVP options enabled for that invitation.",
  },
  {
    category: "RSVP & guests",
    question: "Can I see who has responded?",
    answer:
      "Yes, invitations with RSVP management can show guest responses so you can keep track of attendance. Available guest-management features depend on your selected plan.",
  },
  {
    category: "RSVP & guests",
    question: "Can guests bring someone with them?",
    answer:
      "You can configure plus-one options when the feature is available. Make sure to specify your guest policy clearly so everyone knows whether additional guests are welcome.",
  },
  {
    category: "Pricing & payment",
    question: "Is DawatNama free to use?",
    answer:
      "DawatNama is designed with a free starting option as well as paid plans for additional features. Visit our Pricing page for the latest plan details.",
  },
  {
    category: "Pricing & payment",
    question: "Can I upgrade my plan?",
    answer:
      "Yes. You can choose a higher plan when you need additional features. The available upgrade and billing process will depend on the payment system configured for your account.",
  },
  {
    category: "Pricing & payment",
    question: "Which payment methods are accepted?",
    answer:
      "Available payment methods will be shown during checkout once payment processing is enabled. Supported options may include local payment methods and cards.",
  },
  {
    category: "Privacy & security",
    question: "Is my invitation private?",
    answer:
      "Invitation visibility depends on the privacy settings available when creating your invitation. Review those settings carefully before sharing your link.",
  },
  {
    category: "Privacy & security",
    question: "Is my guest information safe?",
    answer:
      "We take privacy seriously. Guest information should only be collected and used for the event-related purposes described in the platform's privacy policy.",
  },
  {
    category: "Privacy & security",
    question: "Can I stop sharing an invitation?",
    answer:
      "The ability to disable or restrict an invitation depends on the publishing and privacy controls available for your invitation.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("All questions");
  const [searchQuery, setSearchQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState(0);

  const filteredQuestions = useMemo(() => {
    return questions.filter((item) => {
      const matchesCategory =
        activeCategory === "All questions" ||
        item.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenQuestion(0);
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    setOpenQuestion(0);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF8F2] text-[#263B2D]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative px-5 pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#E8E6D8]/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#F0E5D5]/70 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCD9C9] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#64745E]"
          >
            <MessageCircle size={14} />
            We're here to help
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl leading-[1.12] tracking-tight text-[#263B2D] sm:text-6xl lg:text-7xl"
          >
            Questions?
            <br />
            <span className="font-normal italic text-[#A77D48]">
              We've got answers.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77796D] sm:text-lg"
          >
            Everything you need to know about creating, personalizing,
            and sharing beautiful digital invitations.
          </motion.p>

          {/* SEARCH BAR */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-10 max-w-2xl"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-[#E5E1D6] bg-white p-2 pl-5 shadow-[0_12px_35px_rgba(52,57,43,0.05)] transition-all focus-within:border-[#9AA88F] focus-within:shadow-lg">
              <Search
                size={21}
                className="shrink-0 text-[#A77D48]"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search your question..."
                className="h-12 min-w-0 flex-1 bg-transparent text-sm text-[#304B38] outline-none placeholder:text-[#AAA99E]"
              />

              {searchQuery && (
                <button
                  onClick={() => handleSearch("")}
                  aria-label="Clear search"
                  className="mr-2 rounded-full p-2 text-[#898A7E] hover:bg-[#F2F0E7]"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <p className="mt-4 text-xs text-[#A09D91]">
              Try searching for "RSVP", "payment", or "templates".
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
            {/* CATEGORY SIDEBAR */}
            <aside>
              <div className="lg:sticky lg:top-28">
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#A77D48]">
                  Browse by topic
                </p>

                <div className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:overflow-visible lg:pb-0">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    const isActive =
                      activeCategory === category.name;

                    return (
                      <button
                        key={category.name}
                        onClick={() =>
                          handleCategoryChange(category.name)
                        }
                        className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-all duration-300 lg:w-full ${
                          isActive
                            ? "bg-[#304B38] font-semibold text-white shadow-lg shadow-[#304B38]/10"
                            : "bg-white/70 text-[#73776B] hover:bg-white hover:text-[#304B38]"
                        }`}
                      >
                        <Icon size={17} />
                        <span className="whitespace-nowrap">
                          {category.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* HELP CARD */}
                <div className="mt-8 hidden rounded-2xl border border-[#E8E4D9] bg-white p-6 lg:block">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F0E7] text-[#A77D48]">
                    <MessageCircle size={20} />
                  </div>

                  <h3 className="mt-5 font-serif text-xl text-[#304B38]">
                    Still need help?
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#898A7E]">
                    Our team would love to help make your
                    invitation experience easier.
                  </p>

                  <a
                    href="mailto:hello@dawatnama.app"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#A77D48] hover:text-[#304B38]"
                  >
                    Contact us
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </aside>

            {/* QUESTIONS LIST */}
            <div>
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E3D8] pb-5">
                <div>
                  <h2 className="font-serif text-2xl text-[#304B38] sm:text-3xl">
                    {activeCategory}
                  </h2>

                  <p className="mt-2 text-sm text-[#99988D]">
                    {filteredQuestions.length}{" "}
                    {filteredQuestions.length === 1
                      ? "question"
                      : "questions"}{" "}
                    found
                  </p>
                </div>

                {activeCategory !== "All questions" && (
                  <button
                    onClick={() =>
                      handleCategoryChange("All questions")
                    }
                    className="text-xs font-semibold text-[#A77D48] hover:text-[#304B38]"
                  >
                    View all questions
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <AnimatePresence mode="wait">
                  {filteredQuestions.length > 0 ? (
                    <motion.div
                      key={`${activeCategory}-${searchQuery}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      {filteredQuestions.map((item, index) => {
                        const isOpen = openQuestion === index;

                        return (
                          <div
                            key={item.question}
                            className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                              isOpen
                                ? "border-[#D6DCCF] bg-white shadow-[0_10px_35px_rgba(52,57,43,0.04)]"
                                : "border-[#EAE6DC] bg-white/60 hover:bg-white"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setOpenQuestion(
                                  isOpen ? -1 : index
                                )
                              }
                              aria-expanded={isOpen}
                              className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                            >
                              <div className="flex min-w-0 items-start gap-4">
                                <span
                                  className={`mt-0.5 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold sm:flex ${
                                    isOpen
                                      ? "bg-[#304B38] text-white"
                                      : "bg-[#F1EFE7] text-[#A77D48]"
                                  }`}
                                >
                                  {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="min-w-0">
                                  <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.15em] text-[#A77D48]">
                                    {item.category}
                                  </span>

                                  <span className="font-serif text-base leading-6 text-[#304B38] sm:text-lg">
                                    {item.question}
                                  </span>
                                </div>
                              </div>

                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                  isOpen
                                    ? "rotate-180 bg-[#304B38] text-white"
                                    : "bg-[#F1EFE7] text-[#A77D48]"
                                }`}
                              >
                                <ChevronDown size={18} />
                              </span>
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{
                                    height: "auto",
                                    opacity: 1,
                                  }}
                                  exit={{
                                    height: 0,
                                    opacity: 0,
                                  }}
                                  transition={{ duration: 0.3 }}
                                  className="overflow-hidden"
                                >
                                  <div className="border-t border-[#F0EDE5] px-5 pb-6 pt-5 sm:ml-[68px] sm:px-0 sm:pr-8">
                                    <p className="text-sm leading-7 text-[#818276]">
                                      {item.answer}
                                    </p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="no-results"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="rounded-3xl border border-dashed border-[#DCD8CB] bg-white/50 px-6 py-16 text-center"
                    >
                      <Search
                        size={30}
                        className="mx-auto text-[#B4A17D]"
                      />

                      <h3 className="mt-5 font-serif text-2xl text-[#304B38]">
                        No answers found
                      </h3>

                      <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#929287]">
                        We couldn't find a question matching your
                        search. Try another keyword or browse all topics.
                      </p>

                      <button
                        onClick={() => {
                          handleSearch("");
                          handleCategoryChange("All questions");
                        }}
                        className="mt-6 rounded-full bg-[#304B38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#42634A]"
                      >
                        Clear filters
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#EEEAE0] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#D9D2C3]" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-[#D9D2C3]" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#A77D48] shadow-sm">
              <MessageCircle size={25} />
            </div>

            <span className="mt-7 block text-xs font-bold uppercase tracking-[0.2em] text-[#A77D48]">
              We're just a message away
            </span>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#263B2D] sm:text-5xl">
              Didn't find what
              <br />
              you were looking for?
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#85867A] sm:text-base">
              Every celebration matters to us. Send us your question
              and we'll do our best to help you.
            </p>

            <a
              href="mailto:hello@dawatnama.app"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#304B38] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#42634A]"
            >
              <Send size={16} />
              Get in touch
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#304B38] px-5 py-20 text-center text-white sm:py-24">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-3xl">
          <Heart
            size={25}
            className="mx-auto mb-7 text-[#D6B77E]"
          />

          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">
            Ready to make
            <br />
            something beautiful?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Your special moment deserves an invitation as unique
            as the memories you're about to create.
          </p>

          <Link
            href="/pages/templates"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D6B77E] px-8 py-4 text-sm font-semibold text-[#263B2D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E6CB9D]"
          >
            Create your invitation
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
