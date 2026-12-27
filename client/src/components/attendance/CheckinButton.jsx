import React, { useState} from 'react'

const CheckinButton = ({todayRecord, onAction}) => {
    const [loading, setLoading] = useState(false)
    const handleAttendance = async () => {
        setLoading(true)
        setTimeout(()=>{
            setLoading(false)
            onAction()
        }, 1000)
    }
  return (
    <div>CheckinButton</div>
  )
}

export default CheckinButton