"use client";

import React, { useMemo, useState } from "react";
import {
  Building2,
  GraduationCap,
  BookOpen,
  Plus,
  Trash2,
  Printer,
  RotateCcw,
  Sparkles,
  Upload,
  X,
  FileCheck2,
} from "lucide-react";
import type { MarksheetData, SubjectRow, TemplateId } from "@/lib/marksheet-types";
import {
  calculateMarksheet,
  EMPTY_MARKSHEET,
  SAMPLE_MARKSHEET,
} from "@/lib/marksheet-utils";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { ModernTemplate } from "./templates/ModernTemplate";
import { ExecutiveTemplate } from "./templates/ExecutiveTemplate";

type EditorTab = "institute" | "student" | "subjects";

const TEMPLATES: { id: TemplateId; label: string; desc: string }[] = [
  { id: "classic", label: "Classic Academic", desc: "Formal serif & double border" },
  { id: "modern", label: "Modern Minimal", desc: "Clean cards & crisp indigo" },
  { id: "executive", label: "Executive Prestige", desc: "Royal navy & gold crest" },
];

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15 transition";

const LABEL_CLASS = "block text-xs font-medium text-slate-600 mb-1";

export function MarksheetStudio() {
  const [data, setData] = useState<MarksheetData>(SAMPLE_MARKSHEET);
  const [template, setTemplate] = useState<TemplateId>("classic");
  const [activeTab, setActiveTab] = useState<EditorTab>("institute");

  const calculated = useMemo(() => calculateMarksheet(data), [data]);

  const updateInstitute = (
    field: keyof MarksheetData["institute"],
    value: string | null
  ) => {
    setData((prev) => ({
      ...prev,
      institute: { ...prev.institute, [field]: value },
    }));
  };

  const updateStudent = (
    field: keyof MarksheetData["student"],
    value: string
  ) => {
    setData((prev) => ({
      ...prev,
      student: { ...prev.student, [field]: value },
    }));
  };

  const updateSubject = (
    id: string,
    field: keyof SubjectRow,
    value: string | number
  ) => {
    setData((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.id === id ? { ...s, [field]: value } : s
      ),
    }));
  };

  const addSubject = () => {
    const nextIndex = data.subjects.length + 1;
    setData((prev) => ({
      ...prev,
      subjects: [
        ...prev.subjects,
        {
          id: `sub-${Date.now()}`,
          code: `SUB-${100 + nextIndex}`,
          name: "",
          fullMarks: 100,
          passMarks: 33,
          obtainedMarks: 0,
        },
      ],
    }));
  };

  const removeSubject = (id: string) => {
    if (data.subjects.length <= 1) return;
    setData((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s.id !== id),
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateInstitute("logoDataUrl", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full">
      {/* Top Studio Navbar (hidden when printing) */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                marksgensite
              </span>
              <span className="hidden sm:inline-block ml-2 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                3 Templates
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setData(SAMPLE_MARKSHEET)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Sample</span>
            </button>
            <button
              type="button"
              onClick={() => setData(EMPTY_MARKSHEET)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Intro (hidden when printing) */}
      <section className="no-print mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Create a Professional Marksheet in Seconds
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Enter your institute name, student details, and subject marks. Preview
            instantly across three print-ready templates and export as PDF — 100%
            private in your browser.
          </p>
        </div>
      </section>

      {/* Main Split Studio */}
      <section
        aria-label="Marksheet Generator Studio"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Form Editor (hidden when printing) */}
          <div className="no-print lg:col-span-5 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            {/* Tabs */}
            <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/70 p-1.5 gap-1">
              <button
                type="button"
                onClick={() => setActiveTab("institute")}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab === "institute"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>Institute</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("student")}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab === "student"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Student</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("subjects")}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab === "subjects"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Marks ({data.subjects.length})</span>
              </button>
            </div>

            <div className="p-5 space-y-4">
              {activeTab === "institute" && (
                <div className="space-y-3.5">
                  <div>
                    <label className={LABEL_CLASS}>Institute / School Name</label>
                    <input
                      type="text"
                      value={data.institute.name}
                      onChange={(e) => updateInstitute("name", e.target.value)}
                      placeholder="e.g. St. Xavier's Academy"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Affiliation / Subtitle (Optional)
                    </label>
                    <input
                      type="text"
                      value={data.institute.subtitle}
                      onChange={(e) =>
                        updateInstitute("subtitle", e.target.value)
                      }
                      placeholder="e.g. Affiliated to CBSE • Est. 1998"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Address / Location</label>
                    <input
                      type="text"
                      value={data.institute.address}
                      onChange={(e) =>
                        updateInstitute("address", e.target.value)
                      }
                      placeholder="e.g. 14 Academic Enclave, New Delhi"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Examination Name</label>
                      <input
                        type="text"
                        value={data.institute.examName}
                        onChange={(e) =>
                          updateInstitute("examName", e.target.value)
                        }
                        placeholder="Annual Examination"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Academic Session</label>
                      <input
                        type="text"
                        value={data.institute.academicSession}
                        onChange={(e) =>
                          updateInstitute("academicSession", e.target.value)
                        }
                        placeholder="2025 - 2026"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Issue Date</label>
                      <input
                        type="date"
                        value={data.institute.issueDate}
                        onChange={(e) =>
                          updateInstitute("issueDate", e.target.value)
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Signatory Title</label>
                      <input
                        type="text"
                        value={data.institute.signatoryTitle}
                        onChange={(e) =>
                          updateInstitute("signatoryTitle", e.target.value)
                        }
                        placeholder="Principal"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  {/* Logo Upload */}
                  <div>
                    <label className={LABEL_CLASS}>
                      Institute Logo (Optional)
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer transition">
                        <Upload className="h-3.5 w-3.5 text-slate-500" />
                        <span>
                          {data.institute.logoDataUrl
                            ? "Change Logo"
                            : "Upload Logo"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoUpload}
                          className="hidden"
                        />
                      </label>
                      {data.institute.logoDataUrl && (
                        <button
                          type="button"
                          onClick={() => updateInstitute("logoDataUrl", null)}
                          className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "student" && (
                <div className="space-y-3.5">
                  <div>
                    <label className={LABEL_CLASS}>Student Full Name</label>
                    <input
                      type="text"
                      value={data.student.name}
                      onChange={(e) => updateStudent("name", e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Roll Number</label>
                      <input
                        type="text"
                        value={data.student.rollNumber}
                        onChange={(e) =>
                          updateStudent("rollNumber", e.target.value)
                        }
                        placeholder="e.g. 2026-SCI-042"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Registration No.</label>
                      <input
                        type="text"
                        value={data.student.registrationNo}
                        onChange={(e) =>
                          updateStudent("registrationNo", e.target.value)
                        }
                        placeholder="e.g. REG/26/88412"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Class / Course</label>
                      <input
                        type="text"
                        value={data.student.className}
                        onChange={(e) =>
                          updateStudent("className", e.target.value)
                        }
                        placeholder="e.g. Grade XII (Science)"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Section</label>
                      <input
                        type="text"
                        value={data.student.section}
                        onChange={(e) =>
                          updateStudent("section", e.target.value)
                        }
                        placeholder="e.g. A"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Father&apos;s Name</label>
                      <input
                        type="text"
                        value={data.student.fatherName}
                        onChange={(e) =>
                          updateStudent("fatherName", e.target.value)
                        }
                        placeholder="Father's name"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Mother&apos;s Name</label>
                      <input
                        type="text"
                        value={data.student.motherName}
                        onChange={(e) =>
                          updateStudent("motherName", e.target.value)
                        }
                        placeholder="Mother's name"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Date of Birth (Optional)
                    </label>
                    <input
                      type="date"
                      value={data.student.dateOfBirth}
                      onChange={(e) =>
                        updateStudent("dateOfBirth", e.target.value)
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              )}

              {activeTab === "subjects" && (
                <div className="space-y-3">
                  <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                    {data.subjects.map((subj, idx) => (
                      <div
                        key={subj.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Subject #{idx + 1}
                          </span>
                          {data.subjects.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeSubject(subj.id)}
                              aria-label="Remove subject"
                              className="text-slate-400 hover:text-red-600 transition cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-1">
                            <input
                              type="text"
                              value={subj.code}
                              onChange={(e) =>
                                updateSubject(subj.id, "code", e.target.value)
                              }
                              placeholder="Code"
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div className="col-span-2">
                            <input
                              type="text"
                              value={subj.name}
                              onChange={(e) =>
                                updateSubject(subj.id, "name", e.target.value)
                              }
                              placeholder="Subject Name"
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="text-[10px] font-medium text-slate-500 block mb-0.5">
                              Full Marks
                            </label>
                            <input
                              type="number"
                              min={1}
                              value={subj.fullMarks}
                              onChange={(e) =>
                                updateSubject(
                                  subj.id,
                                  "fullMarks",
                                  Number(e.target.value)
                                )
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-medium text-slate-500 block mb-0.5">
                              Pass Marks
                            </label>
                            <input
                              type="number"
                              min={0}
                              value={subj.passMarks}
                              onChange={(e) =>
                                updateSubject(
                                  subj.id,
                                  "passMarks",
                                  Number(e.target.value)
                                )
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-medium text-slate-500 block mb-0.5">
                              Obtained
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={subj.fullMarks}
                              value={subj.obtainedMarks}
                              onChange={(e) =>
                                updateSubject(
                                  subj.id,
                                  "obtainedMarks",
                                  Number(e.target.value)
                                )
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={addSubject}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Another Subject
                  </button>

                  <div>
                    <label className={LABEL_CLASS}>
                      Remarks / Teacher&apos;s Note (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={data.remarks}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, remarks: e.target.value }))
                      }
                      placeholder="e.g. Excellent performance. Promoted to next grade."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              )}

              {/* Quick Live Summary Strip */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>
                  Total:{" "}
                  <strong className="text-slate-900">
                    {calculated.totalObtainedMarks}/{calculated.totalFullMarks}
                  </strong>
                </span>
                <span>
                  Percentage:{" "}
                  <strong className="text-indigo-600">
                    {calculated.percentage}%
                  </strong>
                </span>
                <span
                  className={`font-semibold ${
                    calculated.passedAll ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  {calculated.resultStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: Template Switcher + Live Marksheet Preview */}
          <div className="lg:col-span-7 space-y-4">
            {/* Template Switcher (hidden when printing) */}
            <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TEMPLATES.map((t) => {
                const active = template === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTemplate(t.id)}
                    className={`text-left rounded-xl border p-3 transition cursor-pointer ${
                      active
                        ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-xs font-semibold">{t.label}</div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        active ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {t.desc}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Printable Marksheet Container */}
            <div className="print-area">
              {template === "classic" && (
                <ClassicTemplate data={data} calculated={calculated} />
              )}
              {template === "modern" && (
                <ModernTemplate data={data} calculated={calculated} />
              )}
              {template === "executive" && (
                <ExecutiveTemplate data={data} calculated={calculated} />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
