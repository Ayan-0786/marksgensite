"use client";

import React from "react";
import type { CalculatedMarksheet, MarksheetData } from "@/lib/marksheet-types";
import { InstituteEmblem } from "./InstituteEmblem";

interface TemplateProps {
  data: MarksheetData;
  calculated: CalculatedMarksheet;
}

export function ClassicTemplate({ data, calculated }: TemplateProps) {
  const { institute, student, remarks } = data;

  return (
    <div className="marksheet-sheet relative w-full bg-[#fffdf8] text-slate-900 p-6 sm:p-8 border-[6px] border-double border-slate-800 shadow-sm font-serif">
      {/* Inner decorative frame */}
      <div className="border border-slate-400 p-5 sm:p-7 relative">
        {/* Subtle watermark */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.035] select-none overflow-hidden"
          aria-hidden="true"
        >
          <span className="text-5xl sm:text-6xl font-bold tracking-widest uppercase -rotate-24 text-slate-900 text-center">
            {institute.name || "OFFICIAL TRANSCRIPT"}
          </span>
        </div>

        {/* Header */}
        <header className="relative z-10 flex flex-col items-center text-center border-b-2 border-slate-800 pb-4">
          <div className="flex items-center justify-center gap-4 mb-2">
            <InstituteEmblem
              logoDataUrl={institute.logoDataUrl}
              instituteName={institute.name}
              variant="classic"
            />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-wide uppercase text-slate-900">
            {institute.name || "Institute / School Name"}
          </h2>
          {institute.subtitle && (
            <p className="text-xs sm:text-sm text-slate-600 mt-1 italic">
              {institute.subtitle}
            </p>
          )}
          {institute.address && (
            <p className="text-xs text-slate-500 mt-0.5">{institute.address}</p>
          )}
          <div className="mt-3 inline-block border border-slate-800 bg-slate-900 text-white px-4 py-1 text-xs font-sans font-semibold tracking-[0.2em] uppercase">
            Statement of Marks
          </div>
          <p className="text-xs sm:text-sm font-sans font-medium text-slate-700 mt-2">
            {institute.examName || "Annual Examination"} • Session{" "}
            {institute.academicSession || "2025 - 2026"}
          </p>
        </header>

        {/* Student Details */}
        <section className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 py-4 border-b border-slate-300 text-xs sm:text-sm font-sans">
          <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
            <span className="text-slate-500 font-medium">Student Name:</span>
            <span className="font-semibold text-slate-900">
              {student.name || "—"}
            </span>
          </div>
          <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
            <span className="text-slate-500 font-medium">Roll Number:</span>
            <span className="font-semibold text-slate-900 font-mono">
              {student.rollNumber || "—"}
            </span>
          </div>
          <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
            <span className="text-slate-500 font-medium">Class / Course:</span>
            <span className="font-semibold text-slate-900">
              {student.className || "—"}
              {student.section ? ` (${student.section})` : ""}
            </span>
          </div>
          <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
            <span className="text-slate-500 font-medium">Registration No:</span>
            <span className="font-semibold text-slate-900 font-mono">
              {student.registrationNo || "—"}
            </span>
          </div>
          <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
            <span className="text-slate-500 font-medium">Father&apos;s Name:</span>
            <span className="font-semibold text-slate-900">
              {student.fatherName || "—"}
            </span>
          </div>
          <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
            <span className="text-slate-500 font-medium">Mother&apos;s Name:</span>
            <span className="font-semibold text-slate-900">
              {student.motherName || "—"}
            </span>
          </div>
          {student.dateOfBirth && (
            <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
              <span className="text-slate-500 font-medium">Date of Birth:</span>
              <span className="font-semibold text-slate-900">
                {student.dateOfBirth}
              </span>
            </div>
          )}
          <div className="flex justify-between border-b border-dotted border-slate-300 pb-1">
            <span className="text-slate-500 font-medium">Date of Issue:</span>
            <span className="font-semibold text-slate-900">
              {institute.issueDate || "—"}
            </span>
          </div>
        </section>

        {/* Marks Table */}
        <section className="relative z-10 mt-4 overflow-x-auto font-sans">
          <table className="w-full border-collapse border border-slate-800 text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-900">
                <th className="border border-slate-800 px-2.5 py-2 text-left font-semibold">
                  Code
                </th>
                <th className="border border-slate-800 px-2.5 py-2 text-left font-semibold">
                  Subject
                </th>
                <th className="border border-slate-800 px-2.5 py-2 text-center font-semibold">
                  Full Marks
                </th>
                <th className="border border-slate-800 px-2.5 py-2 text-center font-semibold">
                  Pass Marks
                </th>
                <th className="border border-slate-800 px-2.5 py-2 text-center font-semibold">
                  Obtained
                </th>
                <th className="border border-slate-800 px-2.5 py-2 text-center font-semibold">
                  Grade
                </th>
              </tr>
            </thead>
            <tbody>
              {calculated.subjects.map((subj) => (
                <tr key={subj.id} className="hover:bg-slate-50/70">
                  <td className="border border-slate-400 px-2.5 py-2 font-mono text-xs text-slate-600">
                    {subj.code || "—"}
                  </td>
                  <td className="border border-slate-400 px-2.5 py-2 font-medium text-slate-900">
                    {subj.name || "Untitled Subject"}
                  </td>
                  <td className="border border-slate-400 px-2.5 py-2 text-center font-mono">
                    {subj.fullMarks}
                  </td>
                  <td className="border border-slate-400 px-2.5 py-2 text-center font-mono text-slate-600">
                    {subj.passMarks}
                  </td>
                  <td
                    className={`border border-slate-400 px-2.5 py-2 text-center font-mono font-semibold ${
                      subj.passed ? "text-slate-900" : "text-red-700"
                    }`}
                  >
                    {subj.obtainedMarks}
                  </td>
                  <td className="border border-slate-400 px-2.5 py-2 text-center font-semibold">
                    {subj.grade}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-100 font-bold text-slate-900">
                <td
                  colSpan={2}
                  className="border border-slate-800 px-2.5 py-2 text-right uppercase text-xs tracking-wider"
                >
                  Grand Total
                </td>
                <td className="border border-slate-800 px-2.5 py-2 text-center font-mono">
                  {calculated.totalFullMarks}
                </td>
                <td className="border border-slate-800 px-2.5 py-2 text-center">
                  —
                </td>
                <td className="border border-slate-800 px-2.5 py-2 text-center font-mono">
                  {calculated.totalObtainedMarks}
                </td>
                <td className="border border-slate-800 px-2.5 py-2 text-center">
                  {calculated.overallGrade}
                </td>
              </tr>
            </tfoot>
          </table>
        </section>

        {/* Summary Strip */}
        <section className="relative z-10 mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-300 p-3 font-sans text-xs">
          <div>
            <span className="text-slate-500 block">Percentage</span>
            <span className="text-sm font-bold text-slate-900">
              {calculated.percentage}%
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">GPA (10-pt)</span>
            <span className="text-sm font-bold text-slate-900">
              {calculated.gpa}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Overall Grade</span>
            <span className="text-sm font-bold text-slate-900">
              {calculated.overallGrade}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Result</span>
            <span
              className={`text-sm font-bold ${
                calculated.passedAll ? "text-emerald-800" : "text-red-700"
              }`}
            >
              {calculated.resultStatus}
            </span>
          </div>
        </section>

        {remarks && (
          <p className="relative z-10 mt-3 text-xs font-sans text-slate-700 italic border-l-2 border-slate-400 pl-3">
            <span className="font-semibold not-italic text-slate-900">
              Remarks:{" "}
            </span>
            {remarks}
          </p>
        )}

        {/* Signatures */}
        <footer className="relative z-10 mt-10 pt-4 grid grid-cols-3 gap-4 text-center font-sans text-xs text-slate-700">
          <div>
            <div className="border-t border-slate-500 pt-1.5 mx-2">
              Class Teacher
            </div>
          </div>
          <div>
            <div className="border-t border-slate-500 pt-1.5 mx-2">
              Verified By
            </div>
          </div>
          <div>
            <div className="border-t border-slate-500 pt-1.5 mx-2 font-semibold text-slate-900">
              {institute.signatoryTitle || "Principal"}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
