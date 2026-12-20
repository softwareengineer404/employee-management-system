import { useCallback, useState, useEffect } from "react"
import { dummyEmployeeData } from "../assets/assets"

const Employees = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const fetchEmployees = useCallback(async ()=> {
    setLoading(true)
    setEmployees(dummyEmployeeData)
    setTimeout(()=>{
      setLoading(false)
    },1000)
  }, [])
  useEffect(()=>{
    fetchEmployees();
  },[])
  return (
    <div className="animate-fade-in">
      {/* ---headr---*/}
      <div className="flex flex-col sm:flex-row justify-row justify-between
      items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="page-title">Employees</h1>
            <p className="page-subtitle">Manage your team members</p>
          </div>
      </div>
        { /*----searc bar ----*/}
        { /* ----employee cards ---*/}
    </div>
  )
}

export default Employees