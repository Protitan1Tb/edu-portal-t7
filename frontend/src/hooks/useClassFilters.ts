import { useState, useMemo, useCallback } from "react";
import type {
  CourseWithClasses,
  ClassFilters,
  CourseType
} from "../types/class";

const DEFAULT_FILTERS: ClassFilters = {
  search: "",
  department: "",
  lecturer: "",
  status: "",
  sessionTime: ""
};

interface UseClassFiltersResult {
  filters: ClassFilters;
  setFilter: <K extends keyof ClassFilters>(
    key: K,
    value: ClassFilters[K]
  ) => void;
  resetFilters: () => void;
  filteredCourses: CourseWithClasses[];
  coursesByType: Record<CourseType, CourseWithClasses[]>;
  courseCounts: Record<CourseType, number>;
}

export function useClassFilters(
  courses: CourseWithClasses[]
): UseClassFiltersResult {
  const [filters, setFilters] = useState<ClassFilters>(DEFAULT_FILTERS);

  const setFilter = useCallback(
    <K extends keyof ClassFilters>(key: K, value: ClassFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  // Filter courses based on current filters
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Search filter (code or title)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          course.code.toLowerCase().includes(searchLower) ||
          course.title.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Department filter
      if (filters.department && course.department !== filters.department) {
        return false;
      }

      // Lecturer filter - check if any class has this lecturer
      if (filters.lecturer) {
        const hasLecturer = course.classes.some(
          (c) => c.lecturerId === Number(filters.lecturer)
        );
        if (!hasLecturer) return false;
      }

      // Status filter - check if any class matches
      if (filters.status) {
        const hasStatus = course.classes.some(
          (c) => c.status === filters.status
        );
        if (!hasStatus) return false;
      }

      // Session time filter
      if (filters.sessionTime) {
        const hasSessionTime = course.classes.some((c) => {
          const fromSession = c.schedule.fromSession;
          if (filters.sessionTime === "morning" && fromSession <= 2)
            return true;
          if (
            filters.sessionTime === "afternoon" &&
            fromSession >= 3 &&
            fromSession <= 4
          )
            return true;
          if (filters.sessionTime === "evening" && fromSession >= 5)
            return true;
          return false;
        });
        if (!hasSessionTime) return false;
      }

      return true;
    });
  }, [courses, filters]);

  // Group filtered courses by type
  const coursesByType = useMemo(() => {
    const grouped: Record<CourseType, CourseWithClasses[]> = {
      required: [],
      general: [],
      elective: []
    };

    filteredCourses.forEach((course) => {
      grouped[course.type].push(course);
    });

    return grouped;
  }, [filteredCourses]);

  // Count courses by type
  const courseCounts = useMemo(() => {
    return {
      required: coursesByType.required.length,
      general: coursesByType.general.length,
      elective: coursesByType.elective.length
    };
  }, [coursesByType]);

  return {
    filters,
    setFilter,
    resetFilters,
    filteredCourses,
    coursesByType,
    courseCounts
  };
}
