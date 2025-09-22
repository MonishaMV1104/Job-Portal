import { Route,Routes } from "react-router-dom"
import Home from "./page/Home"
import Applyjob from "./page/Applyjob"
import Applications from "./page/Applications"


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/apply-job/:id" element={<Applyjob/>}/>
        <Route path="/applications" element={<Applications/>}/>
      </Routes>
    </div>
  )
}

export default App
