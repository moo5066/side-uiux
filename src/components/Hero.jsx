import { useState } from "react";
export default function Hero() {
    const [activeCard, setActiveCard] = useState(null);
    const side = [
        {
            title: "Sidebar",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
            comments: 34,
            more: "Learn More...",
        },
       
        {
            title: "Cards",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. .",
            comments: 12,
            more: "Learn More...",        },
        {
            title: "Buttons",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. .",
            comments: 45,
            more: "Learn More...",

        }
    ]
    return(
        <div className=""> 
            <div>
            <h1 className="text-6xl font-bold mt-60 text-center bg-gradient-to-r from-blue-500  to-slate-500 bg-clip-text text-transparent">Welcome to Side UIUX</h1>
            <p className="text-lg text-2xl mt-5 font-medium text-center text-blue-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, beatae repellendus! Soluta error cumque et.</p>
            <p className="text-sm sm:text-lg mt-4 ml-10 text-gray-600 text-center">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestiae adipisci ducimus vel corrupti, laudantium eligendi nisi id aliquam velit impedit?.</p>

            <div  className="flex w-100 m-5 justify-center transition-transform  hover:scale-105 duration-300">
                <button className="bg-gradient-to-r from-blue-400 to-slate-800 rounded-md text-white p-2 ">Get Started</button>
                <button className=" border border-slate-800  flex ml-5 p-2 text-slate-800 rounded-md">View Documentation</button>
            </div>
        </div>

    {/* card container */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10  justify-center items-center ml-10 items-center sm:ml-50">
            {side.map((side, key)=>(
                <div key={key} onClick={()=>setActiveCard(key)} className={` text-center  border border-gray-300 rounded-lg p-6 w-80  ${activeCard === key ? "hover:border-blue-500  transform hover:scale-105 shadow-lg transition-all duration-300" : "bg-white"}`}>
                    <div>
                  <div className="text-2xl font-bold text-center">{side.title}</div>
                  <div className={`mt-2 text-sm ${activeCard ===key ? "hover:text-black" : "text-gray-300"}`}>{side.description}</div>
                  <div className={`mt-2 text-2xl ${ activeCard === key ? "font-bold hover: bg-gradient-to-r from-blue-500  to-slate-500 bg-clip-text text-transparent" : "text-gray-300"}`}>{side.comments}</div>
                  <div className={`mt-2 font-medium  ${activeCard === key ? "hover:text-black" : "text-gray-300"}`}>{side.more}</div>
                    </div>
                 
                  

                </div>
            ))}
        </div>




        </div>
    )
}



// import { useState } from "react";

// export default function Hero() {
//     const [activeCard, setActiveCard] = useState(null);
//     const side = [
//         {
//             title: "Sidebar",
//             description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, beatae repellendus! Soluta error cumque et.",
//             comments: 34,
//             more: "Learn More",
//             MostThing:"true"
//         },
       
//         {
//             title: "Cards",
//             description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, beatae repellendus! Soluta error cumque et.",
//             comments: 12,
//             more: "Learn More",
//             MostThing:"false"
//         },
//         {
//             title: "Buttons",
//             description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, beatae repellendus! Soluta error cumque et.",
//             comments: 45,
//             more: "Learn More",
//             MostThing:"false"
//         }
//     ]
//     return(
//         <div className=""> 
//             <div>
//             <h1 className="text-6xl font-bold mt-60 text-center bg-gradient-to-r from-blue-500  to-slate-500 bg-clip-text text-transparent">Welcome to Side UIUX</h1>
//             <p className="text-lg text-2xl mt-5 font-medium text-center text-blue-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, beatae repellendus! Soluta error cumque et.</p>
//             <p className="text-sm sm:text-lg mt-4 ml-10 text-gray-600 text-center">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestiae adipisci ducimus vel corrupti, laudantium eligendi nisi id aliquam velit impedit?.</p>

//             <div  className="flex w-100 m-5 justify-center transition-transform  hover:scale-105 duration-300">
//                 <button className="bg-gradient-to-r from-blue-400 to-slate-800 rounded-md text-white p-2 ">Get Started</button>
//                 <button className=" border border-slate-800  flex ml-5 p-2 text-slate-800 rounded-md">View Documentation</button>
//             </div>
//         </div>

//     {/* card container */}

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10 justify-center items-center ml-10 items-center">
//             {side.map((item, key)=>(
//                 // Update active card state on click
//                 <div key={key} onClick={() => setActiveCard(key)} className={` text-center  border border-gray-300 rounded-lg p-6 w-80 cursor-pointer transition-all duration-300 ${activeCard === key ? "border-blue-500 scale-105 shadow-lg" : "bg-white hover:border-blue-300"}`}>
//                     <div>
//                   <div className="text-2xl font-bold text-center">{item.title}</div>
//                   <div className="mt-2 text-sm text-gray-600 text-center">{item.description}</div>
//                   <div className="mt-2">{item.comments}</div>
//                   <div className="mt-2">{item.more}</div>
//                   <div className="mt-2">{item.MostThing}</div>
//                     </div>
//                 </div>
//             ))}
//         </div>




//         </div>
//     )
// }