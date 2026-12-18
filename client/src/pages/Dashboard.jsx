import { useEffect, useState } from "react"
import { dummyEmployeeDashboardData } from "../assets/assets"

const Dashboard = () => {
  const[data, setData] = useState(null)
  const [loading, setloading] = useState(true)
  useEffect(()=>{
    setData(dummyEmployeeDashboardData)
    setTimeout(()=>{
      setloading(false)
    },1000)
  },[])
  if (loading) return <p>Loading</p>
  if(!data) return <p className="text-center text-slate-500 py-12">Failed to load dashboard</p>
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard