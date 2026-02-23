export default function Navbar() {
    return(
    
        <nav className=" p-2  flex justify-around items-center border-b border-gray-200 shadow-lg rounded-sm fixed-top-0 w-full backdrop-blur-lg">
            <p className="text-xl font-bold text-gray-800">SIDE <span className="text-blue-500">UIUX</span></p>
       <ul className="text-gray-800 flex space-x-4  text-sm font-medium">
        <li ><a href="#">Home</a></li>
        <li className="text-blue-500"><a href="#">Sidebar</a></li>
        <li><a href="#">Features</a></li>
        <li className="text-blue-500"><a href="#">Cards</a></li>
       </ul>
        </nav>
    )
}