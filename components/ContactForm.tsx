'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate instant client confirmation
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-[#0c0d14] border border-[#02fe02]/40 text-center space-y-4">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#02fe02]/10 flex items-center justify-center text-[#02fe02]">
          <CheckCircle2 className="w-6 h-6 text-[#02fe02]" />
        </div>
        <h3 className="text-xl font-bold text-white">Thank You for Reaching Out!</h3>
        <p className="text-sm text-zinc-400 max-w-md mx-auto">
          Your message has been received by the PlayGemo support team. We review all inquiries and respond within 24 to 48 business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: 'general', message: '' });
          }}
          className="px-5 py-2 text-xs font-bold text-black bg-[#02fe02] hover:bg-[#00e500] rounded-xl transition-all"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="w-full px-4 py-2.5 rounded-xl bg-[#141520] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#02fe02] focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            className="w-full px-4 py-2.5 rounded-xl bg-[#141520] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#02fe02] focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
          Inquiry Type *
        </label>
        <select
          id="contact-subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl bg-[#141520] border border-zinc-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#02fe02] focus:border-transparent transition-all cursor-pointer"
        >
          <option value="general" className="bg-[#141520]">General Feedback / Player Support</option>
          <option value="developer" className="bg-[#141520]">Game Submission / Developer Partnership</option>
          <option value="advertising" className="bg-[#141520]">Advertising & Sponsorship</option>
          <option value="bug" className="bg-[#141520]">Report a Broken Game or Technical Bug</option>
          <option value="dmca" className="bg-[#141520]">Copyright / DMCA Notice</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
          Your Message *
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Please describe your question or issue in detail..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#141520] border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#02fe02] focus:border-transparent transition-all resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#02fe02] hover:bg-[#00e500] text-black font-black text-xs uppercase tracking-wider shadow-lg shadow-[#02fe02]/30 active:scale-95 transition-all disabled:opacity-50"
      >
        <Send className="w-4 h-4" />
        <span>{loading ? 'Sending Message...' : 'Submit Message'}</span>
      </button>
    </form>
  );
}

