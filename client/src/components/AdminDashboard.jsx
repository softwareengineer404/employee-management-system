import React from 'react'
import { FileTextIcon, CalendarIcon, Building2Icon, UserIcon } from 'lucide-react'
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
        {
            icon: FileTextIcon,
            value: data.pendingLeaves,
            label: "Pending Leaves",
            desription: "Awaiting approval",
        },
    ]
  return (
    <div>AdminDashboard</div>
  )
}

export default AdminDashboard