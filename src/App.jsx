
import{Routes,Route} from 'react-router-dom'
import Home from "./pages/Home"
import User from "./pages/User"
import Admin from "./pages/Admin"
import Issuebook from './component/Issuebook'
import Returnbook from './component/Returnbook'
function App() {
 

  return (
  <>
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/user' element={<User/>}/>
    <Route path='/admin' element={<Admin/>}/>
    <Route path="/issue" element={<Issuebook />} />
    <Route path="/return" element={<Returnbook />} />
  </Routes>
  </>
        
  )
}

export default App
