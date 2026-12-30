import { useState } from "react"
import { dummyLeaveData } from "../assets/assets"
const Leave = () => {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [isDeleted, setIsDeleted] = useState(false)
  const isAdmin = false;
  const fetchLeaves = useCallback(()=>{
    setLeaves(dummyLeaveData)
    setTimeout(() = {
      setLoading(false);

    }, 1000);
  },[])
  return (
    <div>Leave</div>
  )
}

export default Leave