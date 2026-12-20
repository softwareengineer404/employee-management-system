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
      <div>
        { /*----searc bar ----*/}
        { /* ----employee cards ---*/}
      </div>
    </div>
  )
}

export default Employees