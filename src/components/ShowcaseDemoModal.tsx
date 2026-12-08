"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/content/site";
import { useLocale } from "@/lib/i18n";

interface ShowcaseDemoModalProps {
  demoId: string | null;
  demoTitle: string;
  onClose: () => void;
}

const HOTEL_ROOMS = [
  { id: "deluxe", en: "Deluxe Room", hi: "डीलक्स रूम", perks: "Wi-Fi · Breakfast · AC" },
  { id: "suite", en: "Executive Suite", hi: "एग्ज़ीक्यूटिव सुइट", perks: "Lounge · Balcony · Late Checkout" },
  { id: "banquet", en: "Banquet Hall", hi: "बैंक्वेट हॉल", perks: "Up to 180 Guests · Stage & Dining" },
];
const HOTEL_DATES = ["15 Dec", "18 Dec", "22 Dec"];

const CLINIC_DEPTS = [
  { id: "physician", en: "General Physician", hi: "जनरल फ़िज़िशियन", doctor: "Dr. A. Verma (MD)" },
  { id: "dental", en: "Dental Care", hi: "डेंटल केयर", doctor: "Dr. N. Kapoor (BDS)" },
  { id: "lab", en: "Diagnostics & Lab", hi: "लैब व जांच", doctor: "Same-day Digital Reports" },
];
const CLINIC_SLOTS = ["10:30 AM", "11:45 AM", "05:30 PM", "06:45 PM"];

const ECOM_COLORS = [
  { id: "emerald", en: "Studio Teal", hex: "#0B6E58" },
  { id: "cobalt", en: "Slate Cobalt", hex: "#2563EB" },
  { id: "amber", en: "Bronze Sand", hex: "#BA7517" },
];
const ECOM_SIZES = ["M", "L", "XL"];
const ECOM_PAYMENTS = ["UPI (GPay / PhonePe)", "Card", "Cash on Delivery"];

const APP_STEPS = [
  { en: "Confirmed", hi: "कन्फ़र्म हुआ" },
  { en: "Preparing", hi: "तैयार हो रहा है" },
  { en: "Out for Delivery", hi: "रास्ते में है" },
  { en: "Delivered", hi: "डिलीवर हो गया" },
];

export function ShowcaseDemoModal({
  demoId,
  demoTitle,
  onClose,
}: ShowcaseDemoModalProps) {
  const { locale } = useLocale();
  const isHi = locale === "hi";

  const [hotelRoom, setHotelRoom] = useState(HOTEL_ROOMS[0].id);
  const [hotelDate, setHotelDate] = useState(HOTEL_DATES[0]);
  const [hotelNights, setHotelNights] = useState(2);
  const [hotelConfirmed, setHotelConfirmed] = useState(false);

  const [clinicDept, setClinicDept] = useState(CLINIC_DEPTS[0].id);
  const [clinicSlot, setClinicSlot] = useState(CLINIC_SLOTS[0]);
  const [clinicConfirmed, setClinicConfirmed] = useState(false);

  const [ecomColor, setEcomColor] = useState(ECOM_COLORS[0].id);
  const [ecomSize, setEcomSize] = useState(ECOM_SIZES[1]);
  const [ecomQty, setEcomQty] = useState(1);
  const [ecomPay, setEcomPay] = useState(ECOM_PAYMENTS[0]);
  const [ecomCheckedOut, setEcomCheckedOut] = useState(false);

  const [appStep, setAppStep] = useState(1);
  const [appAlerts, setAppAlerts] = useState(true);
  const [appTab, setAppTab] = useState<"orders" | "home" | "support">("orders");

  useEffect(() => {
    if (!demoId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [demoId, onClose]);

  if (!demoId || typeof document === "undefined") return null;

  const activeHotelRoom =
    HOTEL_ROOMS.find((r) => r.id === hotelRoom) ?? HOTEL_ROOMS[0];
  const activeClinicDept =
    CLINIC_DEPTS.find((d) => d.id === clinicDept) ?? CLINIC_DEPTS[0];
  const activeEcomColor =
    ECOM_COLORS.find((c) => c.id === ecomColor) ?? ECOM_COLORS[0];

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="panel-swap relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--line)] pb-3.5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-soft-text)]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{isHi ? "लाइव इंटरैक्टिव डेमो" : "Interactive Sample UI"}</span>
            </span>
            <h3
              id="demo-modal-title"
              className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text)] sm:text-xl"
            >
              {demoTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isHi ? "डेमो बंद करें" : "Close interactive demo"}
            className="btn-secondary h-8 w-8 shrink-0 p-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 1. Hotel Booking Flow */}
        {demoId === "hotel-hospitality" && (
          <div className="mt-4 space-y-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {isHi ? "1. रूम या हॉल चुनें" : "1. Select room or venue"}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {HOTEL_ROOMS.map((room) => {
                  const selected = room.id === hotelRoom;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => {
                        setHotelRoom(room.id);
                        setHotelConfirmed(false);
                      }}
                      className={`btn-3d-chip p-2.5 text-left cursor-pointer ${
                        selected
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                          : "bg-[var(--bg)] text-[var(--text)]"
                      }`}
                    >
                      <p className="text-xs font-bold">
                        {isHi ? room.hi : room.en}
                      </p>
                      <p className="mt-0.5 text-[10px] opacity-80">{room.perks}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {isHi ? "2. चेक-इन तारीख" : "2. Check-in date"}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {HOTEL_DATES.map((date) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() => {
                        setHotelDate(date);
                        setHotelConfirmed(false);
                      }}
                      className={`btn-3d-chip inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        hotelDate === date
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                          : "bg-[var(--bg)] text-[var(--text)]"
                      }`}
                    >
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      <span>{date}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {isHi ? "3. कितने दिन (Nights)" : "3. Stay duration"}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease nights"
                    onClick={() => {
                      setHotelNights((n) => Math.max(1, n - 1));
                      setHotelConfirmed(false);
                    }}
                    className="btn-3d-chip flex h-8 w-8 items-center justify-center bg-[var(--bg)] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[70px] text-center font-mono text-sm font-bold text-[var(--text)]">
                    {hotelNights} {isHi ? "रात" : hotelNights === 1 ? "Night" : "Nights"}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase nights"
                    onClick={() => {
                      setHotelNights((n) => Math.min(7, n + 1));
                      setHotelConfirmed(false);
                    }}
                    className="btn-3d-chip flex h-8 w-8 items-center justify-center bg-[var(--bg)] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
              <p className="font-mono text-[11px] text-[var(--muted)]">
                {isHi ? "सिलेक्टेड प्रीव्यू:" : "Live booking preview:"}
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--text)]">
                {isHi ? activeHotelRoom.hi : activeHotelRoom.en} · {hotelDate} ·{" "}
                {hotelNights} {isHi ? "रात" : hotelNights === 1 ? "night" : "nights"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setHotelConfirmed(true)}
                  className="btn-primary h-9 px-3.5 text-xs cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isHi ? "बुकिंग प्रीव्यू टेस्ट करें" : "Test Booking Flow"}
                  </span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Prateek, I tested the Hotel demo (${activeHotelRoom.en}, ${hotelDate}, ${hotelNights} nights) and want a similar booking website.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-9 px-3.5 text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{isHi ? "ऐसी वेबसाइट बनवाएं" : "Build Similar Site"}</span>
                </a>
              </div>
              {hotelConfirmed && (
                <p className="panel-swap mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isHi
                      ? "बढ़िया! असल वेबसाइट में यह रिक्वेस्ट सीधे आपके WhatsApp और ईमेल पर जाती है।"
                      : "Demo flow works! On a real site, this opens WhatsApp with pre-filled dates & room details."}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        {/* 2. Clinic Appointment Flow */}
        {demoId === "clinic-healthcare" && (
          <div className="mt-4 space-y-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {isHi ? "1. विभाग (Department) चुनें" : "1. Select department"}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {CLINIC_DEPTS.map((dept) => {
                  const selected = dept.id === clinicDept;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => {
                        setClinicDept(dept.id);
                        setClinicConfirmed(false);
                      }}
                      className={`btn-3d-chip p-2.5 text-left cursor-pointer ${
                        selected
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                          : "bg-[var(--bg)] text-[var(--text)]"
                      }`}
                    >
                      <p className="text-xs font-bold">{isHi ? dept.hi : dept.en}</p>
                      <p className="mt-0.5 text-[10px] opacity-80">{dept.doctor}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {isHi ? "2. टाइम स्लॉट चुनें" : "2. Pick morning / evening slot"}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {CLINIC_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setClinicSlot(slot);
                      setClinicConfirmed(false);
                    }}
                    className={`btn-3d-chip inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold cursor-pointer ${
                      clinicSlot === slot
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                        : "bg-[var(--bg)] text-[var(--text)]"
                    }`}
                  >
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span>{slot}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
              <p className="text-sm font-bold text-[var(--text)]">
                {isHi ? activeClinicDept.hi : activeClinicDept.en} ·{" "}
                {activeClinicDept.doctor} · {clinicSlot}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setClinicConfirmed(true)}
                  className="btn-primary h-9 px-3.5 text-xs cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isHi ? "अपॉइंटमेंट टेस्ट करें" : "Test Appointment Slot"}
                  </span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Prateek, I tested the Clinic demo (${activeClinicDept.en} at ${clinicSlot}) and want a similar clinic website.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-9 px-3.5 text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{isHi ? "ऐसी वेबसाइट बनवाएं" : "Build Similar Site"}</span>
                </a>
              </div>
              {clinicConfirmed && (
                <p className="panel-swap mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isHi
                      ? "स्लॉट कन्फ़र्म प्रीव्यू तैयार है — मरीज़ 2 क्लिक में अपॉइंटमेंट भेज सकते हैं।"
                      : "Slot confirmed in demo! Patients can send this appointment request directly on WhatsApp."}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        {/* 3. E-commerce Cart & UPI Checkout Flow */}
        {demoId === "ecommerce-store" && (
          <div className="mt-4 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {isHi ? "1. कलर और साइज चुनें" : "1. Color & Size variant"}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ECOM_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setEcomColor(c.id);
                        setEcomCheckedOut(false);
                      }}
                      className={`btn-3d-chip inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        ecomColor === c.id
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                          : "bg-[var(--bg)] text-[var(--text)]"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                        aria-hidden="true"
                      />
                      <span>{c.en}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5">
                  {ECOM_SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setEcomSize(s);
                        setEcomCheckedOut(false);
                      }}
                      className={`btn-3d-chip px-3 py-1 font-mono text-xs font-bold cursor-pointer ${
                        ecomSize === s
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                          : "bg-[var(--bg)] text-[var(--text)]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {isHi ? "2. बैग में मात्रा और पेमेंट" : "2. Bag quantity & payment"}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => {
                      setEcomQty((q) => Math.max(1, q - 1));
                      setEcomCheckedOut(false);
                    }}
                    className="btn-3d-chip flex h-8 w-8 items-center justify-center bg-[var(--bg)] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="inline-flex items-center gap-1 px-2 font-mono text-sm font-bold text-[var(--text)]">
                    <ShoppingBag className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{ecomQty}</span>
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => {
                      setEcomQty((q) => Math.min(9, q + 1));
                      setEcomCheckedOut(false);
                    }}
                    className="btn-3d-chip flex h-8 w-8 items-center justify-center bg-[var(--bg)] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {ECOM_PAYMENTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setEcomPay(p);
                        setEcomCheckedOut(false);
                      }}
                      className={`btn-3d-chip px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                        ecomPay === p
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                          : "bg-[var(--bg)] text-[var(--text)]"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
              <p className="text-sm font-bold text-[var(--text)]">
                {ecomQty}x Studio Essential ({activeEcomColor.en}, Size {ecomSize}) ·{" "}
                {ecomPay}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setEcomCheckedOut(true)}
                  className="btn-primary h-9 px-3.5 text-xs cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isHi ? "चेकआउट टेस्ट करें" : "Simulate Checkout"}</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Prateek, I tested the E-commerce demo (${ecomQty}x ${activeEcomColor.en}, Size ${ecomSize}, ${ecomPay}) and want an online store.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-9 px-3.5 text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{isHi ? "अपना स्टोर बनवाएं" : "Build Online Store"}</span>
                </a>
              </div>
              {ecomCheckedOut && (
                <p className="panel-swap mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isHi
                      ? "चेकआउट फ्लो तैयार! असली स्टोर में Razorpay/Cashfree UPI सीधे आपके बैंक से जुड़ता है।"
                      : "Checkout simulated! Live stores connect Razorpay/Cashfree UPI directly to your business bank account."}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        {/* 4. Mobile App Order Status & Push Alerts Flow */}
        {demoId === "mobile-app" && (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {(["orders", "home", "support"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setAppTab(t)}
                    className={`btn-3d-chip px-3 py-1 font-mono text-xs font-semibold capitalize cursor-pointer ${
                      appTab === t
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                        : "bg-[var(--bg)] text-[var(--text)]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setAppAlerts((prev) => !prev)}
                className={`btn-3d-chip inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  appAlerts
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                    : "bg-[var(--bg)] text-[var(--muted)]"
                }`}
              >
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{appAlerts ? "Push Alerts: ON" : "Push Alerts: OFF"}</span>
              </button>
            </div>

            {appTab === "orders" && (
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {isHi
                    ? "ऑर्डर स्टेटस स्टेप्स पर क्लिक करें:"
                    : "Click any live tracking step:"}
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {APP_STEPS.map((st, idx) => {
                    const done = idx <= appStep;
                    return (
                      <button
                        key={st.en}
                        type="button"
                        onClick={() => setAppStep(idx)}
                        className={`btn-3d-chip flex items-center gap-1.5 px-2.5 py-2 text-left text-xs font-semibold cursor-pointer ${
                          done
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                            : "bg-[var(--surface)] text-[var(--muted)]"
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{isHi ? st.hi : st.en}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-xs text-[var(--muted)]">
                  {appAlerts
                    ? isHi
                      ? `ग्राहक को नोटिफिकेशन: "आपका ऑर्डर अब ${APP_STEPS[appStep].hi}"`
                      : `Push preview: "Your order status updated to ${APP_STEPS[appStep].en}."`
                    : isHi
                      ? "पुश अलर्ट बंद हैं (ऊपर से ऑन कर सकते हैं)।"
                      : "Push alerts muted — toggle Push Alerts above to preview live notifications."}
                </p>
              </div>
            )}

            {appTab === "home" && (
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-xs text-[var(--text)]">
                <p className="font-bold">
                  {isHi ? "ऐप होम डैशबोर्ड" : "Customer App Home"}
                </p>
                <p className="mt-1 text-[var(--muted)]">
                  {isHi
                    ? "रिपीट बुकिंग, सेव्ड एड्रेस, और OTP लॉगिन — एक ही React Native / Flutter कोडबेस में Android व iOS।"
                    : "Includes one-tap repeat orders, saved delivery addresses, and OTP login across Android & iOS."}
                </p>
              </div>
            )}

            {appTab === "support" && (
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-xs text-[var(--text)]">
                <p className="font-bold">
                  {isHi ? "इन-ऐप सपोर्ट व व्हाट्सऐप" : "In-App Support & WhatsApp"}
                </p>
                <p className="mt-1 text-[var(--muted)]">
                  {isHi
                    ? "कस्टमर्स सीधे ऐप से ऑर्डर-लिंक्ड क्वेरी या WhatsApp चैट शुरू कर सकते हैं।"
                    : "Customers start order-linked support tickets or direct WhatsApp messages without re-typing details."}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <a
                href={buildWhatsAppUrl(
                  "Hello Prateek, I tested the Mobile App interactive demo and want to discuss an Android/iOS app."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary h-9 px-3.5 text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? "मोबाइल ऐप डिस्कस करें" : "Discuss Mobile App"}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
