// Course type categorization
export type CourseType = "required" | "general" | "elective";

// Session time of day
export type SessionTime = "morning" | "afternoon" | "evening";

// Class status
export type ClassStatus = "open" | "full" | "closed";

// Weekday mapping
export const WEEKDAY_NAMES: Record<number, string> = {
  2: "Thứ 2",
  3: "Thứ 3",
  4: "Thứ 4",
  5: "Thứ 5",
  6: "Thứ 6",
  7: "Thứ 7",
  8: "Chủ nhật"
};

// Session time mapping
export const SESSION_TIME_MAP: Record<number, { start: string; end: string }> =
  {
    1: { start: "07:30", end: "09:30" },
    2: { start: "09:30", end: "11:30" },
    3: { start: "13:30", end: "15:30" },
    4: { start: "15:30", end: "17:30" },
    5: { start: "18:00", end: "20:00" }
  };

// Filter options
export interface ClassFilters {
  search: string;
  department: string;
  lecturer: string;
  status: ClassStatus | "";
  sessionTime: SessionTime | "";
}

// Department info
export interface Department {
  id: string;
  name: string;
}

// Course with grouped classes
export interface CourseWithClasses {
  id: number;
  code: string;
  title: string;
  description: string;
  credits: number;
  type: CourseType;
  department: string;
  classes: ClassInfo[];
}

// Class info for display
export interface ClassInfo {
  id: number;
  lecturerId: number;
  lecturerName: string;
  lecturerTitle: string;
  schedule: {
    days: number[];
    fromSession: number;
    toSession: number;
  };
  room: {
    code: string;
    block: string;
    capacity: number;
  };
  currentStudents: number;
  maxStudents: number;
  status: ClassStatus;
}

// Tab configuration
export interface CourseTab {
  id: CourseType;
  label: string;
  icon: "required" | "general" | "elective";
  count: number;
}
