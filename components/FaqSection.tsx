'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import JsonLd from './JsonLd';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'Are all games on PlayGemo completely free to play?',
    answer:
      'Yes, 100% free! Every game in the PlayGemo catalogue is free to access without any subscriptions, paywalls, or hidden charges. You can jump directly into any game instantly.',
  },
  {
    question: 'Do I need to download or install games to play?',
    answer:
      'No downloads or installations are ever required. All titles are powered by modern HTML5 and WebGL web standards, enabling smooth, instant gameplay directly within your web browser on desktop, tablet, and mobile devices.',
  },
  {
    question: 'Can I play these games on my smartphone or tablet?',
    answer:
      'Yes! PlayGemo is fully mobile-responsive. Most games automatically detect touchscreen devices and provide intuitive on-screen touch controls, while desktop players enjoy keyboard and mouse precision.',
  },
  {
    question: 'How often are new games added to the catalog?',
    answer:
      'We regularly synchronize with official GameMonetize partner distribution feeds, bringing you fresh releases across racing, 3D simulations, action shooters, and puzzle games on a weekly basis.',
  },
  {
    question: 'Is PlayGemo safe and suitable for kids and families?',
    answer:
      'Yes. All games are vetted from authorized game publishing networks and checked for security, privacy compliance, and family-friendly entertainment. No personal account or personal data collection is required.',
  },
  {
    question: 'Will my high scores or game progress be saved?',
    answer:
      'Most HTML5 games automatically save your unlocked levels, achievements, and high scores locally in your web browser storage (IndexedDB/LocalStorage) so you can resume playing anytime.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section aria-labelledby="faq-heading" className="space-y-6 pt-16 border-t border-black/10 dark:border-white/10">
      <JsonLd data={faqSchema} />

      <div className="max-w-3xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16A34A]/10 dark:bg-[#58F287]/10 text-[#16A34A] dark:text-[#58F287] text-xs font-bold uppercase tracking-wider border border-[#16A34A]/25 dark:border-[#58F287]/25">
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 id="faq-heading" className="text-2xl sm:text-3xl font-black text-[#080B09] dark:text-[#F5F8F5] tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-sm text-[#4A5D52] dark:text-[#8E9E94]">
          Everything you need to know about playing free browser games on PlayGemo.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-3 pt-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-[14px] transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-[#E9F0EA] dark:bg-[#151D18] border border-[#16A34A] dark:border-[#58F287] shadow-lg shadow-[#16A34A]/10 dark:shadow-[#58F287]/10'
                  : 'bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <h3 className="font-bold text-sm sm:text-base text-[#080B09] dark:text-[#F5F8F5] flex items-center gap-3">
                  <span className="text-[#16A34A] dark:text-[#58F287] font-mono text-xs">0{idx + 1}.</span>
                  <span>{faq.question}</span>
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-[#4A5D52] dark:text-[#8E9E94] transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'transform rotate-180 text-[#16A34A] dark:text-[#58F287]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#35463D] dark:text-[#B6C4BA] leading-relaxed border-t border-black/[0.06] dark:border-white/[0.06]">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
