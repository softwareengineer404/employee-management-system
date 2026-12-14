import React from 'react'

const LoginForm = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
        <LoginLeftSide />
        <div className="w-full max-w-md ">
            <Link>
                <ArrowLeftIcon size={16}/> Back to portal
            </Link>
        </div>
    </div>
  )
}

export default LoginForm