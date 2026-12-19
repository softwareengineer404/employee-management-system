import React from 'react'
import { CalendarIcon, Building2Icon, UserIcon } from 'lucide-react'
const AdminDashboard = () => {
    const stats = [
        {
            icon: UserIcon,
            value: data.totalEmployees,
            label: "Toatl Employees",
            desription: "Active workforce",
        },
        {
            icon: Building2Icon,
            value: data.totalDepartments,
            label: "Departments",
            desription: "organization units",
        },
        {
            icon: CalendarIcon,
            value: data.todayAttendance,
            label: "Todays Attendance",
            desription: "Checked in today",
        },
    ]
  return (
    <div>AdminDashboard</div>
  )
}

export default AdminDashboard