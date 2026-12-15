import React from 'react'
import {useLocation} from 'react-router-dom'

const Sidebar = () => {
    const { pathname } = useLocation
  return (
    <div>Sidebar</div>
  )
}

export default Sidebar