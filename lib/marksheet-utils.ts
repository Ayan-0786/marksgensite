import type {
  CalculatedMarksheet,
  CalculatedSubject,
  MarksheetData,
} from "./marksheet-types";

export function getGradeFromPercentage(pct: number, passed: boolean): string {
  if (!passed) return "F";
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  return "E";
}

export function calculateMarksheet(data: MarksheetData): CalculatedMarksheet {
  const subjects: CalculatedSubject[] = data.subjects.map((subj) => {
    const full = Math.max(1, Number(subj.fullMarks) || 0);
    const obtained = Math.min(full, Math.max(0, Number(subj.obtainedMarks) || 0));
    const pass = Math.max(0, Number(subj.passMarks) || 0);
    const pct = (obtained / full) * 100;
    const passed = obtained >= pass;

    return {
      ...subj,
      fullMarks: full,
      obtainedMarks: obtained,
      passMarks: pass,
      percentage: Number(pct.toFixed(1)),
      grade: getGradeFromPercentage(pct, passed),
      passed,
    };
  });

  const totalFullMarks = subjects.reduce((sum, s) => sum + s.fullMarks, 0);
  const totalObtainedMarks = subjects.reduce((sum, s) => sum + s.obtainedMarks, 0);
  const percentage =
    totalFullMarks > 0
      ? Number(((totalObtainedMarks / totalFullMarks) * 100).toFixed(2))
      : 0;

  const passedAll = subjects.length > 0 && subjects.every((s) => s.passed);
  const overallGrade = getGradeFromPercentage(percentage, passedAll);
  const gpa = passedAll ? Math.min(10, percentage / 9.5).toFixed(2) : "0.00";

  let resultStatus: CalculatedMarksheet["resultStatus"] = "FAIL";
  if (passedAll) {
    if (percentage >= 75) {
      resultStatus = "DISTINCTION";
    } else if (percentage >= 60) {
      resultStatus = "FIRST DIVISION";
    } else {
      resultStatus = "PASS";
    }
  }

  return {
    subjects,
    totalFullMarks,
    totalObtainedMarks,
    percentage,
    overallGrade,
    gpa,
    resultStatus,
    passedAll,
  };
}

export const SAMPLE_MARKSHEET: MarksheetData = {
  institute: {
    name: "St. Xavier's Academy of Science & Arts",
    subtitle: "Affiliated to Central Board of Secondary Education • Est. 1998",
    address: "14 Academic Enclave, New Delhi - 110001",
    examName: "Annual Senior Secondary Examination",
    academicSession: "2025 - 2026",
    issueDate: "2026-05-20",
    signatoryTitle: "Principal / Controller of Examinations",
    logoDataUrl: null,
  },
  student: {
    name: "Aarav Sharma",
    rollNumber: "2026-SCI-042",
    registrationNo: "REG/26/88412",
    className: "Grade XII (Science)",
    section: "A",
    fatherName: "Rajesh Sharma",
    motherName: "Meera Sharma",
    dateOfBirth: "2008-08-14",
  },
  subjects: [
    {
      id: "sub-1",
      code: "ENG-301",
      name: "English Core",
      fullMarks: 100,
      passMarks: 33,
      obtainedMarks: 91,
    },
    {
      id: "sub-2",
      code: "MAT-302",
      name: "Mathematics",
      fullMarks: 100,
      passMarks: 33,
      obtainedMarks: 96,
    },
    {
      id: "sub-3",
      code: "PHY-303",
      name: "Physics",
      fullMarks: 100,
      passMarks: 33,
      obtainedMarks: 89,
    },
    {
      id: "sub-4",
      code: "CHE-304",
      name: "Chemistry",
      fullMarks: 100,
      passMarks: 33,
      obtainedMarks: 87,
    },
    {
      id: "sub-5",
      code: "CSC-305",
      name: "Computer Science",
      fullMarks: 100,
      passMarks: 33,
      obtainedMarks: 95,
    },
  ],
  remarks:
    "Exemplary academic performance throughout the session. Promoted to Higher Studies.",
};

export const EMPTY_MARKSHEET: MarksheetData = {
  institute: {
    name: "",
    subtitle: "",
    address: "",
    examName: "Annual Examination",
    academicSession: "2025 - 2026",
    issueDate: "2026-05-20",
    signatoryTitle: "Principal",
    logoDataUrl: null,
  },
  student: {
    name: "",
    rollNumber: "",
    registrationNo: "",
    className: "",
    section: "",
    fatherName: "",
    motherName: "",
    dateOfBirth: "",
  },
  subjects: [
    {
      id: "sub-1",
      code: "SUB-101",
      name: "Subject 1",
      fullMarks: 100,
      passMarks: 33,
      obtainedMarks: 0,
    },
  ],
  remarks: "",
};
