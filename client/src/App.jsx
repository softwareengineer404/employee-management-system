import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import LoginLanding from "./pages/LoginLanding"

const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/login" element={ <LoginLanding/> }/>
        <Route element={<Layout />}/>
          <Route path="/dashboard" element={<Dashboard />}/>
        </Route>
      </Routes>
    </>
  )
}

export default App