import {
  UserIcon,
  ClockIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  UsersIcon
} from "./Icons";
import { type ClassInfo, WEEKDAY_NAMES } from "../../types/class";

interface ClassOptionProps {
  classInfo: ClassInfo;
  isSelected: boolean;
  onSelect: () => void;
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

export function ClassOption({
  classInfo,
  isSelected,
  onSelect
}: ClassOptionProps) {
  const { schedule, room, currentStudents, maxStudents, status } = classInfo;

  const dayNames = schedule.days
    .map((d) => WEEKDAY_NAMES[d] || `Thứ ${d}`)
    .join(", ");
  const timeRange = `${getSessionTime(
    schedule.fromSession,
    "start"
  )} - ${getSessionTime(schedule.toSession, "end")}`;
  const availableSlots = maxStudents - currentStudents;
  const isFull = status === "full";
  const locationName = `Toà nhà ${room.block} - Phòng ${room.code.replace(
    room.block,
    ""
  )}`;

  return (
    <div
      className={`class-option ${isSelected ? "class-option--selected" : ""} ${
        isFull ? "class-option--full" : ""
      }`}
      onClick={!isFull ? onSelect : undefined}
    >
      <div className="class-option-checkbox">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          disabled={isFull}
          className="class-checkbox"
        />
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
              {dayNames}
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
