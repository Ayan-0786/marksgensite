"use client";

import React from "react";
import type { CalculatedMarksheet, MarksheetData } from "@/lib/marksheet-types";
import { InstituteEmblem } from "./InstituteEmblem";

interface TemplateProps {
  data: MarksheetData;
  calculated: CalculatedMarksheet;
}

export function ExecutiveTemplate({ data, calculated }: TemplateProps) {
  const { institute, student, remarks } = data;

  return (
    <div className="marksheet-sheet w-full bg-white text-slate-900 border-2 border-[#1b2a4a] shadow-sm overflow-hidden">
      {/* Navy & Gold Header */}
      <header className="bg-[#1b2a4a] text-white px-6 sm:px-8 py-6 border-b-4 border-[#c59b27]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-white/95 rounded-lg p-1.5">
              <InstituteEmblem
                logoDataUrl={institute.logoDataUrl}
                instituteName={institute.name}
                variant="executive"
              />
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-serif font-bold tracking-wide text-white">
                {institute.name || "Institute / School Name"}
              </h2>
              {institute.subtitle && (
                <p className="text-xs text-amber-200/90 mt-0.5">
                  {institute.subtitle}
                </p>
              )}
              {institute.address && (
                <p className="text-xs text-slate-300 mt-0.5">
                  {institute.address}
                </p>
              )}
            </div>
          </div>
          <div className="sm:text-right border-l-2 sm:border-l-0 border-[#c59b27] pl-3 sm:pl-0">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#e6c667] font-semibold">
              Official Marksheet
            </p>
            <p className="text-xs sm:text-sm font-medium text-white mt-1">
              {institute.examName || "Annual Examination"}
            </p>
            <p className="text-xs text-slate-300">
              {institute.academicSession || "2025 - 2026"}
            </p>
          </div>
        </div>
      </header>

      <div className="p-6 sm:p-8 font-sans">
        {/* Student Metadata */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm border border-slate-200 rounded-md p-4 bg-[#fafbfc]">
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Candidate Name</span>
            <span className="font-bold text-[#1b2a4a] text-right">
              {student.name || "—"}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Roll Number</span>
            <span className="font-bold font-mono text-[#1b2a4a] text-right">
              {student.rollNumber || "—"}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Program / Class</span>
            <span className="font-semibold text-slate-800 text-right">
              {student.className || "—"}
              {student.section ? ` - ${student.section}` : ""}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Registration ID</span>
            <span className="font-semibold font-mono text-slate-800 text-right">
              {student.registrationNo || "—"}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Father&apos;s Name</span>
            <span className="font-medium text-slate-800 text-right">
              {student.fatherName || "—"}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Mother&apos;s Name</span>
            <span className="font-medium text-slate-800 text-right">
              {student.motherName || "—"}
            </span>
          </div>
          {student.dateOfBirth && (
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Date of Birth</span>
              <span className="font-medium text-slate-800 text-right">
                {student.dateOfBirth}
              </span>
            </div>
          )}
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Date of Issue</span>
            <span className="font-medium text-slate-800 text-right">
              {institute.issueDate || "—"}
            </span>
          </div>
        </section>

        {/* Marks Table */}
        <section className="mt-5 overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border-collapse border border-slate-300">
            <thead>
              <tr className="bg-[#1b2a4a] text-white text-xs uppercase tracking-wider">
                <th className="border border-[#1b2a4a] px-3 py-2.5 text-left">
                  Code
                </th>
                <th className="border border-[#1b2a4a] px-3 py-2.5 text-left">
                  Subject Title
                </th>
                <th className="border border-[#1b2a4a] px-3 py-2.5 text-center">
                  Full Marks
                </th>
                <th className="border border-[#1b2a4a] px-3 py-2.5 text-center">
                  Pass Marks
                </th>
                <th className="border border-[#1b2a4a] px-3 py-2.5 text-center">
                  Marks Obtained
                </th>
                <th className="border border-[#1b2a4a] px-3 py-2.5 text-center">
                  Grade
                </th>
              </tr>
            </thead>
            <tbody>
              {calculated.subjects.map((subj, idx) => (
                <tr
                  key={subj.id}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}
                >
                  <td className="border border-slate-300 px-3 py-2 font-mono text-xs text-slate-500">
                    {subj.code || "—"}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-medium text-slate-900">
                    {subj.name || "Untitled Subject"}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 text-center font-mono">
                    {subj.fullMarks}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 text-center font-mono text-slate-500">
                    {subj.passMarks}
                  </td>
                  <td
                    className={`border border-slate-300 px-3 py-2 text-center font-mono font-bold ${
                      subj.passed ? "text-[#1b2a4a]" : "text-red-700"
                    }`}
                  >
                    {subj.obtainedMarks}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 text-center font-semibold text-[#1b2a4a]">
                    {subj.grade}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-amber-50/70 font-bold text-[#1b2a4a]">
                <td
                  colSpan={2}
                  className="border border-slate-300 px-3 py-2.5 text-right uppercase text-xs tracking-wider"
                >
                  Aggregate Total
                </td>
                <td className="border border-slate-300 px-3 py-2.5 text-center font-mono">
                  {calculated.totalFullMarks}
                </td>
                <td className="border border-slate-300 px-3 py-2.5 text-center">
                  —
                </td>
                <td className="border border-slate-300 px-3 py-2.5 text-center font-mono">
                  {calculated.totalObtainedMarks}
                </td>
                <td className="border border-slate-300 px-3 py-2.5 text-center">
                  {calculated.overallGrade}
                </td>
              </tr>
            </tfoot>
          </table>
        </section>

        {/* Gold-bordered Executive Summary */}
        <section className="mt-5 border-2 border-[#c59b27]/60 bg-[#fffdf7] rounded-md p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
          <div>
            <span className="text-slate-500 uppercase text-[10px] tracking-wider block">
              Percentage
            </span>
            <span className="text-base font-bold text-[#1b2a4a]">
              {calculated.percentage}%
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase text-[10px] tracking-wider block">
              Grade Point Avg
            </span>
            <span className="text-base font-bold text-[#1b2a4a]">
              {calculated.gpa}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase text-[10px] tracking-wider block">
              Final Grade
            </span>
            <span className="text-base font-bold text-[#1b2a4a]">
              {calculated.overallGrade}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase text-[10px] tracking-wider block">
              Standing
            </span>
            <span
              className={`text-sm font-bold ${
                calculated.passedAll ? "text-emerald-700" : "text-red-700"
              }`}
            >
              {calculated.resultStatus}
            </span>
          </div>
        </section>

        {remarks && (
          <p className="mt-4 text-xs text-slate-700">
            <span className="font-semibold text-[#1b2a4a]">Remarks: </span>
            {remarks}
          </p>
        )}

        {/* Signatures & Seal */}
        <footer className="mt-10 pt-4 flex items-end justify-between gap-4 text-xs text-slate-700">
          <div className="text-center min-w-[130px]">
            <div className="border-t border-slate-400 pt-1.5">
              Controller of Examinations
            </div>
          </div>
          <div className="hidden sm:flex flex-col items-center">
            <div className="h-12 w-12 rounded-full border-2 border-dashed border-[#c59b27] flex items-center justify-center text-[9px] font-bold uppercase tracking-wider text-[#9c7818]">
              Seal
            </div>
          </div>
          <div className="text-center min-w-[150px]">
            <div className="border-t border-slate-400 pt-1.5 font-semibold text-[#1b2a4a]">
              {institute.signatoryTitle || "Principal"}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
