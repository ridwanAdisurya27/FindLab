"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FEATURE_HIGHLIGHTS,
  LAB_LISTINGS,
  RESEARCHER_SLOTS,
  type LabListing,
  type ListingKind,
} from "../data/findlab";

type ModalState =
  | { type: "closed" }
  | { type: "signin" }
  | { type: "booking"; listing?: LabListing; mode: "lab" | "lead" }
  | { type: "legal"; title: "Privacy Policy" | "Terms & Conditions" };

type DirectoryStatus = "ready" | "loading" | "error";
type Language = "en" | "id";

const COPY: Record<
  Language,
  {
    navFacilities: string;
    navExpeditions: string;
    navResearchers: string;
    signIn: string;
    bookNow: string;
    heroTitle1: string;
    heroTitle2: string;
    heroSubtitle: string;
    reserveSlot: string;
    browseExpeditions: string;
    featuresHeading: string;
    featuresSubtitle: string;
    directoryHeading: string;
    leadHeading: string;
    leadSubtitle: string;
    leadCta: string;
    researchersHeading: string;
    newsletterHeading: string;
    newsletterSubtitle: string;
    newsletterPlaceholder: string;
  }
> = {
  en: {
    navFacilities: "Facilities",
    navExpeditions: "Labs & Expeditions",
    navResearchers: "Researchers",
    signIn: "Sign In",
    bookNow: "Book Now",
    heroTitle1: "Book accredited labs",
    heroTitle2: "and field expeditions",
    heroSubtitle:
      "Reserve calibrated BSL-2 wet labs, mobile field stations, and guided ecological expeditions with instant equipment manifest verification and cold-chain support.",
    reserveSlot: "Reserve a Lab Slot",
    browseExpeditions: "Browse Expeditions",
    featuresHeading: "More than just lab space",
    featuresSubtitle:
      "End-to-end infrastructure connecting sterile benchwork with remote ecological fieldwork so your team ships verified data faster.",
    directoryHeading: "Labs & Expeditions Directory",
    leadHeading: "Are you a certified principal investigator or expedition lead?",
    leadSubtitle:
      "List your university wet lab or lead funded ecological transects. Findlab handles scheduling, safety compliance, and grant invoicing.",
    leadCta: "Become an Expedition Lead",
    researchersHeading: "Meet our lead researchers.",
    newsletterHeading: "Expedition Dispatches.",
    newsletterSubtitle:
      "Receive seasonal field permit openings, new lab equipment alerts, and grant-friendly booking windows.",
    newsletterPlaceholder: "Enter your institutional email...",
  },
  id: {
    navFacilities: "Fasilitas",
    navExpeditions: "Lab & Ekspedisi",
    navResearchers: "Peneliti",
    signIn: "Masuk",
    bookNow: "Pesan Sekarang",
    heroTitle1: "Pesan lab terakreditasi",
    heroTitle2: "dan ekspedisi lapangan",
    heroSubtitle:
      "Reservasi lab basah BSL-2 terkalibrasi, stasiun lapangan bergerak, dan ekspedisi ekologi terpandu dengan verifikasi manifes alat serta dukungan rantai dingin.",
    reserveSlot: "Reservasi Slot Lab",
    browseExpeditions: "Jelajahi Ekspedisi",
    featuresHeading: "Lebih dari sekadar ruang lab",
    featuresSubtitle:
      "Infrastruktur menyeluruh yang menghubungkan kerja bangku steril dengan riset lapangan ekologi agar tim Anda mengirim data terverifikasi lebih cepat.",
    directoryHeading: "Direktori Lab & Ekspedisi",
    leadHeading: "Apakah Anda peneliti utama atau pemimpin ekspedisi bersertifikat?",
    leadSubtitle:
      "Daftarkan lab basah universitas atau pimpin transek ekologi terdanai. Findlab menangani penjadwalan, kepatuhan keselamatan, dan penagihan hibah.",
    leadCta: "Jadi Pemimpin Ekspedisi",
    researchersHeading: "Kenali peneliti utama kami.",
    newsletterHeading: "Buletin Ekspedisi.",
    newsletterSubtitle:
      "Dapatkan info pembukaan izin lapangan musiman, pembaruan alat lab, dan jadwal pemesanan ramah hibah.",
    newsletterPlaceholder: "Masukkan email institusi Anda...",
  },
};

export default function FindlabLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const t = COPY[lang];

  const handleToggleLanguage = () => {
    const next: Language = lang === "en" ? "id" : "en";
    setLang(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("findlab-lang", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };
  const [modal, setModal] = useState<ModalState>({ type: "closed" });
  const [researcherOffset, setResearcherOffset] = useState(0);

  // Directory filter and UI states (R-27: empty, loading, error)
  const [kindFilter, setKindFilter] = useState<"all" | ListingKind>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [directoryStatus, setDirectoryStatus] = useState<DirectoryStatus>("ready");

  // Form states
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "error" | "success">("idle");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const [bookingName, setBookingName] = useState("");
  const [bookingOrg, setBookingOrg] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);

  // Modal focus management (R-32)
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openModal = (next: ModalState) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setModal(next);
  };

  const closeModal = () => {
    setModal({ type: "closed" });
    lastFocusedRef.current?.focus();
  };

  useEffect(() => {
    if (modal.type === "closed") return;

    const dialog = modalRef.current;
    if (!dialog) return;

    const focusables = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusables[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modal.type]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileMenuOpen]);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LAB_LISTINGS.filter((item) => {
      const matchesKind = kindFilter === "all" || item.kind === kindFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.leadRole.toLowerCase().includes(q);
      return matchesKind && matchesQuery;
    });
  }, [kindFilter, searchQuery]);

  const orderedResearchers = RESEARCHER_SLOTS.map(
    (_, idx) => RESEARCHER_SLOTS[(idx + researcherOffset) % RESEARCHER_SLOTS.length]
  );

  const handleRefreshDirectory = () => {
    setDirectoryStatus("loading");
    window.setTimeout(() => {
      setDirectoryStatus("ready");
    }, 350);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setNewsletterStatus("error");
      setNewsletterMessage("Enter a valid institutional email address.");
      return;
    }
    setNewsletterStatus("success");
    setNewsletterMessage(`Subscribed ${trimmed} to expedition dispatches.`);
    setNewsletterEmail("");
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) {
      setAuthMessage("Please enter your institutional email and password.");
      return;
    }
    setAuthMessage(`Signed in as ${authEmail.trim()}.`);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingOrg.trim()) {
      setBookingMessage("Please complete your name and institution.");
      return;
    }
    if (modal.type === "booking" && modal.mode === "lead") {
      setBookingMessage(`Expedition lead inquiry submitted for ${bookingName.trim()}.`);
    } else {
      const target =
        modal.type === "booking" && modal.listing ? modal.listing.title : "Lab Slot";
      setBookingMessage(`Reservation request received for ${target}.`);
    }
  };

  const openBooking = (listing?: LabListing, mode: "lab" | "lead" = "lab") => {
    setBookingMessage(null);
    openModal({ type: "booking", listing, mode });
  };

  const [primaryFeature, ...supportingFeatures] = FEATURE_HIGHLIGHTS;

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#f8fafc] text-[#123b5d]">
      {/* Hero & Top Navigation Wrapper */}
      <div className="bg-[#eaf3f8] rounded-b-[24px] w-full overflow-x-clip">
        <header className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-[10px] shrink-0">
            <span className="bg-[#1769aa] flex items-center justify-center rounded-[12px] size-9 shrink-0">
              <img src="/figma/2928d7583fcdd219.svg" alt="" width={17} height={17} />
            </span>
            <span className="font-semibold text-[20px] leading-[28px] tracking-[-0.5px] text-[#123b5d]">
              Findlab
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            <a
              href="#facilities"
              className="font-semibold text-[14px] leading-[20px] text-[#3d5266] hover:text-[#123b5d] transition-colors"
            >
              {t.navFacilities}
            </a>
            <a
              href="#expeditions"
              className="font-semibold text-[14px] leading-[20px] text-[#3d5266] hover:text-[#123b5d] transition-colors"
            >
              {t.navExpeditions}
            </a>
            <a
              href="#researchers"
              className="font-semibold text-[14px] leading-[20px] text-[#3d5266] hover:text-[#123b5d] transition-colors"
            >
              {t.navResearchers}
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking(undefined, "lab")}
              className="bg-[#1769aa] px-5 py-[10px] font-semibold text-[14px] leading-[20px] text-white hover:bg-[#12558a] transition-colors"
            >
              Download Now!
            </button>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] px-3 rounded-[12px] bg-white border border-[#cbd5e199] text-[#123b5d]"
          >
            <span className="text-[14px] font-semibold">{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </header>

        {mobileMenuOpen && (
          <div className="md:hidden max-w-[1280px] mx-auto px-5 pb-6 flex flex-col gap-3 border-t border-[#cbd5e166] pt-4">
            <a
              href="#facilities"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-semibold text-[14px] text-[#3d5266]"
            >
              Facilities
            </a>
            <a
              href="#expeditions"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-semibold text-[14px] text-[#3d5266]"
            >
              Labs &amp; Expeditions
            </a>
            <a
              href="#researchers"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-semibold text-[14px] text-[#3d5266]"
            >
              Researchers
            </a>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthMessage(null);
                  openModal({ type: "signin" });
                }}
                className="flex-1 bg-white border border-[#cbd5e199] px-4 py-3 font-semibold text-[14px] text-[#1769aa]"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBooking(undefined, "lab");
                }}
                className="flex-1 bg-[#1769aa] px-4 py-3 font-semibold text-[14px] text-white"
              >
                Book Now
              </button>
            </div>
          </div>
        )}

        {/* Section - Hero Content */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-16 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6 items-start">
            <h1 className="font-bold text-[36px] sm:text-[50px] leading-[1.16] tracking-[-0.75px] text-[#123b5d]">
              {t.heroTitle1}
              <br className="hidden sm:inline" /> {t.heroTitle2}
            </h1>
            <p className="font-normal text-[16px] leading-[26px] text-[#3d5266] max-w-[580px]">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openBooking(LAB_LISTINGS[0], "lab")}
                className="bg-[#1769aa] hover:bg-[#12558a] transition-colors flex items-center gap-2 px-7 py-[14px] font-semibold text-[14px] leading-[20px] text-white"
              >
                <img src="/figma/4f506ee4134dc06b.svg" alt="" width={17} height={17} />
                <span>Download Now!</span>
              </button>
              <a
                href="#facilities"
                className="flex items-center gap-[6px] px-4 py-3 font-semibold text-[14px] leading-[20px] text-[#1769aa] hover:text-[#123b5d] transition-colors"
              >
                <span>Why Using Us?</span>
                <img src="/figma/36b083ba083edc73.svg" alt="" width={17} height={17} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[448px] pt-6">
              <div className="relative aspect-square w-full flex items-end justify-center">
                <div className="absolute inset-4 rounded-full bg-[#1769aa]" />
                <div className="absolute inset-0 rounded-full border-2 border-[#20b8b04d]" />
                <div className="relative w-full h-full overflow-hidden rounded-b-full">
                  <img
                    src="/figma/14d7cecc8f9700a1.png"
                    alt="Scientist in lab coat and safety goggles inspecting sample vials"
                    width={448}
                    height={448}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Elevation reason (R-12): floating status cards carry shadow to separate overlay layer above hero portrait */}
              <div className="hidden sm:flex absolute left-[-16px] lg:left-[-32px] top-6 bg-white border border-[#cbd5e166] rounded-[16px] px-[17px] py-[13px] gap-3 items-center shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1)]">
                <div className="bg-[#1769aa] rounded-full size-9 flex items-center justify-center shrink-0">
                  <img src="/figma/2e9038df04afd5d2.svg" alt="" width={16} height={16} />
                </div>
                <div>
                  <p className="font-semibold text-[15px] leading-[21px] text-[#123b5d]">
                    BSL-1 &amp; BSL-2
                  </p>
                  <p className="font-semibold text-[12px] leading-[16px] tracking-[0.2px] text-[#3d5266]">
                    Accredited Labs
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex absolute right-[-12px] lg:right-[-24px] top-10 bg-white border border-[#cbd5e166] rounded-[16px] px-[17px] py-[13px] flex-col items-center gap-1 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1)]">
                <div className="bg-[#eaf3f8] rounded-full size-7 flex items-center justify-center">
                  <img src="/figma/c51694db54404278.svg" alt="" width={14} height={14} />
                </div>
                <p className="font-semibold text-[12px] leading-[16px] tracking-[0.2px] text-[#3d5266]">
                  Active Directory
                </p>
                <p className="font-semibold text-[14px] leading-[22px] text-[#123b5d]">
                  [REAL DATA]
                </p>
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:left-[-16px] lg:left-[-40px] sm:bottom-6 bg-white border border-[#cbd5e180] rounded-[16px] p-[15px] flex items-center gap-3 max-w-[320px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)]">
                <div className="size-10 rounded-full bg-[#eaf3f8] text-[#1769aa] font-semibold text-[12px] flex items-center justify-center shrink-0">
                  ME
                </div>
                <div className="flex flex-col items-start">
                  <p className="font-semibold text-[14px] leading-[17.5px] text-[#123b5d]">
                    Canopy PCR Suite
                  </p>
                  <p className="font-medium text-[12px] leading-[16px] text-[#3d5266] mt-1">
                    Schedule: [REAL DATA]
                  </p>
                  <button
                    type="button"
                    onClick={() => openBooking(LAB_LISTINGS[0], "lab")}
                    className="mt-2 bg-[#1769aa] hover:bg-[#12558a] transition-colors px-3 py-1.5 font-semibold text-[12px] leading-[16px] tracking-[0.2px] text-white"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1 w-full">
        {/* Section - Feature Highlights (R-14: asymmetric hierarchy, flagship + supporting rows) */}
        <section
          id="facilities"
          className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 flex flex-col gap-10"
        >
          <div className="max-w-[672px] flex flex-col gap-3">
            <h2 className="font-bold text-[28px] sm:text-[34px] leading-[1.24] tracking-[-0.5px] text-[#123b5d]">
              {t.featuresHeading}
            </h2>
            <p className="font-normal text-[14px] leading-[22px] text-[#3d5266]">
              {t.featuresSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <article className="lg:col-span-7 bg-white border border-[#cbd5e166] rounded-[16px] p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4 items-start">
                <div className="bg-[#eaf3f8] rounded-[12px] size-12 flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[#1769aa] text-[26px]"
                  >
                    {primaryFeature.icon}
                  </span>
                </div>
                <h3 className="font-semibold text-[22px] leading-[30px] text-[#123b5d]">
                  {primaryFeature.title}
                </h3>
                <p className="font-normal text-[15px] leading-[24px] text-[#3d5266] max-w-[520px]">
                  {primaryFeature.description}
                </p>
              </div>
              <div>
                <a
                  href={primaryFeature.href}
                  className="inline-flex items-center font-semibold text-[14px] leading-[20px] text-[#1769aa] hover:underline"
                >
                  {primaryFeature.ctaLabel}
                </a>
              </div>
            </article>

            <div className="lg:col-span-5 flex flex-col gap-6">
              {supportingFeatures.map((feature) => (
                <article
                  key={feature.id}
                  className="bg-white border border-[#cbd5e166] rounded-[16px] p-6 flex items-start gap-4 flex-1"
                >
                  <div className="bg-[#eaf3f8] rounded-[12px] size-11 flex items-center justify-center shrink-0">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[#1769aa] text-[24px]"
                    >
                      {feature.icon}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 items-start">
                    <h3 className="font-semibold text-[18px] leading-[26px] text-[#123b5d]">
                      {feature.title}
                    </h3>
                    <p className="font-normal text-[14px] leading-[22px] text-[#3d5266]">
                      {feature.description}
                    </p>
                    <a
                      href={feature.href}
                      className="font-semibold text-[14px] leading-[20px] text-[#1769aa] hover:underline"
                    >
                      {feature.ctaLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section - Labs & Expeditions Directory with filter + empty/loading/error states */}
        <section id="expeditions" className="bg-[#eaf3f899] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-bold text-[28px] sm:text-[34px] leading-[1.24] tracking-[-0.5px] text-[#123b5d]">
                {t.directoryHeading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="group" aria-label="Filter by type">
                {(
                  [
                    { id: "all", label: "All Facilities" },
                    { id: "lab", label: "Wet Labs" },
                    { id: "expedition", label: "Expeditions" },
                  ] as const
                ).map((tab) => {
                  const active = kindFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setKindFilter(tab.id)}
                      className={`px-4 py-2 rounded-[8px] text-[13px] font-semibold transition-colors ${
                        active
                          ? "bg-[#1769aa] text-white"
                          : "bg-white border border-[#cbd5e199] text-[#3d5266] hover:text-[#123b5d]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="w-full sm:w-[280px]">
                <label htmlFor="directory-search" className="sr-only">
                  Search labs or expeditions
                </label>
                <input
                  id="directory-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by lab, transect, or lead..."
                  className="w-full bg-white border border-[#cbd5e199] rounded-[8px] px-3.5 py-2 text-[14px] text-[#123b5d] placeholder:text-[#3d5266b3]"
                />
              </div>
            </div>

            {directoryStatus === "loading" && (
              <div
                role="status"
                className="bg-white border border-[#cbd5e166] rounded-[16px] p-10 text-center"
              >
                <p className="font-semibold text-[16px] text-[#123b5d]">
                  Loading lab and expedition availability...
                </p>
                <p className="text-[14px] text-[#3d5266] mt-1">
                  Checking BSL-2 bench schedules and active transect permits.
                </p>
              </div>
            )}

            {directoryStatus === "error" && (
              <div
                role="alert"
                className="bg-white border border-red-300 rounded-[16px] p-10 text-center flex flex-col items-center gap-3"
              >
                <p className="font-semibold text-[16px] text-[#123b5d]">
                  Unable to load facility availability
                </p>
                <p className="text-[14px] text-[#3d5266] max-w-[420px]">
                  The booking manifest service could not be reached. Retry loading the directory.
                </p>
                <button
                  type="button"
                  onClick={() => setDirectoryStatus("ready")}
                  className="bg-[#1769aa] hover:bg-[#12558a] text-white px-5 py-2.5 text-[14px] font-semibold transition-colors"
                >
                  Retry Connection
                </button>
              </div>
            )}

            {directoryStatus === "ready" && filteredListings.length === 0 && (
              <div className="bg-white border border-[#cbd5e166] rounded-[16px] p-10 text-center flex flex-col items-center gap-3">
                <p className="font-semibold text-[16px] text-[#123b5d]">
                  No facilities match your filter
                </p>
                <p className="text-[14px] text-[#3d5266]">
                  Clear the search query or switch back to all facilities.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setKindFilter("all");
                    setSearchQuery("");
                  }}
                  className="bg-[#1769aa] hover:bg-[#12558a] text-white px-5 py-2.5 text-[14px] font-semibold transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {directoryStatus === "ready" && filteredListings.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white border border-[#cbd5e166] rounded-[16px] p-[17px] flex flex-col gap-3"
                  >
                    <div className="bg-[#eaf3f8] h-[176px] rounded-[12px] w-full overflow-hidden">
                      <img
                        src={item.imgSrc}
                        alt={item.imageAlt}
                        width={400}
                        height={176}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-[#eaf3f8] rounded-[6px] px-[10px] py-1 font-semibold text-[12px] leading-[16px] tracking-[0.2px] text-[#1769aa]">
                        {item.category}
                      </span>
                      <span className="text-[12px] font-semibold text-[#3d5266]">
                        {item.availabilityLabel}
                      </span>
                    </div>

                    <h3 className="font-semibold text-[17px] leading-[25px] text-[#123b5d]">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-4 text-[14px] leading-[22px] text-[#3d5266]">
                      <span className="flex items-center gap-[6px]">
                        <img src={item.capacityIcon} alt="" width={16} height={16} />
                        <span>{item.capacityLabel}</span>
                      </span>
                      <span className="flex items-center gap-[6px]">
                        <img src="/figma/950b72f9e9efa20e.svg" alt="" width={16} height={16} />
                        <span>{item.leadRole}</span>
                      </span>
                    </div>

                    <div className="border-t border-[#cbd5e166] pt-[13px] mt-auto flex items-center justify-between gap-2">
                      <span className="font-semibold text-[15px] leading-[22px] text-[#123b5d]">
                        {item.rateLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => openBooking(item, "lab")}
                        className="bg-[#1769aa] hover:bg-[#12558a] text-white px-3.5 py-2 text-[12px] font-semibold transition-colors"
                      >
                        Request Slot
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Overlapping Newsletter & Dark Forest Charcoal Footer */}
      <div className="w-full pt-12 flex flex-col items-center">
        <section
          aria-labelledby="newsletter-heading"
          className="relative z-[2] w-[calc(100%-2.5rem)] max-w-[848px] -mb-20 bg-[#eaf3f8] border border-[#cbd5e166] rounded-[24px] p-7 sm:p-[49px] flex flex-col items-center gap-4 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1)]"
        >
          <h2
            id="newsletter-heading"
            className="font-bold text-[28px] sm:text-[34px] leading-[1.24] tracking-[-0.5px] text-center text-[#123b5d]"
          >
            {t.newsletterHeading}
          </h2>
          <p className="font-normal text-[14px] leading-[22px] text-center text-[#3d5266] max-w-[448px]">
            {t.newsletterSubtitle}
          </p>

          <form onSubmit={handleNewsletterSubmit} className="w-full max-w-[448px] pt-2" noValidate>
            <label htmlFor="dispatch-email" className="sr-only">
              Institutional email
            </label>
            <div className="bg-white border border-[#cbd5e199] rounded-full pl-[21px] pr-[7px] py-[7px] flex items-center gap-2">
              <input
                id="dispatch-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t.newsletterPlaceholder}
                className="flex-1 min-w-0 bg-transparent text-[14px] text-[#123b5d] placeholder:text-[#3d5266b3] rounded-full px-2 py-1 focus-visible:outline-2 focus-visible:outline-[#1769aa]"
              />
              <button
                type="submit"
                aria-label="Subscribe to expedition dispatches"
                className="bg-[#1769aa] hover:bg-[#12558a] transition-colors rounded-full size-11 flex items-center justify-center shrink-0"
              >
                <img src="/figma/19d459742dabe3e7.svg" alt="" width={17} height={17} />
              </button>
            </div>
            {newsletterStatus !== "idle" && (
              <p
                role="status"
                className={`mt-2 text-[12px] text-center font-medium ${
                  newsletterStatus === "error" ? "text-red-700" : "text-[#123b5d]"
                }`}
              >
                {newsletterMessage}
              </p>
            )}
          </form>
        </section>

        <footer className="relative z-[1] w-full bg-[#123b5d] rounded-t-[24px] pt-32 pb-10 text-white">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-12 border-b border-[#64748b4d] grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-4 flex flex-col gap-4 items-start">
              <div className="flex items-center gap-[10px]">
                <span className="bg-[#20b8b0] rounded-[12px] size-9 flex items-center justify-center">
                  <img src="/figma/fe670c9d7826f5c3.svg" alt="" width={17} height={17} />
                </span>
                <span className="font-semibold text-[20px] leading-[28px] text-white">
                  Findlab
                </span>
              </div>
              <p className="font-normal text-[14px] leading-[22px] text-[#eaf3f8cc] max-w-[320px]">
                Connecting accredited laboratory infrastructure with field research expeditions
                worldwide.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="#expeditions"
                  aria-label="Findlab Field Network"
                  className="bg-[#3d52664d] hover:bg-[#3d5266] transition-colors rounded-full size-9 flex items-center justify-center"
                >
                  <img src="/figma/82c9330e9f855397.svg" alt="" width={16} height={16} />
                </a>
                <a
                  href="#researchers"
                  aria-label="Findlab Research Feed"
                  className="bg-[#20b8b0] hover:opacity-90 transition-opacity rounded-full size-9 flex items-center justify-center"
                >
                  <img src="/figma/64a4684a2cff7632.svg" alt="" width={16} height={16} />
                </a>
                <a
                  href="#facilities"
                  aria-label="Findlab Facilities"
                  className="bg-[#3d52664d] hover:bg-[#3d5266] transition-colors rounded-full size-9 flex items-center justify-center"
                >
                  <img src="/figma/0039b92f4c7c7257.svg" alt="" width={16} height={16} />
                </a>
              </div>
            </div>

            <div className="md:col-start-6 md:col-span-2 flex flex-col gap-3">
              <h3 className="font-semibold text-[14px] leading-[20px] text-white">Platform</h3>
              <ul className="flex flex-col gap-2 text-[14px] leading-[22px] text-[#eaf3f8cc]">
                <li>
                  <a href="#facilities" className="hover:text-white transition-colors">
                    Wet Labs
                  </a>
                </li>
                <li>
                  <a href="#expeditions" className="hover:text-white transition-colors">
                    Expeditions
                  </a>
                </li>
                <li>
                  <a href="#researchers" className="hover:text-white transition-colors">
                    Lead Scientists
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <h3 className="font-semibold text-[14px] leading-[20px] text-white">Compliance</h3>
              <ul className="flex flex-col gap-2 text-[14px] leading-[22px] text-[#eaf3f8cc]">
                <li>
                  <a href="#facilities" className="hover:text-white transition-colors">
                    BSL-2 Clearance
                  </a>
                </li>
                <li>
                  <a href="#facilities" className="hover:text-white transition-colors">
                    Cold-Chain Protocol
                  </a>
                </li>
                <li>
                  <a href="#lead-cta" className="hover:text-white transition-colors">
                    Permit Office
                  </a>
                </li>
                <li>
                  <a href="#lead-cta" className="hover:text-white transition-colors">
                    Grant Invoicing
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 flex flex-col gap-3">
              <h3 className="font-semibold text-[14px] leading-[20px] text-white">Resources</h3>
              <ul className="flex flex-col gap-2 text-[14px] leading-[22px] text-[#eaf3f8cc]">
                <li>
                  <a href="#expeditions" className="hover:text-white transition-colors">
                    Equipment Manifest
                  </a>
                </li>
                <li>
                  <a href="#facilities" className="hover:text-white transition-colors">
                    Safety Guidelines
                  </a>
                </li>
                <li>
                  <a href="#researchers" className="hover:text-white transition-colors">
                    Researcher Directory
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-6 flex flex-wrap items-center justify-between gap-4 text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-[#eaf3f8b3]">
            <p>© 2026 Findlab Research Network. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => openModal({ type: "legal", title: "Privacy Policy" })}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => openModal({ type: "legal", title: "Terms & Conditions" })}
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Language Switcher (bottom-right) */}
      <button
        type="button"
        onClick={handleToggleLanguage}
        aria-label={
          lang === "en"
            ? "Switch language to Indonesian (IN)"
            : "Switch language to English (EN)"
        }
        className="fixed bottom-5 right-5 z-40 min-h-[44px] bg-white border border-[#cbd5e1] rounded-full px-3.5 py-2 flex items-center gap-2 shadow-[0px_4px_12px_rgba(18,59,93,0.16)] hover:bg-[#eaf3f8] transition-colors"
      >
        <img
          src={lang === "en" ? "/figma/eng.png" : "/figma/ind.webp"}
          alt=""
          width={22}
          height={22}
          className="rounded-full object-cover size-[22px]"
        />
        <span className="font-semibold text-[13px] leading-[18px] text-[#123b5d]">
          {lang === "en" ? "EN" : "IN"}
        </span>
      </button>

      {/* Interactive Modals with focus trap (R-32) */}
      {modal.type !== "closed" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          className="fixed inset-0 z-50 bg-[#123b5d]/50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            ref={modalRef}
            className="bg-white rounded-[16px] max-w-[460px] w-full p-6 shadow-xl border border-[#cbd5e166]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 id="modal-heading" className="font-bold text-[20px] text-[#123b5d]">
                {modal.type === "signin" && "Sign In to Findlab"}
                {modal.type === "booking" &&
                  (modal.mode === "lead"
                    ? "Become an Expedition Lead"
                    : modal.listing
                    ? `Reserve: ${modal.listing.title}`
                    : "Reserve a Lab Slot")}
                {modal.type === "legal" && modal.title}
              </h2>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={closeModal}
                className="px-2 py-1 text-[13px] font-semibold text-[#3d5266] hover:text-[#123b5d]"
              >
                Close
              </button>
            </div>

            {modal.type === "signin" && (
              <form onSubmit={handleSignInSubmit} className="flex flex-col gap-4" noValidate>
                <div className="flex flex-col gap-1">
                  <label htmlFor="signin-email" className="text-[13px] font-semibold text-[#123b5d]">
                    Institutional Email
                  </label>
                  <input
                    id="signin-email"
                    type="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="researcher@institute.edu"
                    className="border border-[#cbd5e1] rounded-[8px] px-3 py-2 text-[14px] text-[#123b5d]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="signin-password"
                    className="text-[13px] font-semibold text-[#123b5d]"
                  >
                    Password
                  </label>
                  <input
                    id="signin-password"
                    type="password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="Enter password"
                    className="border border-[#cbd5e1] rounded-[8px] px-3 py-2 text-[14px] text-[#123b5d]"
                  />
                </div>
                {authMessage && <p className="text-[13px] text-[#1769aa]">{authMessage}</p>}
                <button
                  type="submit"
                  className="bg-[#1769aa] hover:bg-[#12558a] text-white font-semibold text-[14px] py-2.5 px-4 transition-colors"
                >
                  Sign In
                </button>
              </form>
            )}

            {modal.type === "booking" && (
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4" noValidate>
                {modal.listing && (
                  <p className="text-[13px] text-[#3d5266]">
                    {modal.listing.category} · {modal.listing.rateLabel} · {modal.listing.leadRole}
                  </p>
                )}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="booking-name"
                    className="text-[13px] font-semibold text-[#123b5d]"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Your Name"
                    className="border border-[#cbd5e1] rounded-[8px] px-3 py-2 text-[14px] text-[#123b5d]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="booking-org" className="text-[13px] font-semibold text-[#123b5d]">
                    Institution or Lab
                  </label>
                  <input
                    id="booking-org"
                    type="text"
                    value={bookingOrg}
                    onChange={(e) => setBookingOrg(e.target.value)}
                    placeholder="Your Institute"
                    className="border border-[#cbd5e1] rounded-[8px] px-3 py-2 text-[14px] text-[#123b5d]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="booking-date"
                    className="text-[13px] font-semibold text-[#123b5d]"
                  >
                    Preferred Start Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="border border-[#cbd5e1] rounded-[8px] px-3 py-2 text-[14px] text-[#123b5d]"
                  />
                </div>
                {bookingMessage && <p className="text-[13px] text-[#1769aa]">{bookingMessage}</p>}
                <button
                  type="submit"
                  className="bg-[#1769aa] hover:bg-[#12558a] text-white font-semibold text-[14px] py-2.5 px-4 transition-colors"
                >
                  {modal.mode === "lead" ? "Submit Application" : "Confirm Request"}
                </button>
              </form>
            )}

            {modal.type === "legal" && (
              <p className="text-[14px] leading-[22px] text-[#3d5266]">
                {modal.title === "Privacy Policy"
                  ? "Findlab Research Network collects institutional contact details solely to coordinate lab reservations, BSL-2 compliance checks, and field expedition permits."
                  : "Reservations are subject to facility safety clearance, equipment manifest verification, and host institute scheduling windows."}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
