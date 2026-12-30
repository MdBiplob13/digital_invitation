
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/app/components/Navbar/Navbar";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Sparkles,
  SlidersHorizontal,
  Flower2,
  Crown,
  Gift,
  PartyPopper,
  CalendarDays,
  Star,
  Check,
  X,
  ChevronDown,
  Mail,
} from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import Link from "next/link";

const categories = [
  "All Designs",
  "Wedding",
  "Birthday",
  "Engagement",
  "Nikkah",
  "Mehndi",
  "Baraat",
  "Walima",
  "Corporate",
];

const templates = [
  {
    id: 1,
    title: "Golden Romance",
    category: "Wedding",
    style: "Luxury",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=85",
    featured: true,
  },
  {
    id: 2,
    title: "Timeless Elegance",
    category: "Nikkah",
    style: "Classic",
    price: "Free",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=85",
    featured: true,
  },
  {
    id: 3,
    title: "Floral Dreams",
    category: "Engagement",
    style: "Floral",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=700&q=85",
    featured: true,
  },
  {
    id: 4,
    title: "Royal Celebration",
    category: "Baraat",
    style: "Luxury",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=85",
  },
  {
    id: 5,
    title: "Soft Petals",
    category: "Wedding",
    style: "Minimal",
    price: "Free",
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=700&q=85",
  },
  {
    id: 6,
    title: "Golden Mehndi",
    category: "Mehndi",
    style: "Traditional",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&q=85",
  },
  {
    id: 7,
    title: "Sweet Celebration",
    category: "Birthday",
    style: "Modern",
    price: "Free",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=85",
  },
  {
    id: 8,
    title: "Ivory Grace",
    category: "Walima",
    style: "Classic",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=700&q=85",
  },
  {
    id: 9,
    title: "Modern Moments",
    category: "Corporate",
    style: "Minimal",
    price: "Free",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=700&q=85",
  },
  {
    id: 10,
    title: "Forever Together",
    category: "Wedding",
    style: "Floral",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700&q=85",
  },
  {
    id: 11,
    title: "Modern Nikkah",
    category: "Nikkah",
    style: "Minimal",
    price: "Free",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=700&q=85",
  },
  {
    id: 12,
    title: "The Grand Affair",
    category: "Engagement",
    style: "Luxury",
    price: "Premium",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=85",
  },
];

const collections = [
  {
    title: "Wedding Invitations",
    description: "Celebrate love with designs as beautiful as your story.",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=85",
    count: "Explore wedding designs",
  },
  {
    title: "Birthday Invitations",
    description: "Make every birthday a reason to celebrate.",
    category: "Birthday",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1000&q=85",
    count: "Explore birthday designs",
  },
  {
    title: "Nikkah & Engagement",
    description: "Beautiful beginnings deserve beautiful invitations.",
    category: "Nikkah",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=1000&q=85",
    count: "Explore elegant designs",
  },
];

function Eyebrow({ children }) {
  return (
    <div className="mb-5 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#A4772E] sm:text-xs">
      <span className="h-px w-7 bg-[#D5B47A]" />
      {children}
      <span className="h-px w-7 bg-[#D5B47A]" />
    </div>
  );
}

function TemplateCard({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-2xl border border-[#EDE4D7] bg-white"
    >
      <div className="relative overflow-hidden bg-[#E9DDC9]">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3">
          <span className={`rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider ${
            item.price === "Free"
              ? "bg-white/95 text-[#456347]"
              : "bg-[#D5B47A] text-[#382512]"
          }`}>
            {item.price}
          </span>
        </div>

        <button
          aria-label="Add to favourites"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#75675A] backdrop-blur transition hover:bg-white hover:text-red-500"
        >
          <Heart size={17} />
        </button>

        <Link href={'/pages/templates/1'} className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button className="w-full rounded-full bg-[#263E2B] py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-[#38563E]">
            Preview Design
            <ArrowUpRight size={14} className="ml-2 inline" />
          </button>
        </Link>
      </div>

      <div className="p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A4772E]">
            {item.category}
          </span>
          <span className="text-[10px] text-[#A99A87]">
            {item.style}
          </span>
        </div>

        <h3 className="font-serif text-lg text-[#302217]">
          {item.title}
        </h3>

        <div className="mt-4 flex items-center justify-between border-t border-[#F0E9DE] pt-3">
          <span className="text-[10px] text-[#948575]">
            Digital invitation
          </span>
          <ArrowUpRight size={16} className="text-[#A4772E]" />
        </div>
      </div>
    </motion.article>
  );
}

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState("All Designs");
  const [search, setSearch] = useState("");
  const [activeStyle, setActiveStyle] = useState("All Styles");
  const [activePrice, setActivePrice] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);
  const [favorites, setFavorites] = useState([]);

  const filteredTemplates = templates
    .filter((item) => {
      const matchesCategory =
        activeCategory === "All Designs" ||
        item.category === activeCategory;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesStyle =
        activeStyle === "All Styles" ||
        item.style === activeStyle;

      const matchesPrice =
        activePrice === "All" || item.price === activePrice;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesStyle &&
        matchesPrice
      );
    })
    .sort((a, b) => {
      if (sort === "A-Z") return a.title.localeCompare(b.title);
      if (sort === "Z-A") return b.title.localeCompare(a.title);
      return Number(b.featured || false) - Number(a.featured || false);
    });

  const displayedTemplates = filteredTemplates.slice(0, visibleCount);

  const resetFilters = () => {
    setActiveCategory("All Designs");
    setActiveStyle("All Styles");
    setActivePrice("All");
    setSearch("");
    setVisibleCount(8);
  };

  return (
    <main className="overflow-hidden bg-[#FAF3E9] text-[#302217]">
      <Navbar />

      {/* ================= HERO ================= */}

      <section className="relative px-5 pb-16 pt-36 sm:px-8 sm:pt-44 lg:px-14 lg:pb-24">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#E9BD65]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>A collection of beautiful moments</Eyebrow>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-serif text-5xl leading-[1.12] sm:text-6xl lg:text-[76px]"
            >
              An Invitation
              <br />
              <span className="italic text-[#A4772E]">
                For Every Occasion.
              </span>
            </motion.h1>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#817366] sm:text-base">
              Discover thoughtfully designed digital
              invitations for life's most beautiful moments.
              Find a style that tells your story.
            </p>
          </div>

          {/* Hero image gallery */}
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 items-center gap-3 sm:grid-cols-3 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="overflow-hidden rounded-t-full border-[5px] border-white shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=85"
                alt="Wedding invitation inspiration"
                className="aspect-[3/4] w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="hidden -translate-y-7 overflow-hidden rounded-t-full border-[5px] border-white shadow-xl sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=700&q=85"
                alt="Floral celebration inspiration"
                className="aspect-[3/4] w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="overflow-hidden rounded-t-full border-[5px] border-white shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=85"
                alt="Birthday celebration inspiration"
                className="aspect-[3/4] w-full object-cover"
              />
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="#browse"
              className="inline-flex items-center gap-3 rounded-full bg-[#263E2B] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#38563E]"
            >
              Explore All Designs
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= CATEGORY NAVIGATION ================= */}

      <section className="border-y border-[#E8DCC9] bg-white px-5 py-9 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-6 text-center text-[10px] font-bold uppercase tracking-[3px] text-[#A4772E]">
            Find the perfect invitation
          </p>

          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  document.getElementById("browse")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className={`shrink-0 rounded-full border px-5 py-3 text-xs font-semibold transition-all ${
                  activeCategory === category
                    ? "border-[#263E2B] bg-[#263E2B] text-white"
                    : "border-[#E8DCC9] bg-[#FAF8F3] text-[#75675A] hover:border-[#D5B47A]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED ================= */}

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div>
              <Eyebrow>Handpicked for you</Eyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Featured Collections
              </h2>
              <p className="mt-3 text-sm text-[#817366]">
                Designs worth falling in love with.
              </p>
            </div>

            <a
              href="#browse"
              className="flex items-center gap-2 text-xs font-semibold text-[#A4772E] transition hover:gap-3"
            >
              View all designs
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection, index) => (
              <motion.button
                key={collection.title}
                onClick={() => {
                  setActiveCategory(collection.category);
                  document.getElementById("browse")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl text-left"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1710]/85 via-[#1C1710]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                  <span className="mb-4 inline-block rounded-full border border-white/40 bg-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[2px] backdrop-blur">
                    Collection 0{index + 1}
                  </span>

                  <h3 className="font-serif text-2xl sm:text-3xl">
                    {collection.title}
                  </h3>

                  <p className="mt-3 max-w-xs text-xs leading-6 text-white/75">
                    {collection.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#E9BD65]">
                    {collection.count}
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STYLE STATEMENT ================= */}

      <section className="bg-[#263E2B] px-5 py-16 text-center text-[#FAF3E9] sm:px-8 sm:py-20">
        <Sparkles className="mx-auto mb-6 text-[#E9BD65]" size={28} />

        <h2 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
          Every Occasion Has Its Own Story.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/65">
          Whether it's a grand celebration or an intimate
          gathering, find an invitation that feels just right.
        </p>
      </section>

      {/* ================= BROWSE ALL ================= */}

      <section
        id="browse"
        className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 text-center">
            <Eyebrow>The complete collection</Eyebrow>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
              Find Your Perfect Design
            </h2>

            <p className="mt-4 text-sm text-[#817366]">
              Browse, discover, and fall in love with your favourite design.
            </p>
          </div>

          {/* Search */}
          <div className="mx-auto mb-9 flex max-w-2xl items-center gap-3 rounded-full border border-[#E8DCC9] bg-[#FAF8F3] px-5 py-3">
            <Search size={19} className="shrink-0 text-[#A4772E]" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(8);
              }}
              placeholder="Search wedding, birthday, floral..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#A99A87]"
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                <X size={17} className="text-[#817366]" />
              </button>
            )}
          </div>

          {/* Category chips */}
          <div className="mb-7 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(8);
                }}
                className={`shrink-0 rounded-full px-4 py-2.5 text-[11px] font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#D5B47A] text-[#382512]"
                    : "bg-[#F5F0E7] text-[#75675A] hover:bg-[#EDE4D7]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#EDE4D7] py-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 rounded-full border border-[#E8DCC9] px-4 py-2.5 text-xs font-semibold text-[#57483B] hover:bg-[#FAF8F3]"
              >
                <SlidersHorizontal size={15} />
                Filters
                <ChevronDown size={14} />
              </button>

              <button
                onClick={resetFilters}
                className="text-xs text-[#A4772E] hover:underline"
              >
                Reset
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden text-xs text-[#817366] sm:block">
                Sort by
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-[#E8DCC9] bg-[#FAF8F3] px-4 py-2.5 text-xs outline-none"
              >
                <option value="Featured">Featured</option>
                <option value="A-Z">Name: A-Z</option>
                <option value="Z-A">Name: Z-A</option>
              </select>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 grid gap-5 overflow-hidden rounded-2xl border border-[#E8DCC9] bg-[#FAF8F3] p-5 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-3 block text-xs font-semibold text-[#57483B]">
                    Design Style
                  </label>
                  <select
                    value={activeStyle}
                    onChange={(e) => setActiveStyle(e.target.value)}
                    className="w-full rounded-xl border border-[#E8DCC9] bg-white px-4 py-3 text-sm outline-none"
                  >
                    {["All Styles", "Luxury", "Classic", "Floral", "Minimal", "Traditional", "Modern"].map((style) => (
                      <option key={style}>{style}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold text-[#57483B]">
                    Price
                  </label>
                  <select
                    value={activePrice}
                    onChange={(e) => setActivePrice(e.target.value)}
                    className="w-full rounded-xl border border-[#E8DCC9] bg-white px-4 py-3 text-sm outline-none"
                  >
                    <option value="All">All Prices</option>
                    <option value="Free">Free</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mb-6 flex items-center justify-between">
            <p className="text-xs text-[#817366]">
              Showing{" "}
              <span className="font-semibold text-[#302217]">
                {displayedTemplates.length}
              </span>{" "}
              of {filteredTemplates.length} designs
            </p>
          </div>

          {/* Template grid */}
          {displayedTemplates.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {displayedTemplates.map((item) => (
                  <TemplateCard key={item.id} item={item} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="rounded-2xl bg-[#FAF8F3] px-5 py-20 text-center">
              <Search size={35} className="mx-auto text-[#BDA57D]" />
              <h3 className="mt-5 font-serif text-2xl">
                No designs found
              </h3>
              <p className="mt-3 text-sm text-[#817366]">
                Try changing your search or filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 rounded-full bg-[#263E2B] px-6 py-3 text-xs font-semibold text-white"
              >
                Clear Filters
              </button>
            </div>
          )}

          {visibleCount < filteredTemplates.length && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setVisibleCount((count) => count + 4)}
                className="inline-flex items-center gap-3 rounded-full border border-[#D5B47A] px-8 py-4 text-xs font-semibold text-[#57483B] transition hover:bg-[#263E2B] hover:text-white"
              >
                Load More Designs
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="bg-[#F5EDE0] px-5 py-20 sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1250px] overflow-hidden rounded-[28px] bg-[#263E2B] px-6 py-20 text-center sm:px-12">
          <Crown className="mx-auto mb-6 text-[#E9BD65]" size={32} />

          <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#E9BD65]">
            Your moment deserves something special
          </p>

          <h2 className="mx-auto mt-6 max-w-2xl font-serif text-4xl leading-tight text-white sm:text-5xl">
            Found Something
            <br />
            You Love?
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/65">
            Choose a beautiful design and start creating
            an invitation that your guests will remember.
          </p>

          <a
            href="#browse"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#E9BD65] px-8 py-4 text-sm font-semibold text-[#302217] transition hover:-translate-y-1 hover:bg-[#F2CD82]"
          >
            Browse Templates
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
