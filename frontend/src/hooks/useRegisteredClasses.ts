import { useState, useEffect, useMemo } from "react";
import { classService, type ClassItem } from "../services/class.service";
import { useAuthStore } from "../stores/useAuthStore";
import { WEEKDAY_NAMES, SESSION_TIME_MAP } from "../types/class";

// Registered class info for display
export interface RegisteredClassInfo {
  id: number;
  courseCode: string;
  courseTitle: string;
  courseCredits: number;
  lecturerName: string;
  schedule: {
    day: number;
    dayName: string;
    fromSession: number;
    toSession: number;
    startTime: string;
    endTime: string;
  };
  room: {
    code: string;
    block: string;
  };
  status: "approved" | "pending";
  color: string;
}

// Color palette for courses
const COURSE_COLORS = [
  "#3b82f6", // blue
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#f97316", // orange
  "#10b981", // emerald
  "#06b6d4", // cyan
  "#eab308", // yellow
  "#6366f1", // indigo
  "#14b8a6", // teal
  "#f43f5e" // rose
];

// Get schedule day based on class ID (cycling through weekdays)
function getScheduleDay(classId: number): number {
  return (classId % 6) + 2; // Returns 2-7 (Monday to Saturday)
}

// Transform API data to RegisteredClassInfo
function transformToRegisteredClasses(
  classes: ClassItem[],
  currentUserId: number
): RegisteredClassInfo[] {
  const registeredClasses: RegisteredClassInfo[] = [];
  const courseColorMap = new Map<number, string>();
  let colorIndex = 0;

  classes.forEach((classItem) => {
    // Check if current user is registered for this class
    const isRegistered = classItem.classStudents?.some(
      (student) => student.studentId === currentUserId
    );

    if (!isRegistered || !classItem.course) return;

    // Assign color to course
    if (!courseColorMap.has(classItem.course.id)) {
      courseColorMap.set(
        classItem.course.id,
        COURSE_COLORS[colorIndex % COURSE_COLORS.length]
      );
      colorIndex++;
    }

    const day = getScheduleDay(classItem.id);
    const fromSession = classItem.fromSession;
    const toSession = classItem.toSession;

    registeredClasses.push({
      id: classItem.id,
      courseCode: classItem.course.code,
      courseTitle: classItem.course.title,
      courseCredits: Math.floor(classItem.course.price / 1000000),
      lecturerName: classItem.lecturer?.username || "Unknown",
      schedule: {
        day,
        dayName: WEEKDAY_NAMES[day] || `Thứ ${day}`,
        fromSession,
        toSession,
        startTime: SESSION_TIME_MAP[fromSession]?.start || "07:00",
        endTime: SESSION_TIME_MAP[toSession]?.end || "17:30"
      },
      room: {
        code: classItem.room?.code || "",
        block: classItem.room?.block || ""
      },
      status: "approved", // Default to approved for now
      color: courseColorMap.get(classItem.course.id) || COURSE_COLORS[0]
    });
  });

  return registeredClasses;
}

interface UseRegisteredClassesResult {
  registeredClasses: RegisteredClassInfo[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
  stats: {
    totalCredits: number;
    approvedCount: number;
    pendingCount: number;
    totalCourses: number;
  };
}

export function useRegisteredClasses(
  semesterId?: number
): UseRegisteredClassesResult {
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
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch registered classes"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, [semesterId]);

  const currentUserId = user ? Number(user.id) : 0;

  const registeredClasses = useMemo(
    () =>
      currentUserId > 0
        ? transformToRegisteredClasses(rawClasses, currentUserId)
        : [],
    [rawClasses, currentUserId]
  );

  const stats = useMemo(() => {
    const uniqueCourses = new Set(registeredClasses.map((c) => c.courseCode));
    const totalCredits = registeredClasses.reduce(
      (sum, c) => sum + c.courseCredits,
      0
    );
    const approvedCount = registeredClasses.filter(
      (c) => c.status === "approved"
    ).length;
    const pendingCount = registeredClasses.filter(
      (c) => c.status === "pending"
    ).length;

    return {
      totalCredits,
      approvedCount,
      pendingCount,
      totalCourses: uniqueCourses.size
    };
  }, [registeredClasses]);

  return {
    registeredClasses,
    isLoading,
    error,
    refetch: fetchClasses,
    stats
  };
}

// Get unique courses for legend
export function getUniqueCourses(
  classes: RegisteredClassInfo[]
): { code: string; title: string; color: string }[] {
  const courseMap = new Map<
    string,
    { code: string; title: string; color: string }
  >();

  classes.forEach((c) => {
    if (!courseMap.has(c.courseCode)) {
      courseMap.set(c.courseCode, {
        code: c.courseCode,
        title: c.courseTitle,
        color: c.color
      });
    }
  });

  return Array.from(courseMap.values());
}

