import MultipleScrollers from "./Scroller";
import { logos2, logos3 } from "./logos";

export default function ClientLogosSection() {
    return (
        <div className="min-h-screen w-full md:pt-[100px] pb-[100px] bg-[#141429] text-center relative overflow-hidden">
            <h2 className="text-4xl md:text-5xl p-5 md:p-10 font-bold text-white">
                See What People Are Building with Butternut AI
            </h2>
            <p className="text-base sm:text-lg px-5 md:px-10 text-center md:text-xl text-white/70 leading-relaxed whitespace-normal w-full mx-auto">
                From plumbing to coaching — Butternut helps all kinds of businesses get online, fast.
            </p>
            <MultipleScrollers
                logos={logos2}
                style={{
                    border: "2px solid #ffffff80",
                    backgroundColor: "black",
                    padding: "2px",
                    borderRadius: "10px",
                }}
            />
            <MultipleScrollers
                logos={logos3}
                style={{
                    border: "2px solid #ffffff80",
                    backgroundColor: "black",
                    padding: "2px",
                    borderRadius: "20px",
                }}
            />
        </div>
    );
}
