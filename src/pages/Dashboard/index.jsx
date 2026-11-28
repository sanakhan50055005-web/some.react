import { Route, Routes } from 'react-router-dom'
import NoPage from '../../components/Misc/NoPage'

import Home from './Home'
import About from './About'
import Contact from './Contact'

const Dashboard = () => {
 return (
   <Routes>
     <Route path="/" element={<Home />} />
     <Route path="todos" element={<Home />} />
     <Route path="about" element={<About />} />
     <Route path="contact" element={<Contact />} />
     <Route path="*" element={<NoPage />} />
   </Routes>
 )
}

export default Dashboard