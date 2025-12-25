// Course type categorization
export type CourseType = "required" | "general" | "elective";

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

// Session time mapping (12 sessions per day, 45 min each)
export const SESSION_TIME_MAP: Record<number, { start: string; end: string }> =
  {
    1: { start: "07:00", end: "07:45" },
    2: { start: "07:50", end: "08:35" },
    3: { start: "08:40", end: "09:25" },
    4: { start: "09:35", end: "10:20" },
    5: { start: "10:25", end: "11:10" },
    6: { start: "11:15", end: "12:00" },
    7: { start: "12:30", end: "13:15" },
    8: { start: "13:20", end: "14:05" },
    9: { start: "14:10", end: "14:55" },
    10: { start: "15:05", end: "15:50" },
    11: { start: "15:55", end: "16:40" },
    12: { start: "16:45", end: "17:30" }
  };

// Filter options
export interface ClassFilters {
  search: string;
  department: string;
  lecturer: string;
  status: ClassStatus | "";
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
  registeredClassId?: number; // The class ID that current user has registered for this course
}

// Class info for display
export interface ClassInfo {
  id: number;
  lecturerId: number;
  lecturerName: string;
  lecturerTitle: string;
  schedule: {
    day: number;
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
  isRegistered?: boolean; // Whether current user has registered for this class
}

// Tab configuration
export interface CourseTab {
  id: CourseType;
  label: string;
  icon: "required" | "general" | "elective";
  count: number;
}
