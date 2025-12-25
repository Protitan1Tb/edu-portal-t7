import {
  UserIcon,
  ClockIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  UsersIcon,
  CheckCircleIcon
} from "./Icons";
import { Badge } from "./Badge";
import { type ClassInfo, WEEKDAY_NAMES } from "../../types/class";

interface ClassOptionProps {
  classInfo: ClassInfo;
  isSelected: boolean;
  onSelect: () => void;
  isDisabledByCourseRegistration?: boolean; // Other class in same course is registered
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

export function ClassOption({
  classInfo,
  isSelected,
  onSelect,
  isDisabledByCourseRegistration = false
}: ClassOptionProps) {
  const { schedule, room, currentStudents, maxStudents, status, isRegistered } =
    classInfo;

  const dayName = WEEKDAY_NAMES[schedule.day] || `Thứ ${schedule.day}`;
  const timeRange = `${getSessionTime(
    schedule.fromSession,
    "start"
  )} - ${getSessionTime(schedule.toSession, "end")}`;
  const isFull = status === "full";
  const isAlmostFull =
    !isFull && currentStudents / maxStudents >= 0.8 && currentStudents > 0;
  const locationName = `Toà nhà ${room.block} - Phòng ${room.code.replace(
    room.block,
    ""
  )}`;

  // Disable if: full, registered for another class in course, or this class is already registered
  const isDisabled = isFull || isDisabledByCourseRegistration || isRegistered;

  return (
    <div
      className={`class-option ${isSelected ? "class-option--selected" : ""} ${
        isFull ? "class-option--full" : ""
      } ${isRegistered ? "class-option--registered" : ""} ${
        isDisabledByCourseRegistration && !isRegistered
          ? "class-option--disabled"
          : ""
      }`}
      onClick={!isDisabled ? onSelect : undefined}
    >
      <div className="class-option-checkbox">
        <input
          type="checkbox"
          checked={isSelected || isRegistered}
          onChange={onSelect}
          disabled={isDisabled}
          className="class-checkbox"
        />
      </div>

      <div className="class-option-badges">
        {isRegistered && (
          <Badge variant="success" size="sm" className="badge-registered">
            <CheckCircleIcon className="size-3" />
            <span>Đã đăng ký</span>
          </Badge>
        )}
        {isAlmostFull && !isRegistered && (
          <Badge variant="warning" size="sm" className="badge-almost-full">
            <span>Sắp đầy</span>
          </Badge>
        )}
      </div>

      <div className="class-option-content">
        <div className="class-info-item">
          <UserIcon className="size-4 text-slate-400" />
          <div className="class-info-text">
            <span className="info-label">Giảng viên</span>
            <span className="info-value">
              {classInfo.lecturerTitle} {classInfo.lecturerName}
            </span>
          </div>
        </div>

        <div className="class-info-item">
          <ClockIcon className="size-4 text-amber-500" />
          <div className="class-info-text">
            <span className="info-label">Thời gian</span>
            <span className="info-value">
              {dayName} | Tiết {schedule.fromSession}-{schedule.toSession}
              <br />
              {timeRange}
            </span>
          </div>
        </div>

        <div className="class-info-item">
          <BuildingOfficeIcon className="size-4 text-blue-500" />
          <div className="class-info-text">
            <span className="info-label">Phòng học</span>
            <span className="info-value">{room.code}</span>
          </div>
        </div>

        <div className="class-info-item">
          <MapPinIcon className="size-4 text-red-500" />
          <div className="class-info-text">
            <span className="info-label">Địa điểm</span>
            <span className="info-value">{locationName}</span>
          </div>
        </div>
      </div>

      <div className="class-option-slots">
        <UsersIcon className="size-4 text-slate-400" />
        <span className={`slots-text ${isFull ? "slots-text--full" : ""}`}>
          {currentStudents}/{maxStudents}
        </span>
        <span className="slots-label">{isFull ? "đã đầy" : "chỗ trống"}</span>
      </div>
    </div>
  );
}
