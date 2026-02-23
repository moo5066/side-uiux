export default function Form() {
    return (
        <div>
        <div className="flex justify-center m-20">
            <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 border border-gray-100">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Contact Us</h2>
                <form>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                            Name
                        </label>
                        <input className="shadow-sm appearance-none border border-gray-300 rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300" id="name" type="text" placeholder="Enter your name" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input className="shadow-sm appearance-none border border-gray-300 rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300" id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
                            Message
                        </label>
                        <textarea className="shadow-sm appearance-none border border-gray-300 rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 h-32 resize-none" id="message" placeholder="Enter your message"></textarea>
                    </div>
                    <div className="flex items-center justify-center">
                        <button className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 shadow-lg" type="button">
                            Submit
                        </button>
                    </div>
                </form>
            </div>

            </div>
            <div>
    <footer>
    <p className="text-gray-400 text-center text-gray-400 mt-40 border bordr-1px border-gray-300 p-2 w-100 ml-5 sm:ml-110 rounded-lg ">© 2024 Side UIUX. All rights reserved.</p>
    </footer>
</div>
        </div>
    )
}