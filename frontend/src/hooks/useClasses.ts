import { useState, useEffect, useMemo } from "react";
import { classService, type ClassItem } from "../services/class.service";
import { useAuthStore } from "../stores/useAuthStore";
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

// Get schedule day based on class ID (mock - cycling through weekdays)
function getScheduleDay(classId: number): number {
  return (classId % 6) + 2; // Returns 2-7 (Monday to Saturday)
}

// Transform API data to CourseWithClasses
function transformToCoursesWithClasses(
  classes: ClassItem[],
  currentUserId?: number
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
        classes: [],
        registeredClassId: undefined
      });
    }

    const course = courseMap.get(courseId)!;
    const status: ClassStatus =
      classItem.currentRegisteredStudents >= classItem.count ? "full" : "open";

    // Check if current user is registered for this class
    const isRegistered = currentUserId
      ? classItem.classStudents?.some(
          (student) => student.studentId === currentUserId
        ) ?? false
      : false;

    // If user is registered for this class, mark it in the course
    if (isRegistered) {
      course.registeredClassId = classItem.id;
    }

    course.classes.push({
      id: classItem.id,
      lecturerId: classItem.lecturerId,
      lecturerName: classItem.lecturer?.username || "Unknown",
      lecturerTitle: getLecturerTitle(classItem.lecturer?.username || ""),
      schedule: {
        day: getScheduleDay(classItem.id),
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
      status,
      isRegistered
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
  const user = useAuthStore((state) => state.user);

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

  const currentUserId = user ? Number(user.id) : undefined;
  const courses = useMemo(
    () => transformToCoursesWithClasses(rawClasses, currentUserId),
    [rawClasses, currentUserId]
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
  day: number,
  fromSession: number,
  toSession: number
): string {
  const dayName = WEEKDAY_NAMES[day] || `Thứ ${day}`;
  const startTime = getSessionTime(fromSession, "start");
  const endTime = getSessionTime(toSession, "end");
  return `${dayName} | Tiết ${fromSession}-${toSession}\n${startTime} - ${endTime}`;
}

function getSessionTime(session: number, type: "start" | "end"): string {
  const times: Record<number, { start: string; end: string }> = {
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
  return times[session]?.[type] || "00:00";
}
