"use client";

import React, { useState } from "react";
import { CheckCircle2, Info, CalendarDays, Clock, Users } from "lucide-react";

interface ReservationValues {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

type ReservationErrors = Partial<Record<keyof ReservationValues, string>>;

const TIME_SLOTS = [
  "12:30 PM",
  "1:30 PM",
  "2:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:30 PM",
];

const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "9+"];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function ReservationForm() {
  const [values, setValues] = useState<ReservationValues>({
    name: "",
    phone: "",
    date: "",
    time: "7:30 PM",
    guests: "2",
    message: "",
  });

  const [errors, setErrors] = useState<ReservationErrors>({});
  const [submittedData, setSubmittedData] = useState<
    (ReservationValues & { inquiryRef: string }) | null
  >(null);

  const validate = (data: ReservationValues): ReservationErrors => {
    const nextErrors: ReservationErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    const digitsOnly = data.phone.replace(/\D/g, "");
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!data.date) {
      nextErrors.date = "Please choose a preferred dining date.";
    } else if (data.date < getTodayIso()) {
      nextErrors.date = "Please select today or an upcoming date.";
    }

    if (!data.time) {
      nextErrors.time = "Please choose a preferred time slot.";
    }

    if (!data.guests) {
      nextErrors.guests = "Please select the number of guests.";
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof ReservationValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedData({
      ...values,
      name: values.name.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
      inquiryRef: `BB-INQ-${randomCode}`,
    });
  };

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[#344536]/20 bg-[#FAF7F1] p-6 shadow-sm sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#344536]" />
          <div>
            <span className="inline-block rounded-full bg-[#344536]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#344536]">
              Inquiry Recorded (Demo)
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#252723]">
              Thank you, {submittedData.name}!
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#252723]/75">
              Your table inquiry has been captured locally for demonstration
              purposes. Because this is a portfolio showcase without a live
              booking backend, no live table confirmation has been issued.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-3 rounded-2xl border border-[#252723]/10 bg-[#F4F0E7] p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#252723]/55">
              Reference ID
            </dt>
            <dd className="mt-0.5 font-display font-bold text-[#C8663D]">
              {submittedData.inquiryRef}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#252723]/55">
              Guests
            </dt>
            <dd className="mt-0.5 font-semibold text-[#252723]">
              {submittedData.guests}{" "}
              {submittedData.guests === "1" ? "Guest" : "Guests"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#252723]/55">
              Date &amp; Time
            </dt>
            <dd className="mt-0.5 font-semibold text-[#252723]">
              {submittedData.date} at {submittedData.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#252723]/55">
              Phone
            </dt>
            <dd className="mt-0.5 font-semibold text-[#252723]">
              {submittedData.phone}
            </dd>
          </div>
          {submittedData.message && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#252723]/55">
                Notes
              </dt>
              <dd className="mt-0.5 text-[#252723]/85">
                {submittedData.message}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setValues({
                name: "",
                phone: "",
                date: "",
                time: "7:30 PM",
                guests: "2",
                message: "",
              });
              setErrors({});
            }}
            className="rounded-full bg-[#344536] px-6 py-2.5 text-sm font-semibold text-[#F4F0E7] transition-colors hover:bg-[#253327]"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-[#252723]/10 bg-[#FAF7F1] p-6 shadow-sm sm:p-8"
    >
      <div className="flex items-start gap-2.5 rounded-2xl bg-[#344536]/8 px-4 py-3 text-xs leading-relaxed text-[#344536]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Reservation Inquiry (Demo):</strong> Submitting this form
          validates your request and previews your inquiry details. Live table
          confirmation is not connected in this portfolio demo.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="res-name"
            className="block text-sm font-semibold text-[#252723]"
          >
            Full Name <span className="text-[#C8663D]">*</span>
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Aarav Mehta"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "res-name-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[#252723]/15 bg-[#F4F0E7]/65 px-4 py-3 text-sm text-[#252723] placeholder:text-[#252723]/40 focus:border-[#344536] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#344536]/20"
          />
          {errors.name && (
            <p id="res-name-error" className="mt-1.5 text-xs font-medium text-[#C8663D]">
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="res-phone"
            className="block text-sm font-semibold text-[#252723]"
          >
            Phone Number <span className="text-[#C8663D]">*</span>
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98450 00000"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "res-phone-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[#252723]/15 bg-[#F4F0E7]/65 px-4 py-3 text-sm text-[#252723] placeholder:text-[#252723]/40 focus:border-[#344536] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#344536]/20"
          />
          {errors.phone && (
            <p id="res-phone-error" className="mt-1.5 text-xs font-medium text-[#C8663D]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {/* Date */}
        <div>
          <label
            htmlFor="res-date"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#252723]"
          >
            <CalendarDays className="h-4 w-4 text-[#C8663D]" />
            Date <span className="text-[#C8663D]">*</span>
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            value={values.date}
            onChange={(e) => handleChange("date", e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "res-date-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[#252723]/15 bg-[#F4F0E7]/65 px-3.5 py-3 text-sm text-[#252723] focus:border-[#344536] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#344536]/20"
          />
          {errors.date && (
            <p id="res-date-error" className="mt-1.5 text-xs font-medium text-[#C8663D]">
              {errors.date}
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor="res-time"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#252723]"
          >
            <Clock className="h-4 w-4 text-[#C8663D]" />
            Preferred Time <span className="text-[#C8663D]">*</span>
          </label>
          <select
            id="res-time"
            name="time"
            value={values.time}
            onChange={(e) => handleChange("time", e.target.value)}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "res-time-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[#252723]/15 bg-[#F4F0E7]/65 px-3.5 py-3 text-sm text-[#252723] focus:border-[#344536] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#344536]/20"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && (
            <p id="res-time-error" className="mt-1.5 text-xs font-medium text-[#C8663D]">
              {errors.time}
            </p>
          )}
        </div>

        {/* Number of Guests */}
        <div>
          <label
            htmlFor="res-guests"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#252723]"
          >
            <Users className="h-4 w-4 text-[#C8663D]" />
            Guests <span className="text-[#C8663D]">*</span>
          </label>
          <select
            id="res-guests"
            name="guests"
            value={values.guests}
            onChange={(e) => handleChange("guests", e.target.value)}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? "res-guests-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[#252723]/15 bg-[#F4F0E7]/65 px-3.5 py-3 text-sm text-[#252723] focus:border-[#344536] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#344536]/20"
          >
            {GUEST_OPTIONS.map((num) => (
              <option key={num} value={num}>
                {num} {num === "1" ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <p id="res-guests-error" className="mt-1.5 text-xs font-medium text-[#C8663D]">
              {errors.guests}
            </p>
          )}
        </div>
      </div>

      {/* Additional Message */}
      <div>
        <label
          htmlFor="res-message"
          className="block text-sm font-semibold text-[#252723]"
        >
          Additional Message{" "}
          <span className="font-normal text-[#252723]/55">(Optional)</span>
        </label>
        <textarea
          id="res-message"
          name="message"
          rows={3}
          placeholder="Allergies, birthday table, patio preference, or high chair..."
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#252723]/15 bg-[#F4F0E7]/65 px-4 py-3 text-sm text-[#252723] placeholder:text-[#252723]/40 focus:border-[#344536] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#344536]/20"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#C8663D] px-6 py-3.5 text-sm font-semibold text-[#F4F0E7] shadow-sm transition-colors hover:bg-[#B0542E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344536] focus-visible:ring-offset-2 sm:w-auto sm:px-8"
      >
        Send Reservation Inquiry
      </button>
    </form>
  );
}
