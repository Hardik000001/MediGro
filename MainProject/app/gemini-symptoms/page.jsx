"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("");
  const [days, setDays] = useState("");
  const [additional, setAdditional] = useState("");
  const [loading, setLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptoms || !days) return;

    setLoading(true);
    setDiagnosis("");

    try {
      const res = await fetch("/api/symptom-checker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms, days, additional }),
      });

      const data = await res.json();
      if (data.error) setDiagnosis(data.error);
      else setDiagnosis(data.diagnosis);
    } catch (err) {
      console.error(err);
      setDiagnosis("Error: Could not fetch diagnosis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl bg-gray-900 text-white rounded-3xl shadow-2xl border border-emerald-600 overflow-hidden">
        <div className="p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">AI Symptom Checker</h1>
          <p className="text-gray-300 text-center mb-8">
            Enter your symptoms, duration, and any additional info for AI-based advice
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-medium">Symptoms</span>
              <textarea
                placeholder="Describe your symptoms..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="p-3 rounded-md border border-gray-700 bg-gray-800 placeholder-gray-400 text-white resize-none"
                rows={3}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-medium">Number of days</span>
              <input
                type="number"
                placeholder="How many days?"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="p-3 rounded-md border border-gray-700 bg-gray-800 placeholder-gray-400 text-white"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-medium">Additional Info (optional)</span>
              <textarea
                placeholder="Any other details..."
                value={additional}
                onChange={(e) => setAdditional(e.target.value)}
                className="p-3 rounded-md border border-gray-700 bg-gray-800 placeholder-gray-400 text-white resize-none"
                rows={2}
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="bg-emerald-600 hover:bg-emerald-700 transition-colors rounded-md py-3 text-white font-semibold disabled:opacity-50"
            >
              {loading ? "Checking..." : "Get Diagnosis"}
            </button>
          </form>

          {/* Animated Diagnosis Output */}
          <AnimatePresence>
            {diagnosis && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 bg-gray-800 p-5 rounded-xl border border-emerald-500 shadow-inner"
              >
                <h2 className="font-semibold text-lg mb-2">AI Diagnosis / Advice:</h2>
                <p className="whitespace-pre-wrap text-gray-200">{diagnosis}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
