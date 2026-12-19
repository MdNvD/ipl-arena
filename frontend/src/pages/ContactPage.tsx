import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact"
          subtitle="Have feedback on the design, animations, or architecture? Send a note below."
        />

        <div className="grid gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="arena-card rounded-2xl p-6">
              <Mail className="h-5 w-5 text-[#00D4FF]" />
              <h3 className="mt-3 font-display text-lg font-bold text-white">Portfolio Inquiries</h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">contact@ipl-arena.demo</p>
            </div>
            <div className="arena-card rounded-2xl p-6">
              <MapPin className="h-5 w-5 text-[#FBBF24]" />
              <h3 className="mt-3 font-display text-lg font-bold text-white">Location</h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">India · Remote Worldwide</p>
            </div>
          </div>

          <div className="arena-card rounded-3xl p-6 sm:p-8 md:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-400" />
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Message Received (Demo)
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[#9CA3AF]">
                  Thanks for reaching out! Form persistence will be wired to the Express API in
                  Phase 5.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-white/15 px-6 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-white"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-4 py-3 text-sm text-white outline-none focus:border-[#00D4FF]/60"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-4 py-3 text-sm text-white outline-none focus:border-[#00D4FF]/60"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share your message..."
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-4 py-3 text-sm text-white outline-none focus:border-[#00D4FF]/60"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] px-6 py-3.5 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-[#080B14] transition hover:opacity-95"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
