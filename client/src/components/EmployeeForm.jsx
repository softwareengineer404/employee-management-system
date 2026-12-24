import { useState } from "react"
import { useNavigate } from "react-router-dom"

const EmployeeForm = ({initialData, onSuccess, onCancel}) => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const isEditMode = !!initialData;
    const handleSubmit = async (e)=>{
        e.preventDefault()
    }
  return (
     <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl
     animate-fade-in">
        {/* Personal Information */}
        <div className="card p-5 sm:p-6">
            <h3>Personal Information</h3>
        </div>
     </form>
  )
}

export default EmployeeForm