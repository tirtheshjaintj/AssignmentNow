export default function ScrollIndicator() {
    return (
        <div className="absolute bottom-10 md:bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-white/30 rounded-full flex justify-center items-start p-1">
                <div className="w-1 h-3 bg-white/50 rounded-full animate-bounce"></div>
            </div>
        </div>
    );
}
