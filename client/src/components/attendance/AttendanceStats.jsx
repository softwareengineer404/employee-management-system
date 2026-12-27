import React from 'react'
import { AlertCircleIcon, CalendarIcon, ClockIcon } from 'lucide-react'
const AttendanceStats = ({history}) => {
    const totalPresent = history.filter((h)=>h.status === "PRESENT" | h.status ===
    "LATE").length;
    const totalLate = history.filter((h)=> h.status === "LATE").length;
    const stats =[
        {label: "Days Present", value: totalPresent, icon: CalendarIcon},
        {label: "Late Arrivals", value: totalLate, icon: AlertCircleIcon},
        {label: "Avg. Work Hrs", value: "7.5 Hrs", icon: ClockIcon},
    ]
  return (
    <div>AttendanceStats</div>
  )
}

export default AttendanceStats