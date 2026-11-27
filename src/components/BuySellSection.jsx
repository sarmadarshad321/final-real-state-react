export default function BuySellSection() {
    return (
        <div className="bg-gray-50 py-6 sm:py-8 md:py-10">
            <div className="relative overflow-hidden min-h-[400px] sm:h-80 md:h-96 lg:h-[40rem]">
                {/* Background with clipPath */}
                <div
                    className="absolute inset-0"
                    style={{
                        clipPath: "polygon(0 10%, 100% 0, 100% 90%, 0 100%)",
                        WebkitClipPath: "polygon(0 10%, 100% 0, 100% 90%, 0 100%)",
                    }}
                >
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
                        style={{
                            backgroundImage:
                                'url("https://cdn.home-designing.com/wp-content/uploads/2019/07/dark-living-room.jpg")',
                        }}
                    ></div>
                    {/* Blue Overlay */}
                    <div className="absolute inset-0 bg-[rgb(94,147,188)]/60"></div>
                </div>
                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8 py-8">
                    {/* Small Heading */}
                    <p className="text-white text-sm sm:text-base font-semibold mb-3 sm:mb-4">Buy or Sell</p>
                    {/* Main Heading */}
                    <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-4xl leading-tight sm:leading-snug mb-6 sm:mb-8 text-center px-2">
                        <span className="block sm:whitespace-nowrap tracking-wide">
                            Looking to Buy a new property or Sell an existing one?
                        </span>
                        <span className="block mt-1 sm:mt-2">
                            RealHomes provides an easy solution!
                        </span>
                    </h1>
                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none justify-center mx-auto">
                        <button className="bg-blue-600 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-md transition duration-300 text-base min-h-[44px] w-full sm:w-auto">
                            Submit Property
                        </button>
                        <button className="bg-white hover:bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-md border border-gray-300 transition duration-300 text-base min-h-[44px] w-full sm:w-auto">
                            Browse Properties
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}