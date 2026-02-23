import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import  Testi from './components/Testi.jsx'
import Hero from './components/Hero.jsx'
import Form from './components/Form.jsx'
export default function App() {
  return(
    <div className="flex">
      <Sidebar/>
      <div className="w-full">
        <Navbar/>
        <Hero/>
        <Testi/>
        <Form/>
      </div>
    </div>
  )
}