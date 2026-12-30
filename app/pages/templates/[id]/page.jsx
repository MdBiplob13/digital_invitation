
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CalendarDays,
  Clock,
  MapPin,
  Heart,
  Sparkles,
  Gift,
  PartyPopper,
  Flower2,
  Crown,
  Users,
  Eye,
  Mail,
  Phone,
  Palette,
  Camera,
  ShieldCheck,
  Link2,
  Globe,
  ChevronRight,
} from "lucide-react";

const steps = [
  { title: "Event details", subtitle: "Tell us about your celebration" },
  { title: "Date & time", subtitle: "When is your special day?" },
  { title: "Venue", subtitle: "Where will it take place?" },
  { title: "Choose design", subtitle: "Choose your invitation style" },
  { title: "RSVP & guests", subtitle: "Manage your guest responses" },
  { title: "Extra details", subtitle: "Add the finishing touches" },
  { title: "Ready to preview", subtitle: "Your invitation is ready" },
];

const eventTypes = [
  { name: "Wedding", icon: Heart },
  { name: "Nikkah", icon: Sparkles },
  { name: "Engagement", icon: Crown },
  { name: "Mehndi", icon: Flower2 },
  { name: "Baraat", icon: PartyPopper },
  { name: "Walima", icon: Gift },
  { name: "Birthday", icon: Gift },
  { name: "Corporate", icon: Users },
  { name: "Other", icon: Sparkles },
];

const designs = [
  {
    id: "golden-romance",
    name: "Golden Romance",
    description: "Elegant gold details with a timeless feel.",
    style: "gold",
    preview: "linear-gradient(145deg, #f5e8c9, #dfc38c, #f9f1df)",
  },
  {
    id: "botanical-dreams",
    name: "Botanical Dreams",
    description: "Natural greenery and delicate floral details.",
    style: "botanical",
    preview: "linear-gradient(145deg, #dce5d4, #a6b99b, #f1eadb)",
  },
  {
    id: "timeless-classic",
    name: "Timeless Classic",
    description: "A traditional look with a modern touch.",
    style: "classic",
    preview: "linear-gradient(145deg, #f2e8dd, #d8c2a7, #f8f2e9)",
  },
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    description: "Clean layouts and beautiful simplicity.",
    style: "minimal",
    preview: "linear-gradient(145deg, #e9e6df, #c9c6ba, #f8f7f2)",
  },
];

const initialForm = {
  eventType: "Wedding",
  title: "",
  personOne: "",
  personTwo: "",
  hostNames: "",
  message: "",
  eventDate: "",
  startTime: "",
  endTime: "",
  timezone: "Asia/Dhaka",
  venue: "",
  address: "",
  mapLink: "",
  design: "golden-romance",
  rsvpDeadline: "",
  maxGuests: "",
  email: "",
  phone: "",
  plusOne: false,
  dressCode: "",
  privacy: "public",
  imageName: "",
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a17a3d]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl text-[#263b30] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-xl text-sm leading-7 text-[#817d70]">
          {description}
        </p>
      )}
    </div>
  );
}

function Field({ label, required, hint, children }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-1 text-xs font-semibold text-[#37483a]">
        {label}
        {required && <span className="text-[#b77a48]">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-[#999487]">{hint}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-[#e8e1d5] bg-[#fffefa] px-4 py-3.5 text-sm text-[#354335] outline-none transition placeholder:text-[#b6b0a3] focus:border-[#9b8053] focus:ring-2 focus:ring-[#9b8053]/10";

function AppInput(props) {
  return <input {...props} className={`${inputClass} ${props.className || ""}`} />;
}

function AppTextarea(props) {
  return (
    <textarea
      {...props}
      className={`${inputClass} min-h-[120px] resize-y ${props.className || ""}`}
    />
  );
}

export default function TemplatesPage() {
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const updateForm = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  useEffect(() => {
    if (!photo) {
      setPhotoPreview("");
      return;
    }

    const url = URL.createObjectURL(photo);
    setPhotoPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const validateStep = () => {
    const nextErrors = {};

    if (currentStep === 0) {
      if (!form.title.trim()) nextErrors.title = "Please enter an invitation title.";
      if (!form.personOne.trim()) nextErrors.personOne = "Please enter the first name.";
      if (!form.hostNames.trim()) nextErrors.hostNames = "Please enter the host or family name.";
    }

    if (currentStep === 1) {
      if (!form.eventDate) nextErrors.eventDate = "Please select the event date.";
      if (!form.startTime) nextErrors.startTime = "Please select the start time.";
    }

    if (currentStep === 2) {
      if (!form.venue.trim()) nextErrors.venue = "Please enter the venue name.";
      if (!form.address.trim()) nextErrors.address = "Please enter the venue address.";
    }

    if (currentStep === 4) {
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        nextErrors.email = "Please enter a valid email address.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) return;
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePreview = () => {
    const invitationData = {
      ...form,
      photoName: photo?.name || "",
    };

    sessionStorage.setItem(
      "digitalInvitationData",
      JSON.stringify(invitationData)
    );

    router.push("/pages/invitation_card/1");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCurrentStep(0);
    setErrors({});
    setPhoto(null);
  };

  const selectedDesign = designs.find((d) => d.id === form.design);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf9f5] text-[#263b30]">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e3d8] bg-[#f2efe6]">
        <div className="absolute -left-28 top-0 h-72 w-72 rounded-full bg-[#d9c7a1]/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#a4b19a]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-14 text-center sm:px-8 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8c8a7] bg-white/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#967343]">
              <Sparkles size={13} />
              Create something beautiful
            </div>

            <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-[#263b30] sm:text-6xl">
              Your celebration,
              <span className="block italic text-[#a17a3d]">
                beautifully invited.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#79796d] sm:text-base">
              Create a beautiful digital invitation in just a few simple steps.
              Add your details, choose a design, and preview your invitation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BUILDER */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-4xl">
          {/* PROGRESS */}
          <div className="mb-8 rounded-2xl border border-[#e9e3d8] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a17a3d]">
                  Your invitation journey
                </p>
                <h3 className="mt-1 font-serif text-xl text-[#263b30]">
                  Step {currentStep + 1} of {steps.length}
                </h3>
              </div>
              <span className="text-sm font-semibold text-[#8b7958]">
                {Math.round(progress)}%
              </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-[#eeeae1]">
              <motion.div
                className="h-full rounded-full bg-[#8c7953]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>

            <div className="mt-5 hidden grid-cols-7 gap-2 md:grid">
              {steps.map((step, index) => (
                <button
                  type="button"
                  key={step.title}
                  onClick={() => {
                    if (index < currentStep) {
                      setCurrentStep(index);
                      setErrors({});
                    }
                  }}
                  className="group flex flex-col items-center gap-2 text-center"
                  aria-label={`Step ${index + 1}: ${step.title}`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
                      index < currentStep
                        ? "bg-[#334b39] text-white"
                        : index === currentStep
                          ? "bg-[#a17a3d] text-white ring-4 ring-[#a17a3d]/10"
                          : "bg-[#eeeae1] text-[#a5a092]"
                    }`}
                  >
                    {index < currentStep ? <Check size={14} /> : index + 1}
                  </span>
                  <span
                    className={`text-[10px] ${
                      index === currentStep
                        ? "font-bold text-[#354a38]"
                        : "text-[#aaa597]"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* FORM CARD */}
          <div className="overflow-hidden rounded-2xl border border-[#e9e3d8] bg-white shadow-[0_15px_60px_rgba(50,50,30,0.04)]">
            <div className="border-b border-[#eee9df] px-5 py-6 sm:px-10 sm:py-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a17a3d]">
                {String(currentStep + 1).padStart(2, "0")} / 07
              </p>
              <h2 className="mt-2 font-serif text-2xl text-[#263b30] sm:text-3xl">
                {steps[currentStep].title}
              </h2>
              <p className="mt-2 text-sm text-[#898578]">
                {steps[currentStep].subtitle}
              </p>
            </div>

            <div className="min-h-[430px] px-5 py-7 sm:px-10 sm:py-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* STEP 1: EVENT DETAILS */}
                  {currentStep === 0 && (
                    <div>
                      <SectionHeading
                        eyebrow="The beginning"
                        title="What are we celebrating?"
                        description="Let's start with the basic details of your special occasion."
                      />

                      <Field label="Event type" required>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {eventTypes.map((event) => {
                            const Icon = event.icon;
                            const active = form.eventType === event.name;

                            return (
                              <button
                                type="button"
                                key={event.name}
                                onClick={() => updateForm("eventType", event.name)}
                                className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                                  active
                                    ? "border-[#8c7953] bg-[#f5f1e7] text-[#334a37]"
                                    : "border-[#eee9df] bg-white text-[#77776d] hover:border-[#cbbd9e]"
                                }`}
                              >
                                <Icon size={18} />
                                <span className="text-xs font-semibold">
                                  {event.name}
                                </span>
                                {active && (
                                  <Check className="ml-auto" size={14} />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </Field>

                      <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <Field label="Invitation title" required>
                          <AppInput
                            value={form.title}
                            onChange={(e) => updateForm("title", e.target.value)}
                            placeholder="e.g. The Wedding Celebration"
                          />
                          {errors.title && (
                            <p className="text-xs text-red-500">{errors.title}</p>
                          )}
                        </Field>

                        <Field label="First name / celebrant" required>
                          <AppInput
                            value={form.personOne}
                            onChange={(e) => updateForm("personOne", e.target.value)}
                            placeholder="e.g. Ayesha"
                          />
                          {errors.personOne && (
                            <p className="text-xs text-red-500">{errors.personOne}</p>
                          )}
                        </Field>

                        <Field label="Second name (optional)">
                          <AppInput
                            value={form.personTwo}
                            onChange={(e) => updateForm("personTwo", e.target.value)}
                            placeholder="e.g. Ahmed"
                          />
                        </Field>

                        <Field label="Hosted by / family name" required>
                          <AppInput
                            value={form.hostNames}
                            onChange={(e) => updateForm("hostNames", e.target.value)}
                            placeholder="e.g. The Rahman Family"
                          />
                          {errors.hostNames && (
                            <p className="text-xs text-red-500">{errors.hostNames}</p>
                          )}
                        </Field>
                      </div>

                      <div className="mt-5">
                        <Field label="Invitation message" hint="A short message for your guests.">
                          <AppTextarea
                            value={form.message}
                            onChange={(e) => updateForm("message", e.target.value)}
                            placeholder="With joyful hearts, we invite you to join us..."
                          />
                        </Field>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: DATE & TIME */}
                  {currentStep === 1 && (
                    <div>
                      <SectionHeading
                        eyebrow="Mark your calendar"
                        title="When is the big day?"
                        description="Add the date and time so your guests know when to celebrate with you."
                      />

                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Event date" required>
                          <div className="relative">
                            <CalendarDays
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18b62]"
                            />
                            <AppInput
                              type="date"
                              className="pl-11"
                              value={form.eventDate}
                              onChange={(e) => updateForm("eventDate", e.target.value)}
                            />
                          </div>
                          {errors.eventDate && (
                            <p className="text-xs text-red-500">{errors.eventDate}</p>
                          )}
                        </Field>

                        <Field label="Timezone">
                          <select
                            className={inputClass}
                            value={form.timezone}
                            onChange={(e) => updateForm("timezone", e.target.value)}
                          >
                            <option value="Asia/Dhaka">Bangladesh (GMT+6)</option>
                            <option value="Asia/Kolkata">India (GMT+5:30)</option>
                            <option value="Asia/Dubai">Dubai (GMT+4)</option>
                            <option value="Europe/London">London</option>
                            <option value="America/New_York">New York</option>
                          </select>
                        </Field>

                        <Field label="Starting time" required>
                          <div className="relative">
                            <Clock
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18b62]"
                            />
                            <AppInput
                              type="time"
                              className="pl-11"
                              value={form.startTime}
                              onChange={(e) => updateForm("startTime", e.target.value)}
                            />
                          </div>
                          {errors.startTime && (
                            <p className="text-xs text-red-500">{errors.startTime}</p>
                          )}
                        </Field>

                        <Field label="Ending time (optional)">
                          <div className="relative">
                            <Clock
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18b62]"
                            />
                            <AppInput
                              type="time"
                              className="pl-11"
                              value={form.endTime}
                              onChange={(e) => updateForm("endTime", e.target.value)}
                            />
                          </div>
                        </Field>
                      </div>

                      <div className="mt-7 rounded-xl border border-[#e9e3d8] bg-[#f8f6ef] p-5">
                        <div className="flex items-start gap-3">
                          <CalendarDays className="mt-1 text-[#9a8052]" size={20} />
                          <div>
                            <p className="text-sm font-semibold text-[#354a38]">
                              Your event schedule
                            </p>
                            <p className="mt-1 text-xs leading-6 text-[#888374]">
                              Your guests will be able to see the date and time on
                              your digital invitation.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: VENUE */}
                  {currentStep === 2 && (
                    <div>
                      <SectionHeading
                        eyebrow="The destination"
                        title="Where will it happen?"
                        description="Share the location so your guests can easily find the celebration."
                      />

                      <div className="space-y-5">
                        <Field label="Venue name" required>
                          <div className="relative">
                            <MapPin
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18b62]"
                            />
                            <AppInput
                              className="pl-11"
                              value={form.venue}
                              onChange={(e) => updateForm("venue", e.target.value)}
                              placeholder="e.g. Grand Palace Convention Hall"
                            />
                          </div>
                          {errors.venue && (
                            <p className="text-xs text-red-500">{errors.venue}</p>
                          )}
                        </Field>

                        <Field label="Full venue address" required>
                          <AppTextarea
                            value={form.address}
                            onChange={(e) => updateForm("address", e.target.value)}
                            placeholder="Street, area, city, country..."
                          />
                          {errors.address && (
                            <p className="text-xs text-red-500">{errors.address}</p>
                          )}
                        </Field>

                        <Field
                          label="Google Maps link"
                          hint="Paste a Google Maps link so guests can navigate to the venue."
                        >
                          <div className="relative">
                            <Link2
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18b62]"
                            />
                            <AppInput
                              className="pl-11"
                              type="url"
                              value={form.mapLink}
                              onChange={(e) => updateForm("mapLink", e.target.value)}
                              placeholder="https://maps.google.com/..."
                            />
                          </div>
                        </Field>

                        <div className="rounded-xl bg-[#f5f3ec] p-5">
                          <div className="flex gap-3">
                            <MapPin className="mt-1 text-[#a17a3d]" size={20} />
                            <div>
                              <p className="text-sm font-semibold text-[#354a38]">
                                Make it easy to find you
                              </p>
                              <p className="mt-1 text-xs leading-6 text-[#898578]">
                                Adding a map link helps guests open directions
                                directly from their invitation.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: DESIGN */}
                  {currentStep === 3 && (
                    <div>
                      <SectionHeading
                        eyebrow="Your visual story"
                        title="Choose your invitation style"
                        description="Pick the design that best matches the mood of your celebration."
                      />

                      <div className="grid gap-5 sm:grid-cols-2">
                        {designs.map((design) => {
                          const active = form.design === design.id;

                          return (
                            <button
                              type="button"
                              key={design.id}
                              onClick={() => updateForm("design", design.id)}
                              className={`group overflow-hidden rounded-2xl border text-left transition ${
                                active
                                  ? "border-[#8c7953] bg-[#faf8f1] ring-2 ring-[#8c7953]/10"
                                  : "border-[#eee9df] hover:border-[#c8b99a]"
                              }`}
                            >
                              <div
                                className="relative flex aspect-[5/3] items-center justify-center overflow-hidden p-6"
                                style={{ background: design.preview }}
                              >
                                <div className="flex h-full w-[58%] flex-col items-center justify-center border border-white/70 bg-white/60 px-3 text-center shadow-lg backdrop-blur-sm transition duration-500 group-hover:scale-[1.03]">
                                  <div className="mb-2 text-[8px] uppercase tracking-[0.3em] text-[#987c4e]">
                                    You're invited
                                  </div>
                                  <div className="font-serif text-xl italic text-[#334638] sm:text-2xl">
                                    {form.personOne || "Your Name"}
                                  </div>
                                  <div className="my-1 text-[9px] text-[#a17a3d]">
                                    &
                                  </div>
                                  <div className="font-serif text-xl italic text-[#334638] sm:text-2xl">
                                    {form.personTwo || "Your Partner"}
                                  </div>
                                  <div className="mt-3 h-px w-10 bg-[#b49a6b]" />
                                  <div className="mt-2 text-[7px] uppercase tracking-[0.2em] text-[#81755d]">
                                    {form.eventType}
                                  </div>
                                </div>

                                {active && (
                                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#334b39] text-white shadow-lg">
                                    <Check size={15} />
                                  </span>
                                )}
                              </div>

                              <div className="p-4">
                                <div className="flex items-center justify-between gap-3">
                                  <h3 className="font-serif text-lg text-[#354a38]">
                                    {design.name}
                                  </h3>
                                  {active && (
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#987c4e]">
                                      Selected
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-xs text-[#8d887b]">
                                  {design.description}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 5: RSVP */}
                  {currentStep === 4 && (
                    <div>
                      <SectionHeading
                        eyebrow="Guest management"
                        title="Let's plan your guest list"
                        description="Choose how guests can respond to your invitation."
                      />

                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="RSVP deadline">
                          <AppInput
                            type="date"
                            value={form.rsvpDeadline}
                            onChange={(e) => updateForm("rsvpDeadline", e.target.value)}
                          />
                        </Field>

                        <Field label="Maximum guest count">
                          <AppInput
                            type="number"
                            min="1"
                            value={form.maxGuests}
                            onChange={(e) => updateForm("maxGuests", e.target.value)}
                            placeholder="e.g. 200"
                          />
                        </Field>

                        <Field label="Contact email">
                          <div className="relative">
                            <Mail
                              size={17}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18b62]"
                            />
                            <AppInput
                              className="pl-11"
                              type="email"
                              value={form.email}
                              onChange={(e) => updateForm("email", e.target.value)}
                              placeholder="hello@example.com"
                            />
                          </div>
                          {errors.email && (
                            <p className="text-xs text-red-500">{errors.email}</p>
                          )}
                        </Field>

                        <Field label="Contact phone">
                          <div className="relative">
                            <Phone
                              size={17}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a18b62]"
                            />
                            <AppInput
                              className="pl-11"
                              type="tel"
                              value={form.phone}
                              onChange={(e) => updateForm("phone", e.target.value)}
                              placeholder="+880 1XXXXXXXXX"
                            />
                          </div>
                        </Field>
                      </div>

                      <label className="mt-7 flex cursor-pointer items-start gap-3 rounded-xl border border-[#e9e3d8] p-4 transition hover:bg-[#faf9f5]">
                        <input
                          type="checkbox"
                          checked={form.plusOne}
                          onChange={(e) => updateForm("plusOne", e.target.checked)}
                          className="mt-1 h-4 w-4 accent-[#52694e]"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-[#354a38]">
                            Allow plus-one guests
                          </span>
                          <span className="mt-1 block text-xs leading-5 text-[#8d887b]">
                            Let invited guests bring an additional person.
                          </span>
                        </span>
                      </label>
                    </div>
                  )}

                  {/* STEP 6: EXTRA DETAILS */}
                  {currentStep === 5 && (
                    <div>
                      <SectionHeading
                        eyebrow="The finishing touches"
                        title="Add a little more detail"
                        description="These details are optional, but they can make your invitation feel even more personal."
                      />

                      <div className="space-y-6">
                        <Field label="Dress code">
                          <AppInput
                            value={form.dressCode}
                            onChange={(e) => updateForm("dressCode", e.target.value)}
                            placeholder="e.g. Traditional attire / Formal"
                          />
                        </Field>

                        <Field
                          label="Add an event photo"
                          hint="Choose a photo to personalize your invitation."
                        >
                          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#ded6c6] bg-[#faf9f5] px-5 py-10 text-center transition hover:border-[#a17a3d]">
                            {photoPreview ? (
                              <img
                                src={photoPreview}
                                alt="Selected event"
                                className="mb-4 h-40 w-40 rounded-xl object-cover"
                              />
                            ) : (
                              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#eee9df] text-[#927b54]">
                                <Camera size={22} />
                              </span>
                            )}
                            <span className="text-sm font-semibold text-[#354a38]">
                              {photo ? photo.name : "Upload a photo"}
                            </span>
                            <span className="mt-1 text-xs text-[#969083]">
                              PNG, JPG or WEBP
                            </span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) setPhoto(file);
                              }}
                            />
                          </label>
                          {photo && (
                            <button
                              type="button"
                              onClick={() => setPhoto(null)}
                              className="mt-2 text-xs font-semibold text-red-500"
                            >
                              Remove photo
                            </button>
                          )}
                        </Field>

                        <Field label="Invitation visibility">
                          <div className="grid gap-3 sm:grid-cols-2">
                            {[
                              {
                                value: "public",
                                title: "Public invitation",
                                desc: "Anyone with the link can view it.",
                                icon: Globe,
                              },
                              {
                                value: "private",
                                title: "Private invitation",
                                desc: "Keep your invitation more personal.",
                                icon: ShieldCheck,
                              },
                            ].map((option) => {
                              const Icon = option.icon;
                              const active = form.privacy === option.value;

                              return (
                                <button
                                  type="button"
                                  key={option.value}
                                  onClick={() => updateForm("privacy", option.value)}
                                  className={`flex gap-3 rounded-xl border p-4 text-left transition ${
                                    active
                                      ? "border-[#8c7953] bg-[#f5f1e7]"
                                      : "border-[#eee9df] hover:border-[#cbbd9e]"
                                  }`}
                                >
                                  <Icon size={19} className="mt-1 text-[#9b8053]" />
                                  <span>
                                    <span className="block text-sm font-semibold text-[#354a38]">
                                      {option.title}
                                    </span>
                                    <span className="mt-1 block text-xs text-[#8d887b]">
                                      {option.desc}
                                    </span>
                                  </span>
                                  {active && (
                                    <Check className="ml-auto text-[#8c7953]" size={16} />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </Field>
                      </div>
                    </div>
                  )}

                  {/* STEP 7: FINAL REVIEW */}
                  {currentStep === 6 && (
                    <div>
                      <div className="mb-8 text-center">
                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#e9eee4] text-[#52694e]">
                          <Check size={28} />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a17a3d]">
                          Almost there
                        </p>
                        <h2 className="mt-2 font-serif text-3xl text-[#263b30] sm:text-4xl">
                          Your invitation is ready.
                        </h2>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#898578]">
                          Everything looks good. Review your details below, then
                          open your invitation preview.
                        </p>
                      </div>

                      {/* INVITATION DESIGN PREVIEW */}
                      <div
                        className="mx-auto max-w-md rounded-2xl p-5 shadow-lg sm:p-7"
                        style={{
                          background: selectedDesign?.preview || "#f5edda",
                        }}
                      >
                        <div className="border border-[#a58b5b]/50 bg-[#fffefa]/80 px-5 py-8 text-center backdrop-blur-sm sm:px-8">
                          <Sparkles
                            className="mx-auto mb-5 text-[#a17a3d]"
                            size={22}
                          />
                          <p className="text-[9px] uppercase tracking-[0.3em] text-[#9a8052]">
                            {form.hostNames || "Together with our families"}
                          </p>
                          <h3 className="mt-5 font-serif text-3xl italic text-[#334638]">
                            {form.personOne || "Your Name"}
                          </h3>
                          <p className="my-2 font-serif text-lg italic text-[#a17a3d]">
                            &
                          </p>
                          <h3 className="font-serif text-3xl italic text-[#334638]">
                            {form.personTwo || "Your Partner"}
                          </h3>
                          <div className="mx-auto my-5 h-px w-16 bg-[#b49a6b]" />
                          <p className="text-[10px] uppercase tracking-[0.25em] text-[#82745c]">
                            {form.eventType}
                          </p>
                          <p className="mt-3 font-serif text-xl text-[#334638]">
                            {form.title || "You're invited"}
                          </p>
                          <p className="mt-5 text-xs text-[#81755d]">
                            {form.eventDate || "Your event date"}
                          </p>
                          <p className="mt-1 text-xs text-[#81755d]">
                            {form.venue || "Your venue"}
                          </p>
                        </div>
                      </div>

                      {/* SUMMARY */}
                      <div className="mt-8 rounded-xl border border-[#e9e3d8] p-5 sm:p-6">
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="font-serif text-xl text-[#354a38]">
                            Invitation summary
                          </h3>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(0)}
                            className="text-xs font-semibold text-[#9b8053] hover:underline"
                          >
                            Edit details
                          </button>
                        </div>

                        <div className="space-y-3 text-sm">
                          {[
                            ["Event", form.eventType],
                            ["Title", form.title],
                            [
                              "Celebrants",
                              [form.personOne, form.personTwo]
                                .filter(Boolean)
                                .join(" & "),
                            ],
                            ["Hosted by", form.hostNames],
                            ["Date", form.eventDate],
                            ["Time", form.startTime],
                            ["Venue", form.venue],
                            ["Address", form.address],
                            ["Design", selectedDesign?.name],
                            ["Visibility", form.privacy],
                          ].map(([label, value]) => (
                            <div
                              key={label}
                              className="flex justify-between gap-4 border-b border-[#eee9df] pb-3 last:border-0"
                            >
                              <span className="text-[#898578]">{label}</span>
                              <span className="max-w-[65%] text-right font-medium text-[#354a38]">
                                {value || "Not provided"}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 rounded-xl bg-[#f5f3ec] p-4">
                        <div className="flex items-start gap-3">
                          <Eye className="mt-1 text-[#9b8053]" size={19} />
                          <p className="text-xs leading-6 text-[#817d70]">
                            Clicking the preview button will open your invitation
                            card page. Your entered information is saved in this
                            browser session for the preview page to access.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* NAVIGATION */}
            <div className="flex items-center justify-between gap-3 border-t border-[#eee9df] bg-[#fcfbf8] px-5 py-5 sm:px-10">
              <button
                type="button"
                onClick={goBack}
                disabled={currentStep === 0}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition ${
                  currentStep === 0
                    ? "cursor-not-allowed text-[#c4c0b6]"
                    : "border border-[#e5dfd3] text-[#59614f] hover:bg-[#f1eee5]"
                }`}
              >
                <ArrowLeft size={15} />
                Back
              </button>

              {currentStep < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#344b39] px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#344b39]/10 transition hover:bg-[#263a2c]"
                >
                  Continue
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePreview}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#a17a3d] px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#a17a3d]/20 transition hover:bg-[#896735]"
                >
                  <Eye size={16} />
                  Preview Invitation
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row">
            <p className="text-[11px] text-[#a09b8e]">
              Your information stays in this browser session until you leave.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-[#9b8053] transition hover:text-[#344b39]"
            >
              Start over
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
