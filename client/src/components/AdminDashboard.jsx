import React from 'react'
import { Building2Icon, UserIcon } from 'lucide-react'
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
    ]
  return (
    <div>AdminDashboard</div>
  )
}

export default AdminDashboard