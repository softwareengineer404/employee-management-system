import React from 'react'
import {useLocation} from 'react-router-dom'
import { dummyProfileData } from '../assets/assets'
const Sidebar = () => {
    const { pathname } = useLocation()
    const [userName, setUserName] = useState("")
    const [mobileOpen, setMobileOpen] = useState(false)
    useEffect(()=>{
        setUserName(dummyProfileData.firstName + " " +
        dummyProfileData.lastName
        )
    },[])
  return (
    <div>Sidebar</div>
  )
}

export default Sidebar