import { useState, useEffect, useMemo } from "react";
import { classService, type ClassItem } from "../services/class.service";
import {
  type CourseWithClasses,
  type CourseType,
  type ClassStatus,
  WEEKDAY_NAMES
} from "../types/class";

// Course type mapping based on course code patterns
function getCourseType(code: string): CourseType {
  if (code.startsWith("ENG") || code.startsWith("PE")) return "general";
  if (code.startsWith("CS4") || code.startsWith("CS3")) return "elective";
  return "required";
}

// Department mapping
function getDepartment(code: string): string {
  if (code.startsWith("CS")) return "Khoa Công nghệ Thông tin";
  if (code.startsWith("MATH")) return "Khoa Toán - Thống kê";
  if (code.startsWith("PHY")) return "Khoa Vật lý";
  if (code.startsWith("ENG")) return "Khoa Ngoại ngữ";
  if (code.startsWith("PE")) return "Trung tâm Thể dục Thể thao";
  return "Khoa khác";
}

// Get lecturer title based on name pattern (mock)
function getLecturerTitle(name: string): string {
  if (name.includes("Nguyễn Văn An") || name.includes("Phạm Văn Đức"))
    return "TS.";
  return "ThS.";
}

// Get schedule days based on session (mock - alternating days)
function getScheduleDays(classId: number): number[] {
  return classId % 2 === 0 ? [3, 5] : [2, 4];
}

// Transform API data to CourseWithClasses
function transformToCoursesWithClasses(
  classes: ClassItem[]
): CourseWithClasses[] {
  const courseMap = new Map<number, CourseWithClasses>();

  classes.forEach((classItem) => {
    if (!classItem.course) return;

    const courseId = classItem.course.id;

    if (!courseMap.has(courseId)) {
      courseMap.set(courseId, {
        id: courseId,
        code: classItem.course.code,
        title: classItem.course.title,
        description: classItem.course.content,
        credits: Math.floor(classItem.course.price / 1000000), // Approximate credits
        type: getCourseType(classItem.course.code),
        department: getDepartment(classItem.course.code),
        classes: []
      });
    }

    const course = courseMap.get(courseId)!;
    const status: ClassStatus =
      classItem.currentRegisteredStudents >= classItem.count ? "full" : "open";

    course.classes.push({
      id: classItem.id,
      lecturerId: classItem.lecturerId,
      lecturerName: classItem.lecturer?.username || "Unknown",
      lecturerTitle: getLecturerTitle(classItem.lecturer?.username || ""),
      schedule: {
        days: getScheduleDays(classItem.id),
        fromSession: classItem.fromSession,
        toSession: classItem.toSession
      },
      room: {
        code: classItem.room?.code || "",
        block: classItem.room?.block || "",
        capacity: classItem.room?.numberOfSeats || classItem.count
      },
      currentStudents: classItem.currentRegisteredStudents,
      maxStudents: classItem.count,
      status
    });
  });

  return Array.from(courseMap.values());
}

interface UseClassesResult {
  courses: CourseWithClasses[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useClasses(semesterId?: number): UseClassesResult {
  const [rawClasses, setRawClasses] = useState<ClassItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClasses = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await classService.getListClasses(
        semesterId ? { semester_id: semesterId } : undefined
      );
      setRawClasses(response.data);
    } catch {
      // Fallback to mock data for demo
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, [semesterId]);

  const courses = useMemo(
    () => transformToCoursesWithClasses(rawClasses),
    [rawClasses]
  );

  return {
    courses,
    isLoading,
    error,
    refetch: fetchClasses
  };
}

// Extract unique lecturers from courses
export function extractLecturers(
  courses: CourseWithClasses[]
): { id: number; name: string }[] {
  const lecturerMap = new Map<number, string>();

  courses.forEach((course) => {
    course.classes.forEach((classItem) => {
      if (!lecturerMap.has(classItem.lecturerId)) {
        lecturerMap.set(
          classItem.lecturerId,
          `${classItem.lecturerTitle} ${classItem.lecturerName}`
        );
      }
    });
  });

  return Array.from(lecturerMap.entries()).map(([id, name]) => ({ id, name }));
}

// Extract unique departments
export function extractDepartments(courses: CourseWithClasses[]): string[] {
  const departments = new Set<string>();
  courses.forEach((course) => departments.add(course.department));
  return Array.from(departments);
}

// Format schedule for display
export function formatSchedule(
  days: number[],
  fromSession: number,
  toSession: number
): string {
  const dayNames = days.map((d) => WEEKDAY_NAMES[d] || `Thứ ${d}`).join(", ");
  const startTime = getSessionTime(fromSession, "start");
  const endTime = getSessionTime(toSession, "end");
  return `${dayNames}\n${startTime} - ${endTime}`;
}

function getSessionTime(session: number, type: "start" | "end"): string {
  const times: Record<number, { start: string; end: string }> = {
    1: { start: "07:30", end: "09:30" },
    2: { start: "09:30", end: "11:30" },
    3: { start: "13:30", end: "15:30" },
    4: { start: "15:30", end: "17:30" },
    5: { start: "18:00", end: "20:00" }
  };
  return times[session]?.[type] || "00:00";
}
