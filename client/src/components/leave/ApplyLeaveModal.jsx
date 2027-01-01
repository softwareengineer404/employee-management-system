import React, { useState }from 'react'
const ApplyLeaveModal = ({open, onClose, onSuccess}) => {
    const [loading, setLoading] = useState(false);
    const today = new Date();
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T'[0]);
    const handleSubmit = async (e) => {
        e.preventDefault();
    }
}
    return (
        <div>ApplyLeaveModal</div>
    )


export default ApplyLeaveModal