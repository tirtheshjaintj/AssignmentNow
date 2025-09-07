import { TbArrowUpRight } from "react-icons/tb";

export default function Navbar() {
    return (
        <header className="flex w-full justify-between items-center px-6 py-4 md:px-8 md:py-6 relative z-10">
            <div className="flex items-center">
                <div className="text-3xl md:text-4xl italic font-bold text-white">Phurti</div>
                <div className="text-3xl md:text-4xl italic font-bold text-blue-400">.in</div>
            </div>

            <nav className="hidden md:flex items-center font-bold bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex space-x-8 text-white/80">
                    <a href="#" className="hover:text-white transition-colors">About</a>
                    <a href="#" className="hover:text-white transition-colors">Technology</a>
                    <a href="#" className="hover:text-white transition-colors">Industries</a>
                    <a href="#" className="hover:text-white transition-colors">Resources</a>
                </div>
            </nav>

            <div className="hidden md:flex items-center space-x-3">
                <button className="px-4 py-2 text-white bg-white/20 backdrop-blur-sm hover:bg-white/20 rounded-lg font-medium transition-colors">
                    Login
                </button>
                <button className="px-4 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors flex items-center space-x-1">
                    <span>Contact</span>
                    <span className="bg-white text-black p-1 font-bold rounded-lg"><TbArrowUpRight /></span>
                </button>
            </div>
        </header>
    );
}
