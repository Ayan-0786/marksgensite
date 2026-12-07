import React from "react";
import { ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="no-print mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>
          &copy; 2026{" "}
          <span className="font-semibold text-slate-800">
            {SITE_CONFIG.name}
          </span>
          . Free Online Marksheet Generator.
        </p>

        <a
          href={SITE_CONFIG.portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 transition"
        >
          <span>Made by {SITE_CONFIG.creator}</span>
          <ExternalLink className="h-3 w-3 text-slate-400" />
        </a>
      </div>
    </footer>
  );
}
