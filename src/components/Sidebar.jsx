// import { ToggleRight } from "lucide-react"


// import { useState } from "react"

// export default function Sidebar() {
//   // State to manage the open/close status of the sidebar
//   const [isOpen, setIsOpen] = useState(true);
 
//   return(
//     // <div className="m-10 h-full text-xl font-medium border border-r-1">
//     // Sidebar container with dynamic width and padding based on isOpen state
//     <div className={`h-full text-xl font-small border-r border-gray-300 transition-all duration-300 ${isOpen ? "w-64 p-10" : "w-20 p-4"}`}>
//       <div className="flex justify-end">
     
//         {/* Toggle button to switch sidebar state */}
//         <ToggleRight onClick={() => setIsOpen(!isOpen)} className="text-xl text-black cursor-pointer"/>
//       </div>
//       {/* Menu items, hidden when sidebar is closed */}
//       <div className={`space-y-10 mt-20 ${!isOpen && "hidden"}`}>
//         <div>Dashboard</div>
//         <div>Services</div>
//         <div>Messages</div>
//         <div>Settings</div>
//       </div>
     
//       {/* Additional concepts section, hidden when sidebar is closed */}
//       <div className={`space-y-10 mt-50 ${!isOpen && "hidden"}`}> 
//          <p>Concepts:</p>
//         <div>Static UI</div>
//         <div>No logic</div>
//         <div>Tailwind </div>
//       </div>
//     </div>
//   )
// }


import { ToggleRight } from "lucide-react"
import { useState } from "react"



export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [active, setActive] = useState("Dashboard");


  const menuItems = ["Dashboard", "Services", "Messages", "Settings"];
  const conceptItems = ["Static UI", "No logic", "Tailwind"];
  const shaqeeItems = ["mo UI", "1 logic", "kays"];
  const mooItems = [" Mohamed", "Abdulkadir", "Abdullahi"];
  const jama= ["SIMAD, SIU,UMADDA"];

  return(
    // <div className="m-10 h-full text-xl font-medium border border-r-1">
        // className={`h-full text-xl font-small border-r border-gray-300 transition-all duration-300 ${isOpen ? "w-64 p-10" : "w-20 p-4"}`

    <div className={`min-h-screen border-r border-gray-300 text-xl font-medium transition-all duration-300 ${isOpen ? "w-64 p-10 bg-gradient-to-r from-blue-500 to-slate-500 text-white" : "w-20 p-4 bg-blue-500"} `}>
      <div className="flex justify-end">
        <ToggleRight onClick={() => setIsOpen(!isOpen)} className="text-white text-xl cursor-pointer"/>
      </div>
      <div className={`space-y-10 mt-20 ${!isOpen && "hidden"}`}>
        {menuItems.map((item) => (
          <div 
            key={item} 
            onClick={() => setActive(item)} 
            className={`cursor-pointer transition-transform duration-200 ${active === item ? "font-bold scale-105" : "hover:opacity-80"}`}
          >
            {item}
          </div>
        ))}
      </div>
     
      <div className={`space-y-10 mt-50 ${!isOpen && "hidden"}`} >
         <p>Concepts:</p>
        {conceptItems.map((item) => (
          <div 
            key={item} 
            onClick={() => setActive(item)} 
            className={`cursor-pointer p-2 rounded-lg transition-all duration-200 ${active === item ? "border border-white scale-105" : "hover:opacity-80"}`}
          >
            {item}
          </div>
        ))}
      </div>
 
          
     
      </div>
  
  )
}