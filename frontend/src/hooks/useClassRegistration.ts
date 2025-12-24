import { useState, useCallback, useMemo } from "react";

interface SelectedClass {
  courseId: number;
  classId: number;
}

interface UseClassRegistrationResult {
  selectedClasses: Map<number, number>; // courseId -> classId
  selectClass: (courseId: number, classId: number) => void;
  deselectClass: (courseId: number) => void;
  toggleClass: (courseId: number, classId: number) => void;
  isClassSelected: (courseId: number, classId: number) => boolean;
  getSelectedClassForCourse: (courseId: number) => number | undefined;
  selectedCount: number;
  clearAll: () => void;
  getSelectedList: () => SelectedClass[];
}

export function useClassRegistration(): UseClassRegistrationResult {
  const [selectedClasses, setSelectedClasses] = useState<Map<number, number>>(
    new Map()
  );

  const selectClass = useCallback((courseId: number, classId: number) => {
    setSelectedClasses((prev) => {
      const next = new Map(prev);
      next.set(courseId, classId);
      return next;
    });
  }, []);

  const deselectClass = useCallback((courseId: number) => {
    setSelectedClasses((prev) => {
      const next = new Map(prev);
      next.delete(courseId);
      return next;
    });
  }, []);

  const toggleClass = useCallback((courseId: number, classId: number) => {
    setSelectedClasses((prev) => {
      const next = new Map(prev);
      if (next.get(courseId) === classId) {
        next.delete(courseId);
      } else {
        next.set(courseId, classId);
      }
      return next;
    });
  }, []);

  const isClassSelected = useCallback(
    (courseId: number, classId: number) => {
      return selectedClasses.get(courseId) === classId;
    },
    [selectedClasses]
  );

  const getSelectedClassForCourse = useCallback(
    (courseId: number) => {
      return selectedClasses.get(courseId);
    },
    [selectedClasses]
  );

  const selectedCount = useMemo(() => selectedClasses.size, [selectedClasses]);

  const clearAll = useCallback(() => {
    setSelectedClasses(new Map());
  }, []);

  const getSelectedList = useCallback((): SelectedClass[] => {
    return Array.from(selectedClasses.entries()).map(([courseId, classId]) => ({
      courseId,
      classId
    }));
  }, [selectedClasses]);

  return {
    selectedClasses,
    selectClass,
    deselectClass,
    toggleClass,
    isClassSelected,
    getSelectedClassForCourse,
    selectedCount,
    clearAll,
    getSelectedList
  };
}

