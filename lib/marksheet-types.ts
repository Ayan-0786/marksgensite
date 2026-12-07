export type TemplateId = "classic" | "modern" | "executive";

export interface SubjectRow {
  id: string;
  code: string;
  name: string;
  fullMarks: number;
  passMarks: number;
  obtainedMarks: number;
}

export interface InstituteInfo {
  name: string;
  subtitle: string;
  address: string;
  examName: string;
  academicSession: string;
  issueDate: string;
  signatoryTitle: string;
  logoDataUrl: string | null;
}

export interface StudentInfo {
  name: string;
  rollNumber: string;
  registrationNo: string;
  className: string;
  section: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
}

export interface MarksheetData {
  institute: InstituteInfo;
  student: StudentInfo;
  subjects: SubjectRow[];
  remarks: string;
}

export interface CalculatedSubject extends SubjectRow {
  percentage: number;
  grade: string;
  passed: boolean;
}

export interface CalculatedMarksheet {
  subjects: CalculatedSubject[];
  totalFullMarks: number;
  totalObtainedMarks: number;
  percentage: number;
  overallGrade: string;
  gpa: string;
  resultStatus: "DISTINCTION" | "FIRST DIVISION" | "PASS" | "FAIL";
  passedAll: boolean;
}
