export type SummaryStat = {
  label: string
  value: number
  unit: string
}

export type SummaryData = {
  organizationOptions: string[]
  selectedOrganization: string
  period: {
    rangeLabel: string
    month: string
    year: number
  }
  attendance: {
    onDuty: { label: string; current: number; total: number }
    attendanceRate: {
      label: string
      percent: number
      attended: number
      onDuty: number
    }
  }
  stats: SummaryStat[]
}

export type DailyAttendance = {
  day: string
  attend: number
  unAttend: number
  nonSchedule: number
  accAttend: number
  accUnAttend: number
  accNonSchedule: number
}

export type ShiftAttendance = {
  shift: string
  attend: number
  nonSchedule: number
  unAttend: number
  lateCheckIn: number
  totalAttend: number
  totalUnattend: number
}

export type AttendanceData = {
  daily: DailyAttendance[]
  perShift: ShiftAttendance[]
}
