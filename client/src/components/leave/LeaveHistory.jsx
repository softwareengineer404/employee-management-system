import React, { useState } from 'react'

const LeaveHistory = ({leaves, isAdmin, onUpdate}) => {
    const [processing, setProcessing] = useState(null)
    const handleStatusUpdate = async (id, status) =>{
        setProcessing(id)
    }
  return (
     <div className='card overflow-hidden'>
            <div className="overflow-x-auto">
                <table className="table-modern">
                    <thead>
                        <tr>
                          {isAdmin && <th>Employee</th>}
                          <th>Type</th>
                          <th>Dates</th>
                          <th>Reason</th>
                          <th>Status</th>
                          {isAdmin && <th className='text-center'>Actions</th>}
                            
                        </tr>
                    </thead>
                    <tbody>
                        {history.length === 0 ? (
                            <tr>
                                <td>
                                    no records found
                                </td>
                            </tr>
                        ) : (
                            history.map((record)=>{
                                const dayType = getDayTypeDisplay(record)
                                return (
                                    <tr key={record._id || record.id}>
                                        <td className='px-6 py-4 font-medium
                                        text-slate-900'>
                                            {format(new Date(record.date), "MMM dd, yyy")}
                                        </td>
    
                                        <td className='px-6 py-4 text-slate-600'>
                                            {record.checkIn ? format(new Date(record.checkIn), "hh:mm a") : "-"}
                                           
                                        </td>
    
                                        <td className='px-6 py-4 text-slate-600'>
                                            {record.checkOut ? format(new Date(record.checkOut), "hh:mm a") : "-"}
                                           
                                        </td>
    
                                        <td className='px-6 py-4 text-slate-600 font-medium'>
                                           {getWorkingHoursDisplay(record)}
                                        </td>
    
                                        <td className='px-6 py-4 text-slate-600'>
                                            {dayType.label !== "-" ? <span className=
                                            {`badge ${dayType.className}`}>{dayType.label}</span> : "-"}
                                        </td>
                                        <td className='px-6 py-4 text-slate-600 font-medium'>
                                            <span className={`badge ${record.status ===
                                            "PRESENT" ? "badge-success" : record.status
                                            === "LATE" ? "badge-warning" : "badge-danger"}}`}></span>
                                            
                                                {record.status}
                                        </td>
                                        
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
  )
}

export default LeaveHistory