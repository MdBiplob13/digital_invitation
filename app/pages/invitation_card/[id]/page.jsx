
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Gift,
  Heart,
  MapPin,
  Music2,
  PartyPopper,
  Sparkles,
  Star,
  X,
  Mail,
  User,
  Users,
  ExternalLink,
} from "lucide-react";

const demoInvitation = {
  eventType: "Birthday",
  title: "A Garden Birthday Party",
  personOne: "Mila",
  personTwo: "",
  hostNames: "The Rahman Family",
  message:
    "A little sparkle, a lot of laughter, and memories to last forever. We'd love for you to celebrate this special day with us!",
  eventDate: "2027-06-06",
  startTime: "16:00",
  endTime: "20:00",
  timezone: "Asia/Dhaka",
  venue: "The Secret Garden",
  address: "Gulshan Avenue, Dhaka, Bangladesh",
  mapLink: "",
  design: "botanical-dreams",
  rsvpDeadline: "2027-05-30",
  maxGuests: "50",
  email: "hello@example.com",
  phone: "+880 1700 000000",
  plusOne: true,
  dressCode: "Garden party chic",
  privacy: "public",
};

const decorations = Array.from({ length: 18 }, (_, i) => i);

function formatDate(dateString) {
  if (!dateString) return "Date to be announced";

  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(timeString) {
  if (!timeString) return "";

  const [hours, minutes] = timeString.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function FloralDecoration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M80 80C57 55 51 34 67 18C80 5 96 17 92 35C88 50 80 65 80 80Z"
        fill="#E8B9BD"
      />
      <path
        d="M80 80C105 57 126 51 142 67C155 80 143 96 125 92C110 88 95 80 80 80Z"
        fill="#E8B9BD"
      />
      <path
        d="M80 80C103 105 109 126 93 142C80 155 64 143 68 125C72 110 80 95 80 80Z"
        fill="#DCA5AE"
      />
      <path
        d="M80 80C55 103 34 109 18 93C5 80 17 64 35 68C50 72 65 80 80 80Z"
        fill="#DCA5AE"
      />
      <circle cx="80" cy="80" r="13" fill="#C89B58" />
      <circle cx="80" cy="80" r="5" fill="#F9E6B8" />
    </svg>
  );
}

function IntroScreen({ onSkip }) {
  return (
    <motion.div
      key="intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-hidden bg-[#241927] px-5 text-[#f8eee3]"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(133,83,108,0.28),_transparent_65%)]" />
      <div className="absolute -left-40 top-[-15%] h-[420px] w-[420px] rounded-full bg-[#a65e78]/10 blur-[100px]" />
      <div className="absolute -bottom-40 -right-20 h-[420px] w-[420px] rounded-full bg-[#c59b64]/10 blur-[100px]" />

      {/* Floating particles */}
      {decorations.map((item) => (
        <motion.span
          key={item}
          className="absolute h-1 w-1 rounded-full bg-[#d8b77d]"
          style={{
            left: `${(item * 37) % 100}%`,
            top: `${(item * 53) % 100}%`,
          }}
          animate={{
            opacity: [0.15, 0.8, 0.15],
            scale: [0.7, 1.5, 0.7],
            y: [0, -22, 0],
          }}
          transition={{
            duration: 3 + (item % 4),
            repeat: Infinity,
            delay: item * 0.12,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto w-full max-w-md text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <div className="mx-auto mb-9 flex h-20 w-20 items-center justify-center rounded-full border border-[#c9a879]/40 bg-white/[0.04]">
            <Gift size={29} strokeWidth={1} className="text-[#d9b77e]" />
          </div>

          <p className="text-[10px] uppercase tracking-[0.42em] text-[#d4b98e]">
            A special invitation
          </p>

          <h1 className="mt-5 font-serif text-4xl leading-tight text-[#fff7ed] sm:text-5xl">
            Something lovely
            <span className="mt-1 block italic text-[#d9b77e]">
              is waiting for you.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#c4b4bb]">
            We've prepared a little something to make you smile.
          </p>
        </motion.div>

        {/* Decorative loading animation */}
        <div className="mx-auto mt-14 max-w-[220px]">
          <div className="mb-3 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#bca8ad]">
            <span>Preparing your invitation</span>
            <Sparkles size={12} className="text-[#d9b77e]" />
          </div>

          <div className="h-px overflow-hidden bg-white/15">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-[#a96f7c] via-[#e4c58f] to-[#fff0c9]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.7, ease: "easeInOut" }}
            />
          </div>

          <motion.p
            className="mt-4 text-[9px] tracking-[0.2em] text-[#a998a1]"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            MADE WITH LOVE
          </motion.p>
        </div>

        <button
          onClick={onSkip}
          className="mt-12 text-[10px] uppercase tracking-[0.2em] text-[#bba9b0] transition hover:text-white"
        >
          Skip intro
        </button>
      </div>
    </motion.div>
  );
}

function InvitationCover({ invitation, onOpen }) {
  return (
    <motion.div
      key="cover"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.8 }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#241927] px-5 py-12"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(133,83,108,0.25),_transparent_70%)]" />

      <FloralDecoration className="absolute -left-12 top-12 w-36 rotate-[-30deg] opacity-30 sm:left-12 sm:top-20 sm:w-48" />
      <FloralDecoration className="absolute -bottom-8 -right-12 w-40 rotate-[150deg] opacity-30 sm:right-10 sm:w-52" />

      <div className="relative z-10 w-full max-w-lg text-center">
        <p className="mb-8 text-[10px] uppercase tracking-[0.38em] text-[#d5b887]">
          You are warmly invited
        </p>

        {/* Envelope */}
        <motion.button
          onClick={onOpen}
          whileHover={{ y: -6, scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          className="group relative mx-auto block w-full max-w-[350px] text-left"
          aria-label="Open birthday invitation"
        >
          <div className="relative aspect-[1.18/0.82] overflow-hidden rounded-[5px] border border-[#d8bd91]/50 bg-[#e9d8c2] shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
            {/* Envelope paper */}
            <div className="absolute inset-0 bg-[linear-gradient(145deg,#f3e8d8,#ddc7ac)]" />

            {/* Envelope folds */}
            <div className="absolute inset-0">
              <div className="absolute bottom-0 left-0 h-[70%] w-1/2 bg-[#e6d3bd] [clip-path:polygon(0_0,100%_100%,0_100%)]" />
              <div className="absolute bottom-0 right-0 h-[70%] w-1/2 bg-[#d8c1a7] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
              <div className="absolute bottom-0 left-0 h-[70%] w-full bg-[#eadbc8] [clip-path:polygon(0_100%,50%_0,100%_100%)]" />
            </div>

            {/* Top flap */}
            <div className="absolute left-0 top-0 h-[62%] w-full bg-[#f4e7d6] [clip-path:polygon(0_0,100%_0,50%_100%)] drop-shadow-sm" />

            {/* Envelope center seal */}
            <div className="absolute left-1/2 top-[48%] z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4b17b] bg-[#7d485d] shadow-lg transition duration-500 group-hover:rotate-12 group-hover:scale-110">
              <Heart
                size={25}
                fill="#e6c8a1"
                stroke="#e6c8a1"
                strokeWidth={1}
              />
            </div>

            <div className="absolute bottom-5 left-0 z-10 w-full text-center">
              <p className="font-serif text-xl italic text-[#704b51]">
                A little celebration
              </p>
            </div>
          </div>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-10"
        >
          <h1 className="font-serif text-4xl text-[#fff5e8] sm:text-5xl">
            {invitation.personOne || "Mila"}'s Birthday
          </h1>
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-[#c8a97e]">
            A day full of joy & wonder
          </p>

          <button
            onClick={onOpen}
            className="mx-auto mt-9 inline-flex items-center gap-3 rounded-full border border-[#d7b987]/60 px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f5e6d0] transition hover:border-[#f2d6a4] hover:bg-white/10"
          >
            Open invitation
            <ArrowRight size={14} />
          </button>

          <p className="mt-5 text-[9px] tracking-[0.16em] text-[#9e8a96]">
            TAP THE ENVELOPE TO BEGIN
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function DetailItem({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4 border-b border-[#e9dfd1] py-5 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3e9e2] text-[#936678]">
        <Icon size={17} strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a18a7b]">
          {label}
        </p>
        <div className="mt-1 font-serif text-lg text-[#49343f]">
          {children}
        </div>
      </div>
    </div>
  );
}

function RSVPModal({ invitation, onClose }) {
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState("yes");
  const [guestCount, setGuestCount] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#1d1720]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.98 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-md rounded-2xl bg-[#fffaf3] p-6 shadow-2xl sm:p-9"
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-[#806d72] transition hover:bg-[#f2e9e2]"
          aria-label="Close RSVP"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e6eee3] text-[#526c4e]">
              <Check size={25} />
            </div>
            <h3 className="mt-5 font-serif text-3xl text-[#49343f]">
              Thank you!
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#81736f]">
              Your demo RSVP has been recorded on this screen. We can't wait to
              celebrate together!
            </p>
            <button
              onClick={onClose}
              className="mt-7 rounded-full bg-[#74495c] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#60394b]"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#a17a3d]">
              We'd love to see you
            </p>
            <h3 className="mt-3 font-serif text-3xl text-[#49343f]">
              Kindly RSVP
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#897b76]">
              Let us know if you'll be joining {invitation.personOne}'s special
              day.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#55434a]">
                  Your name
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18a7b]"
                  />
                  <input
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#e8ddd1] bg-white px-4 py-3 pl-11 text-sm outline-none focus:border-[#a17a3d]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#55434a]">
                  Will you attend?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "yes", label: "Joyfully accept" },
                    { value: "no", label: "Regretfully decline" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setAttendance(option.value)}
                      className={`rounded-xl border px-3 py-3 text-xs font-semibold transition ${
                        attendance === option.value
                          ? "border-[#8c5e70] bg-[#f3e9e9] text-[#74495c]"
                          : "border-[#e8ddd1] text-[#887a75]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {attendance === "yes" && (
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#55434a]">
                    Number of guests
                  </label>
                  <div className="relative">
                    <Users
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18a7b]"
                    />
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-[#e8ddd1] bg-white px-4 py-3 pl-11 text-sm outline-none focus:border-[#a17a3d]"
                    >
                      <option value="1">1 guest</option>
                      <option value="2">2 guests</option>
                      <option value="3">3 guests</option>
                      <option value="4">4 guests</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#74495c] px-5 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#60394b]"
              >
                Send RSVP
                <ArrowRight size={15} />
              </button>
              <p className="text-center text-[10px] text-[#a3978f]">
                Demo only — responses are not sent to a server.
              </p>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

function BirthdayInvitation({ invitation }) {
  const [showRSVP, setShowRSVP] = useState(false);
  const [showFullMessage, setShowFullMessage] = useState(false);

  const eventDate = formatDate(invitation.eventDate);
  const startTime = formatTime(invitation.startTime);
  const endTime = formatTime(invitation.endTime);

  const mapUrl =
    invitation.mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      invitation.address || invitation.venue
    )}`;

  const title = invitation.title || "A Garden Birthday Party";
  const person = invitation.personOne || "Mila";

  return (
    <motion.main
      key="invitation"
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen overflow-hidden bg-[#f5eee8] text-[#49343f]"
    >
      {/* TOP DECORATIVE AREA */}
      <section className="relative overflow-hidden bg-[#241927] px-5 pb-24 pt-16 text-center sm:pb-32 sm:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(150,91,119,0.27),_transparent_65%)]" />

        <FloralDecoration className="absolute -left-16 top-10 w-44 opacity-30 sm:left-10 sm:w-56" />
        <FloralDecoration className="absolute -right-16 bottom-4 w-44 rotate-90 opacity-30 sm:right-10 sm:w-56" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 mx-auto max-w-2xl"
        >
          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a879]/40 text-[#e3c18a]">
            <PartyPopper size={23} strokeWidth={1.2} />
          </div>

          <p className="text-[10px] uppercase tracking-[0.38em] text-[#d5b887]">
            You're invited to celebrate
          </p>

          <h1 className="mt-5 font-serif text-5xl leading-[1.1] text-[#fff4e8] sm:text-7xl">
            {person}
            <span className="mt-2 block text-3xl italic text-[#d8b17f] sm:text-4xl">
              is turning 8!
            </span>
          </h1>

          <div className="mx-auto my-7 flex items-center justify-center gap-3 text-[#d4ad78]">
            <span className="h-px w-12 bg-[#a47b65]" />
            <Star size={11} fill="currentColor" />
            <span className="h-px w-12 bg-[#a47b65]" />
          </div>

          <p className="mx-auto max-w-md text-sm leading-7 text-[#d0bdc3]">
            A day filled with sunshine, sweet treats and happy memories.
            Come make it magical with us.
          </p>

          <p className="mt-7 text-[10px] uppercase tracking-[0.28em] text-[#d5b887]">
            {eventDate}
          </p>
        </motion.div>
      </section>

      {/* MAIN INVITATION CARD */}
      <section className="relative z-10 mx-auto -mt-12 max-w-4xl px-4 pb-16 sm:-mt-16 sm:px-8 sm:pb-24">
        <div className="relative border border-[#ddc9b9] bg-[#fffaf3] p-3 shadow-[0_25px_80px_rgba(56,34,45,0.13)] sm:p-5">
          <div className="border border-[#ead9c7] px-5 py-10 sm:px-12 sm:py-14">
            {/* Card header */}
            <div className="text-center">
              <FloralDecoration className="mx-auto mb-5 w-16 opacity-80" />

              <p className="text-[9px] uppercase tracking-[0.34em] text-[#a17a3d]">
                {invitation.hostNames || "The Rahman Family"}
              </p>

              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#49343f] sm:text-6xl">
                {title}
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[#8a7775]">
                {invitation.message ||
                  "Join us for a beautiful day of celebration, laughter and unforgettable memories."}
              </p>

              <div className="mx-auto my-8 h-px w-20 bg-[#c4a16e]" />

              <p className="text-[10px] uppercase tracking-[0.28em] text-[#a17a3d]">
                Save the date
              </p>
              <p className="mt-3 font-serif text-2xl text-[#49343f] sm:text-3xl">
                {eventDate}
              </p>
            </div>

            {/* Event details */}
            <div className="mx-auto mt-12 max-w-xl border-y border-[#e9dfd1] px-2">
              <DetailItem icon={CalendarDays} label="The date">
                {eventDate}
              </DetailItem>

              <DetailItem icon={Clock} label="The celebration">
                {startTime || "4:00 PM"}
                {endTime ? ` – ${endTime}` : ""}
              </DetailItem>

              <DetailItem icon={MapPin} label="The venue">
                {invitation.venue || "The Secret Garden"}
                <span className="mt-1 block font-sans text-xs leading-6 text-[#8e7d78]">
                  {invitation.address || "Gulshan Avenue, Dhaka, Bangladesh"}
                </span>
              </DetailItem>

              {invitation.dressCode && (
                <DetailItem icon={Sparkles} label="Dress code">
                  {invitation.dressCode}
                </DetailItem>
              )}
            </div>

            {/* Map button */}
            <div className="mt-9 text-center">
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#c9a879] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#76545f] transition hover:bg-[#f4e9e3]"
              >
                <MapPin size={14} />
                View location
                <ExternalLink size={12} />
              </a>
            </div>

            {/* RSVP */}
            <div className="mt-14 bg-[#f5eee8] px-5 py-9 text-center sm:px-10">
              <Heart
                size={20}
                className="mx-auto mb-4 text-[#a66e7e]"
                fill="#a66e7e"
                strokeWidth={1}
              />

              <p className="text-[9px] uppercase tracking-[0.3em] text-[#a17a3d]">
                Kindly respond
              </p>

              <h3 className="mt-3 font-serif text-3xl text-[#49343f]">
                Will you join us?
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-[#8d7b77]">
                Your presence would make this celebration even more special.
                Please let us know if you can make it.
              </p>

              {invitation.rsvpDeadline && (
                <p className="mt-4 text-[10px] text-[#9b806f]">
                  Please respond by {formatDate(invitation.rsvpDeadline)}.
                </p>
              )}

              <button
                onClick={() => setShowRSVP(true)}
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#74495c] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#74495c]/15 transition hover:-translate-y-1 hover:bg-[#60394b]"
              >
                RSVP now
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Footer */}
            <div className="pt-12 text-center">
              <p className="font-serif text-2xl italic text-[#8d6575]">
                Can't wait to celebrate!
              </p>

              <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-[#aa9589]">
                With love, {invitation.hostNames || "The Rahman Family"}
              </p>

              <div className="mt-8 flex items-center justify-center gap-3 text-[#bd9b72]">
                <span className="h-px w-10 bg-[#d7c3ad]" />
                <Sparkles size={13} />
                <span className="h-px w-10 bg-[#d7c3ad]" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom message */}
        <div className="mt-10 text-center">
          <p className="text-[9px] uppercase tracking-[0.24em] text-[#a18a7b]">
            Made with love, shared with joy
          </p>
          <p className="mt-2 font-serif text-lg italic text-[#8d6575]">
            A little invitation. A lifetime of memories.
          </p>
        </div>
      </section>

      <AnimatePresence>
        {showRSVP && (
          <RSVPModal
            invitation={invitation}
            onClose={() => setShowRSVP(false)}
          />
        )}
      </AnimatePresence>
    </motion.main>
  );
}

export default function InvitationCardPage() {
  const [stage, setStage] = useState("intro");
  const [invitation, setInvitation] = useState(demoInvitation);

  useEffect(() => {
    // Load the details saved by the Templates builder.
    try {
      const saved = sessionStorage.getItem("digitalInvitationData");

      if (saved) {
        const parsed = JSON.parse(saved);
        setInvitation((prev) => ({ ...prev, ...parsed }));
      }
    } catch (error) {
      console.error("Could not read invitation data:", error);
    }

    // This is an intentional welcome experience, not data loading.
    const timer = window.setTimeout(() => {
      setStage((current) => (current === "intro" ? "cover" : current));
    }, 2900);

    return () => window.clearTimeout(timer);
  }, []);

  const skipIntro = () => setStage("cover");

  const openInvitation = () => setStage("opened");

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {stage === "intro" && <IntroScreen onSkip={skipIntro} />}

        {stage === "cover" && (
          <InvitationCover
            invitation={invitation}
            onOpen={openInvitation}
          />
        )}

        {stage === "opened" && (
          <BirthdayInvitation invitation={invitation} />
        )}
      </AnimatePresence>
    </div>
  );
}
