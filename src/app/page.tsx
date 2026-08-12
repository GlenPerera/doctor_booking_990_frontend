"use client";

import React, { useState, useEffect } from "react";
import "../i18n";
import { useTranslation } from "react-i18next";
import axios from "axios";
import Link from "next/link";
import {
  Globe,
  User,
  Users,
  CheckCircle,
  AlertCircle,
  Phone,
  Calendar,
  Clock,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

export default function PatientBooking() {
  const { t, i18n } = useTranslation();

  // Patient Booking Form State
  const [bookingType, setBookingType] = useState<"self" | "other">("self");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [bookerPhone, setBookerPhone] = useState("");
  const [appointmentDate, setAppointmentDate] = useState(
    new Date().toISOString().split("T")[0],
  );

  const [loading, setLoading] = useState(false);
  const [confirmedToken, setConfirmedToken] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [countdown, setCountdown] = useState<number>(6);

  // Reset patient form helper
  const resetForm = () => {
    setConfirmedToken(null);
    setFirstName("");
    setLastName("");
    setAge("");
    setPatientPhone("");
    setBookerPhone("");
    setErrorMessage("");
    setCountdown(6);
  };

  // Auto-Reset Timer Effect for Patient View
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (confirmedToken !== null) {
      setCountdown(6);
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            resetForm();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [confirmedToken]);

  // Patient Booking Form Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setConfirmedToken(null);

    const fullPatientName = `${firstName.trim()} ${lastName.trim()}`;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/book-token",
        {
          patient_name: fullPatientName,
          patient_age: age,
          patient_phone: patientPhone,
          booker_phone: bookingType === "other" ? bookerPhone : patientPhone,
          booking_type: bookingType,
          appointment_date: appointmentDate,
        },
      );

      setConfirmedToken(response.data.booking.token_number);
    } catch (err: any) {
      setErrorMessage(err.response?.data?.error || t("errorMsg"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans">
      {/* Top Header with Title, Language Switcher, and Link to /admin */}
      <header className="max-w-md w-full mx-auto flex flex-col justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6 relative">
        {/* Link to Dedicated Admin Page */}
        <Link
          href="/admin"
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition"
          title="Doctor / Admin Portal"
        >
          <ShieldCheck className="w-5 h-5" />
        </Link>

        <div className="text-center mb-4 pr-6">
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            {t("title")}
          </h1>
          <p className="text-xs font-medium text-slate-500 mt-1">
            {t("subtitle")}
          </p>
        </div>

        {/* Trilingual Toggle Buttons */}
        <div className="flex items-center justify-center space-x-1.5 bg-slate-100 p-1.5 rounded-xl w-full">
          <Globe className="w-4 h-4 text-slate-400 ml-1 mr-1 flex-shrink-0" />
          <button
            onClick={() => i18n.changeLanguage("en")}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              i18n.language === "en"
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-600"
            }`}
          >
            English
          </button>
          <button
            onClick={() => i18n.changeLanguage("si")}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              i18n.language === "si"
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-600"
            }`}
          >
            සිංහල
          </button>
          <button
            onClick={() => i18n.changeLanguage("ta")}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              i18n.language === "ta"
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-600"
            }`}
          >
            தமிழ்
          </button>
        </div>
      </header>

      {/* Patient Booking Form View */}
      <main className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-md border border-slate-200 p-6">
        {confirmedToken ? (
          <div className="text-center py-6">
            <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
            <h2 className="text-2xl font-bold text-slate-800">
              {t("bookingSuccess")}
            </h2>
            <p className="text-sm text-slate-500 mt-1">{t("smsNotice")}</p>

            <div className="my-6 p-6 bg-blue-50 border-2 border-blue-200 rounded-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                {t("tokenNumber")}
              </span>
              <div className="text-6xl font-black text-blue-700 mt-2">
                #{confirmedToken}
              </div>
            </div>

            <div className="mb-6 flex items-center justify-center space-x-2 text-xs font-semibold text-slate-500 bg-slate-100 py-2 px-4 rounded-full w-max mx-auto">
              <Clock className="w-3.5 h-3.5 animate-spin text-blue-600" />
              <span>
                Resetting page in{" "}
                <strong className="text-blue-600">{countdown}s</strong>...
              </span>
            </div>

            <button
              onClick={resetForm}
              className="w-full py-3 bg-slate-800 text-white font-medium rounded-xl hover:bg-slate-900 transition flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Book Another Token Now</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-2">
                {t("bookFor")}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBookingType("self")}
                  className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition ${
                    bookingType === "self"
                      ? "bg-blue-50 border-blue-600 text-blue-700 font-semibold"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>{t("forSelf")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBookingType("other")}
                  className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition ${
                    bookingType === "other"
                      ? "bg-blue-50 border-blue-600 text-blue-700 font-semibold"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>{t("forOther")}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                {t("appointmentDate")} *
              </label>
              <div className="relative">
                <Calendar className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="date"
                  required
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  {t("patientFirstName")} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kamal"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  {t("patientLastName")} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Perera"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                {t("patientAge")} *
              </label>
              <input
                type="number"
                required
                min="1"
                max="120"
                placeholder="e.g. 54"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                {t("patientPhone")} *
              </label>
              <div className="relative">
                <Phone className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  required
                  placeholder="0771234567"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm"
                />
              </div>
            </div>

            {bookingType === "other" && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                <label className="block text-xs font-semibold text-amber-800 uppercase">
                  {t("bookerPhone")} *
                </label>
                <div className="relative">
                  <Phone className="w-5 h-5 text-amber-500 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="0719876543"
                    value={bookerPhone}
                    onChange={(e) => setBookerPhone(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 text-slate-800 text-sm"
                  />
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-2 text-red-600 text-xs font-medium">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-blue-600 text-white font-bold text-base rounded-xl hover:bg-blue-700 active:scale-[0.99] transition shadow-lg shadow-blue-500/25 disabled:opacity-50"
            >
              {loading ? "Processing..." : t("submitBtn")}
            </button>
          </form>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-8 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Doctor Appointment System. All rights
        reserved. <br></br>Designed and Developed by {"KAVION LABS"}
      </footer>
    </div>
  );
}
