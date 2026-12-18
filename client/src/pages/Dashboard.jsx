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
  
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard