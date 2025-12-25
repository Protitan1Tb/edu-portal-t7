import { create } from "zustand";
import { semesterService } from "../services/semester.service";
import type { SemesterInfo } from "../services/semester.service";

interface SemesterState {
  currentSemester: SemesterInfo | null;
  semesters: SemesterInfo[];
  isLoading: boolean;
  error: string | null;
  fetchAndDetectCurrentSemester: () => Promise<void>;
  setCurrentSemester: (semester: SemesterInfo) => void;
}

/**
 * Detects the current semester based on the current date.
 *
 * Logic:
 * - Academic year spans from one year to the next (e.g., 2026-2027)
 * - First semester: typically August - December (second half of fromYear)
 * - Second semester: typically January - June (first half of toYear)
 *
 * For example, on December 25, 2025:
 * - We're in the first half of academic year 2025-2026 (first semester)
 *
 * On March 15, 2026:
 * - We're in the second half of academic year 2025-2026 (second semester)
 */
function detectCurrentSemester(semesters: SemesterInfo[]): SemesterInfo | null {
  if (semesters.length === 0) return null;

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // 1-12

  // Find semesters that could be current based on year range
  const matchingSemesters = semesters.filter((semester) => {
    // Check if current date falls within the academic year range
    // First semester: fromYear Aug-Dec
    // Second semester: toYear Jan-Jul
    if (currentMonth >= 8) {
      // Aug-Dec: should be in first semester of fromYear-toYear where fromYear = currentYear
      return semester.fromYear === currentYear;
    } else {
      // Jan-Jul: should be in second semester of fromYear-toYear where toYear = currentYear
      return semester.toYear === currentYear;
    }
  });

  if (matchingSemesters.length === 0) {
    // Fallback: return the most recent semester by year
    const sorted = [...semesters].sort((a, b) => {
      if (b.toYear !== a.toYear) return b.toYear - a.toYear;
      return b.fromYear - a.fromYear;
    });
    return sorted[0];
  }

  // If multiple semesters match the year range, pick based on semester name
  const isFirstHalf = currentMonth >= 8 && currentMonth <= 12;

  // Try to find the right semester by name pattern
  const firstSemesterPatterns = ["first", "1st", "học kỳ 1", "hk1", "kỳ 1"];
  const secondSemesterPatterns = ["second", "2nd", "học kỳ 2", "hk2", "kỳ 2"];

  const patterns = isFirstHalf ? firstSemesterPatterns : secondSemesterPatterns;

  const matchedBySemesterName = matchingSemesters.find((semester) =>
    patterns.some((pattern) => semester.name.toLowerCase().includes(pattern))
  );

  return matchedBySemesterName || matchingSemesters[0];
}

export const useSemesterStore = create<SemesterState>()((set, get) => ({
  currentSemester: null,
  semesters: [],
  isLoading: false,
  error: null,

  fetchAndDetectCurrentSemester: async () => {
    // Don't refetch if already loaded
    if (get().semesters.length > 0 && get().currentSemester) {
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const response = await semesterService.getListSemesters();
      const semesters = response.data;
      const currentSemester = detectCurrentSemester(semesters);

      set({
        semesters,
        currentSemester,
        isLoading: false
      });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : "Failed to fetch semesters",
        isLoading: false
      });
    }
  },

  setCurrentSemester: (semester) => {
    set({ currentSemester: semester });
  }
}));
