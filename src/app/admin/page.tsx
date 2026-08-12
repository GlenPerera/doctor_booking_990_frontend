"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  LogOut,
  Calendar,
  Check,
  X,
  ArrowLeft,
} from "lucide-react";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [adminError, setAdminError] = useState("");

  // Queue State
  const [adminDate, setAdminDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [queue, setQueue] = useState<any[]>([]);
  const [queueLoading, setQueueLoading] = useState(false);

  // Fetch Queue
  const fetchQueue = async (selectedDate: string) => {
    setQueueLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/queue/${selectedDate}`,
      );
      setQueue(response.data);
    } catch (err) {
      console.error("Fetch queue error:", err);
    } finally {
      setQueueLoading(false);
    }
  };

  // Real-Time EventSource Listener for Admin
  useEffect(() => {
    if (isLoggedIn) {
      fetchQueue(adminDate);

      // Connect to Real-Time Server-Sent Events (SSE) Stream
      const eventSource = new EventSource(
        `http://localhost:5000/api/admin/realtime-queue/${adminDate}`,
      );

      eventSource.onmessage = (event) => {
        const newBooking = JSON.parse(event.data);
        setQueue((prevQueue) => [...prevQueue, newBooking]);
      };

      return () => {
        eventSource.close();
      };
    }
  }, [isLoggedIn, adminDate]);

  // Handle Login
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");
    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        username: adminUser,
        password: adminPass,
      });
      if (res.data.success) {
        setIsLoggedIn(true);
      }
    } catch (err: any) {
      setAdminError(
        err.response?.data?.error || "Invalid username or password",
      );
    }
  };

  // Handle Status Updates (Complete / Cancel)
  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await axios.patch(`http://localhost:5000/api/admin/update-status/${id}`, {
        status,
      });
      fetchQueue(adminDate);
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-200 text-sm font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Patient Form</span>
          </Link>

          <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-200">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-bold text-slate-800">
              Doctor Portal
            </span>
          </div>
        </div>

        {/* LOGIN FORM */}
        {!isLoggedIn ? (
          <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md border border-slate-200 p-8">
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="text-center mb-6">
                <Lock className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <h1 className="text-2xl font-black text-slate-800">
                  Doctor Admin Login
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Sign in to manage the live queue
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-slate-800 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-slate-800 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {adminError && (
                <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-xl text-center font-medium border border-red-200">
                  {adminError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition shadow-lg shadow-slate-800/20"
              >
                Sign In
              </button>
            </form>
          </div>
        ) : (
          /* FULL-SCREEN REAL-TIME DASHBOARD */
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 space-y-6">
            {/* Dashboard Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h1 className="text-2xl font-black text-slate-800">
                  Live Queue Dashboard
                </h1>
                <p className="text-xs text-slate-500">
                  Real-time patient updates for selected date
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-slate-50 border border-slate-300 px-3 py-1.5 rounded-xl">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <input
                    type="date"
                    value={adminDate}
                    onChange={(e) => setAdminDate(e.target.value)}
                    className="bg-transparent text-sm text-slate-800 font-bold focus:outline-none"
                  />
                </div>

                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  <span className="w-2 h-2 mr-2 bg-emerald-500 rounded-full animate-ping"></span>
                  Real-Time Active
                </span>

                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Queue List */}
            {queueLoading ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                Loading patient bookings...
              </div>
            ) : queue.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                No bookings found for {adminDate}.
              </div>
            ) : (
              <div className="space-y-3">
                {queue.map((patient) => (
                  <div
                    key={patient.id}
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition ${
                      patient.status === "completed"
                        ? "bg-emerald-50/60 border-emerald-200 opacity-60"
                        : patient.status === "cancelled"
                          ? "bg-red-50/60 border-red-200 opacity-50 line-through"
                          : "bg-white border-slate-200 shadow-sm hover:border-blue-300"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <span className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/20">
                        #{patient.token_number}
                      </span>
                      <div>
                        <div className="font-bold text-slate-800 text-base">
                          {patient.patient_name}{" "}
                          <span className="text-xs font-semibold text-slate-500">
                            (Age: {patient.patient_age || "N/A"})
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Patient Mob:{" "}
                          <strong className="text-slate-700">
                            {patient.patient_phone}
                          </strong>
                          {patient.booking_type === "other" &&
                            patient.booker_phone && (
                              <span className="ml-2 text-amber-700 font-semibold">
                                | Booker Mob: {patient.booker_phone}
                              </span>
                            )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    {patient.status === "confirmed" && (
                      <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                        <button
                          onClick={() =>
                            handleUpdateStatus(patient.id, "completed")
                          }
                          className="px-3 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition flex items-center space-x-1 shadow-sm"
                        >
                          <Check className="w-4 h-4" />
                          <span>Mark Complete</span>
                        </button>
                        <button
                          onClick={() =>
                            handleUpdateStatus(patient.id, "cancelled")
                          }
                          className="px-3 py-2 bg-red-100 text-red-700 text-xs font-bold rounded-xl hover:bg-red-200 transition flex items-center space-x-1"
                        >
                          <X className="w-4 h-4" />
                          <span>Cancel</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
