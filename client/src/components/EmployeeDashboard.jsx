import React from 'react'
import { CalendarIcon, FileTextIcon } from 'lucide-react';
const EmployeeDashboard = ({data}) => {
    const emp = data.employee;
    const cards = [
        {
            icon: CalendarIcon,
            value: data.currentMonthAttendance,
            title: "Days Present",
            subtitle: "This month",
        },
        {
            icon: FileTextIcon,
            value: data.pendingLeaves,
            title: "Pending Leaves",
            subtitle: "Awaiting approval",
        }
    ]
    
  return (
    <div>EmployeeDashboard</div>
  )
}

export default EmployeeDashboard