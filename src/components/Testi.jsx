// export default function Testi() {
//     return(
//         <div className="grid grid-cols-1 sm:flex m-20">
// <div className="flex mt-10 ml-10 space-x-10 items-center  bg-blue-50 p-5 rounded-lg shadow-lg w-1/2">
//     <div>
//     <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyqLmMTExz57p6zewBdSvFhJ5v8oa_CIaaNQ&s" alt="image1" className="rounded-full w-40 h-50  object-fill"/>
//     <p className="text-gray-600 text-center">Maria Alonso</p>
//     </div>
//     <div className="w-50% text-gray-500">"This is how we need thank for your prepering"</div>
//     </div>      


// <div className="flex mt-10 ml-10 space-x-10 items-center bg-green-50 p-5 rounded-lg shadow-lg w-1/2">
//     <div>
//     <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbOvFc2VyYwBDKch3-pPvl4Gs6sLI3H8SZbQ&s" alt="image2" className="rounded-full w-40 h-50  object-fill"/>
//     <p className="text-gray-600 text-center">Victor Garcia</p>
//     </div>
//     <div className="w-50% text-gray-500">"I feel happy when i sow this Services"</div>
//     </div>    


// <div className="flex mt-10 ml-10 space-x-10 items-center bg-slate-50 p-5 rounded-lg shadow-lg w-1/2">
//     <div>
//     <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl2K8Co39lwnjFb4a2UgOToWgP07I3SOTMcg&s" alt="image1" className="rounded-full w-40 h-50  object-fill"/>
//     <p className="text-gray-600 text-center">krish Kapoor</p>
//     </div>
//     <div className="w-50% text-gray-500">"Special things hat we need come on this project"</div>
//     </div>      


// <div className="flex mt-10 ml-10 space-x-10 items-center bg-indigo-50 p-5 rounded-lg shadow-lg w-1/2">
//     <div>
//     <img src="https://discoverymood.com/wp-content/uploads/2020/04/Mental-Strong-Women-min.jpg" alt="image1" className="rounded-full w-40 h-50  object-fill"/>
//     <p className="text-gray-600 text-center">Anita Singh</p>
//     </div>
//     <div className="w-50% text-gray-500">"I think is beautiful project for you"</div>
//     </div>            
//         </div>
//     )
// }


import { useState } from "react";

export default function Testi() {
    const [active, setActive] = useState(null);

    const testimonials = [
        {
            name: "Maria Alonso",
            text: "This is how we need thank for your prepering",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyqLmMTExz57p6zewBdSvFhJ5v8oa_CIaaNQ&s",
            bg: "bg-blue-50"
        },
        {
            name: "Victor Garcia",
            text: "I feel happy when i sow this Services",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbOvFc2VyYwBDKch3-pPvl4Gs6sLI3H8SZbQ&s",
            bg: "bg-green-50"
        },
        {
            name: "krish Kapoor",
            text: "Special things hat we need come on this project",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl2K8Co39lwnjFb4a2UgOToWgP07I3SOTMcg&s",
            bg: "bg-slate-50"
        },
        {
            name: "Anita Singh",
            text: "I think is beautiful project for you",
            img: "https://discoverymood.com/wp-content/uploads/2020/04/Mental-Strong-Women-min.jpg",
            bg: "bg-indigo-50"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:flex m-20 gap-6">
            {testimonials.map((item, index) => (
                <div 
                    key={index} 
                    onClick={() => setActive(index)}
                    className={`flex mt-10 items-center p-5 rounded-lg shadow-lg cursor-pointer transition-all duration-300 flex-1 space-x-4 ${item.bg} ${active === index ? "border-2 border-blue-500 scale-105 opacity-100" : "opacity-50 hover:opacity-80 border-2 border-transparent"}`}
                >
                    <div className="flex-shrink-0 flex flex-col items-center">
                        <img src={item.img} alt={item.name} className="rounded-full w-20 h-20 object-cover"/>
                        <p className={`text-center mt-2 text-sm ${active === index ? "text-gray-800 font-bold" : "text-gray-500"}`}>{item.name}</p>
                    </div>
                    <div className={`text-sm ${active === index ? "text-gray-700" : "text-gray-400"}`}>"{item.text}"</div>
                </div>
            ))}
        </div>
    );
}



