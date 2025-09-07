import MultipleScrollers from "./Scroller";
import { TbArrowUpRight } from "react-icons/tb";
import { logos } from "./logos";

export default function Hero() {
    return (
        <main className="flex w-full flex-col md:flex-row md:items-center md:justify-between pt-10 md:p-10">
            {/* Left content */}
            <div className="w-full md:max-w-2xl space-y-6 md:space-y-8 pt-10 md:pt-20 md:pl-10 text-center md:text-left">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">
                    Take Control of <br /> Your Inventory
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-white/70 leading-relaxed whitespace-normal w-full max-w-md mx-auto md:mx-0 px-3 md:px-0">
                    An inventory management solution to digitally transform the landscape of your stocked inventory.
                </p>
                <button className="bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] hover:from-[#2563eb] hover:to-[#3b82f6] px-4 py-2 md:px-3 md:py-1 rounded-lg font-medium text-white inline-flex items-center space-x-3 transition-all shadow-md">
                    <span className="text-xl">Book a demo</span>
                    <span className="bg-white text-black p-1 font-bold rounded-lg"><TbArrowUpRight /></span>
                </button>

                {/* Client Logos */}
                <div className="flex items-center justify-center md:justify-start space-x-6 md:space-x-8 pt-6 md:pt-8 opacity-40">
                    <MultipleScrollers logos={logos} />
                </div>
            </div>

            {/* Right content - Dashboard mockup */}
            <div className="relative mt-12 md:mt-0 md:ml-12">
                <div className="relative max-w-[560px] h-[650px] md:h-[650px] rounded-2xl shadow-xl mx-auto">
                    <img
                        src="/doctor.jpg"
                        alt="Doctors"
                        className="w-full h-full object-cover rounded-2xl"
                    />
                    <div className="absolute top-2 sm:-left-10 bg-white/80 backdrop-blur-md rounded-lg shadow-lg flex items-center px-2 md:px-3 py-1.5">
                        <img src="shipment.svg" alt="" className="w-auto" />
                    </div>
                    <div className="absolute sm:left-[-200px] top-64 md:top-80 w-auto bg-white/80 backdrop-blur-md rounded-xl shadow-xl">
                        <img src="Status.svg" alt="" className="w-full" />
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-lg rounded-xl px-4 md:px-6 py-3 md:py-4 shadow-2xl text-white w-56 md:w-64">
                        <div className="flex items-center space-x-2 mb-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="font-medium text-sm">Shipment Received</span>
                        </div>
                        <div className="text-2xl md:text-3xl font-bold">$4,239</div>
                        <div className="flex justify-between items-center mt-3 text-xs text-gray-300">
                            <span>Due date</span>
                            <span>2 Days</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
