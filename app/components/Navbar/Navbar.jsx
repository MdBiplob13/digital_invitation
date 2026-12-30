
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const navLinks = [
  { name: "Features", href: "/pages/features" },
  { name: "Templates", href: "/pages/templates" },
  { name: "Pricing", href: "/pages/pricing" },
  { name: "FAQ", href: "/pages/faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-[#641E32]/[0.06] bg-[#FAF3E9]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[88px] lg:px-14">

        {/* Logo */}
        <a
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Digital Invitation Home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9BD65]/20 text-[#8A641F] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-[#E9BD65]/30">
            <Mail size={25} strokeWidth={1.7} />
            <Sparkles
              size={11}
              className="absolute -right-1 -top-1 text-[#B78B36]"
            />
          </div>

          <div className="flex flex-col leading-none">
            <span className="font-serif text-[19px] font-bold tracking-tight text-[#24150F]">
              Digital
            </span>
            <span className="mt-1 text-[11px] font-semibold uppercase tracking-[2px] text-[#8A641F]">
              Invitation
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-2 text-[13px] font-medium text-[#46372E] transition-colors duration-300 hover:text-[#9A7028]"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#B78B36] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D5A84F] to-[#E9BD65] px-6 py-3 text-[13px] font-semibold text-[#382512] shadow-[0_4px_15px_rgba(181,137,52,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_7px_22px_rgba(181,137,52,0.28)]"
          >
            Create Invitation
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5B47A]/40 bg-white/60 text-[#641E32] transition-colors hover:bg-[#E9BD65]/20 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={menuOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: 0.18 }}
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </motion.div>
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#D5B47A]/20 bg-[#FAF3E9] lg:hidden"
          >
            <div className="mx-auto max-w-[1440px] px-5 pb-6 pt-3 sm:px-8">
              <div className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="flex items-center justify-between border-b border-[#641E32]/[0.07] py-4 text-[15px] font-medium text-[#46372E] transition-colors hover:text-[#A4772E]"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={16}
                      className="text-[#B78B36]"
                    />
                  </motion.a>
                ))}
              </div>

              <a
                href="/"
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D5A84F] to-[#E9BD65] px-6 py-3.5 text-sm font-semibold text-[#382512] shadow-md transition-all duration-300 active:scale-[0.98]"
              >
                Create Invitation
                <ArrowUpRight size={17} />
              </a>

              <p className="mt-5 text-center font-serif text-sm italic text-[#9B8063]">
                Make every moment unforgettable.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
