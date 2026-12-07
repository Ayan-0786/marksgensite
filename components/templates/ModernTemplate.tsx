"use client";

import React from "react";
import type { CalculatedMarksheet, MarksheetData } from "@/lib/marksheet-types";
import { InstituteEmblem } from "./InstituteEmblem";

interface TemplateProps {
  data: MarksheetData;
  calculated: CalculatedMarksheet;
}

export function ModernTemplate({ data, calculated }: TemplateProps) {
  const { institute, student, remarks } = data;

  return (
    <div className="marksheet-sheet w-full bg-white text-slate-900 rounded-xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      {/* Top accent bar */}
      <div className="h-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500" />

      <div className="p-6 sm:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <InstituteEmblem
              logoDataUrl={institute.logoDataUrl}
              instituteName={institute.name}
              variant="modern"
            />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                {institute.name || "Institute / School Name"}
              </h2>
              {institute.subtitle && (
                <p className="text-xs text-slate-500 mt-0.5">
                  {institute.subtitle}
                </p>
              )}
              {institute.address && (
                <p className="text-xs text-slate-400 mt-0.5">
                  {institute.address}
                </p>
              )}
            </div>
          </div>

          <div className="sm:text-right shrink-0">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
              Academic Transcript
            </span>
            <p className="text-xs font-medium text-slate-700 mt-1.5">
              {institute.examName || "Annual Examination"}
            </p>
            <p className="text-xs text-slate-500">
              Session: {institute.academicSession || "2025 - 2026"}
            </p>
          </div>
        </header>

        {/* Student Info Card */}
        <section className="mt-5 rounded-lg bg-slate-50/80 border border-slate-200/80 p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Student Name
            </span>
            <span className="font-semibold text-slate-900 text-sm mt-0.5 block">
              {student.name || "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Roll Number
            </span>
            <span className="font-semibold text-slate-900 font-mono text-sm mt-0.5 block">
              {student.rollNumber || "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Class &amp; Section
            </span>
            <span className="font-semibold text-slate-900 mt-0.5 block">
              {student.className || "—"}
              {student.section ? ` • ${student.section}` : ""}
            </span>
          </div>
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Registration No
            </span>
            <span className="font-semibold text-slate-900 font-mono mt-0.5 block">
              {student.registrationNo || "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Father&apos;s Name
            </span>
            <span className="font-medium text-slate-800 mt-0.5 block">
              {student.fatherName || "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Mother&apos;s Name
            </span>
            <span className="font-medium text-slate-800 mt-0.5 block">
              {student.motherName || "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Date of Birth
            </span>
            <span className="font-medium text-slate-800 mt-0.5 block">
              {student.dateOfBirth || "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold block">
              Issue Date
            </span>
            <span className="font-medium text-slate-800 mt-0.5 block">
              {institute.issueDate || "—"}
            </span>
          </div>
        </section>

        {/* Stat Pills */}
        <section className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-lg border border-slate-200 p-3">
            <span className="text-[11px] font-medium text-slate-500 block">
              Total Score
            </span>
            <span className="text-lg font-bold text-slate-900 font-mono">
              {calculated.totalObtainedMarks}
              <span className="text-xs font-normal text-slate-400">
                /{calculated.totalFullMarks}
              </span>
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            <span className="text-[11px] font-medium text-slate-500 block">
              Percentage
            </span>
            <span className="text-lg font-bold text-indigo-600">
              {calculated.percentage}%
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            <span className="text-[11px] font-medium text-slate-500 block">
              Grade / GPA
            </span>
            <span className="text-lg font-bold text-slate-900">
              {calculated.overallGrade}{" "}
              <span className="text-xs font-normal text-slate-400">
                ({calculated.gpa})
              </span>
            </span>
          </div>
          <div
            className={`rounded-lg border p-3 ${
              calculated.passedAll
                ? "border-emerald-200 bg-emerald-50/60"
                : "border-red-200 bg-red-50/60"
            }`}
          >
            <span className="text-[11px] font-medium text-slate-500 block">
              Result Status
            </span>
            <span
              className={`text-sm font-bold tracking-wide ${
                calculated.passedAll ? "text-emerald-700" : "text-red-700"
              }`}
            >
              {calculated.resultStatus}
            </span>
          </div>
        </section>

        {/* Subjects Table */}
        <section className="mt-5 overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200 text-slate-500 text-[11px] uppercase tracking-wider">
                <th className="py-2.5 pr-3 text-left font-semibold">Code</th>
                <th className="py-2.5 px-3 text-left font-semibold">Subject</th>
                <th className="py-2.5 px-3 text-center font-semibold">Max</th>
                <th className="py-2.5 px-3 text-center font-semibold">Pass</th>
                <th className="py-2.5 px-3 text-center font-semibold">
                  Obtained
                </th>
                <th className="py-2.5 pl-3 text-right font-semibold">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {calculated.subjects.map((subj) => (
                <tr key={subj.id}>
                  <td className="py-2.5 pr-3 font-mono text-xs text-slate-400">
                    {subj.code || "—"}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-slate-800">
                    {subj.name || "Untitled Subject"}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-500">
                    {subj.fullMarks}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-400">
                    {subj.passMarks}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-center font-mono font-semibold ${
                      subj.passed ? "text-slate-900" : "text-red-600"
                    }`}
                  >
                    {subj.obtainedMarks}
                  </td>
                  <td className="py-2.5 pl-3 text-right">
                    <span
                      className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-xs font-semibold ${
                        subj.passed
                          ? "bg-slate-100 text-slate-800"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {subj.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {remarks && (
          <div className="mt-4 rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">Remarks: </span>
            {remarks}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-8 pt-5 border-t border-slate-200 flex items-end justify-between text-xs text-slate-500">
          <div>
            <p className="font-mono text-[10px] text-slate-400">
              Generated digitally • Official Academic Record
            </p>
          </div>
          <div className="text-center min-w-[160px]">
            <div className="h-8" />
            <div className="border-t border-slate-300 pt-1.5 font-semibold text-slate-800">
              {institute.signatoryTitle || "Principal"}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
