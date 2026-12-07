import React from "react";
import { FAQ_ITEMS } from "@/lib/site-config";

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="no-print border-t border-slate-200/80 bg-slate-50/70 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Why marksgensite?
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Built for schools, colleges, tutors, and coaching centers that need
              clean, accurate, print-ready marksheets without complex software.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-slate-600">
              <li>• Instant percentage, GPA &amp; grade calculation</li>
              <li>• Three distinct formal &amp; modern templates</li>
              <li>• Custom institute logo &amp; signatory support</li>
              <li>• Vector-crisp A4 PDF export via browser print</li>
            </ul>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Frequently Asked Questions
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.question}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <dt className="text-sm font-semibold text-slate-900">
                    {item.question}
                  </dt>
                  <dd className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
