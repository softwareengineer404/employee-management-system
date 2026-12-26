import { useCallback, useEffect, useState } from "react"
import { dummyAttendanceData } from "../assets/assets"
const Attendance = () => {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDeleted, setIsDeleted] = useState(false)
  const fetch = useCallback(async ()=>{
    setHistory(dummyAttendanceData)
    setTimeout(()=>{
      setLoading(false)
    },1000)
  },[])
  useEffect(()=>{
    fetchData()
  },[fetchData]);
  if (loading) return <Loading />
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayRecord = history.find((r)=> new Date(r.date).toDateString() === today.toDateString())
  return (
    <div>Attendance</div>
  )
}

export default Attendance