export default function Products() {
    return (
        <>
            <section className="w-full dark:bg-gray-800 text-whiteitems-center">
                <div className="max-w-7xl mx-auto px-6 py-20 text-center gap-16 items-center">
                    <div>
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 text-green-600 text-sm font-medium">
                            Products
                        </span>
                        <br /><br />
                        <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                            Premium Solar Equipment
                        </h1>
                        <p className="text-gray-700 text-xl dark:text-gray-500 mb-10 max-w-3xl mx-auto">
                            We partner with industry-leading manufacturers to deliver the highest quality solar panels, inverters, and batteries.
                        </p>
                    </div>
                </div>
                <div className="w-full flex justify-center px-6 pb-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl place-items-center">
                        <div className="dark:bg-[#0f1a2b]/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop"
                                alt="SunPower Maxeon 6 solar panels"
                                className="w-full h-56 object-cover"
                            />
                            <div className="p-6 md:p-8 text-left">
                                <h3 className="text-xl text-gray-900 dark:text-white font-semibold">SunPower Maxeon 6</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 leading-relaxed">
                                    Industry-leading efficiency with an unmatched 40-year warranty. Ideal for homeowners who want the best performance per square foot.
                                </p>
                                <div className="mt-5 flex gap-3">
                                    <button className="px-5 rounded-lg dark:bg-gray-700">
                                       <h1 className="text-gray-800 dark:text-white font-bold">600W</h1>
                                       <p className="text-gray-400 text-sm">Wattage</p>
                                    </button>
                                    <button className="px-5 rounded-lg dark:bg-gray-700">
                                       <h1 className=" text-gray-800 dark:text-white font-bold">21.3%</h1>
                                       <p className="text-gray-400 text-sm">Efficiency</p>
                                    </button>
                                    <button className="px-5 rounded-lg   dark:bg-gray-700">
                                        <h1 className=" text-gray-800 dark:text-white font-bold">25yr</h1>
                                        <p className="dark:text-gray-400 text-gray-600 text-sm">Warranty</p>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="dark:bg-[#0f1a2b]/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&h=400&fit=crop"
                                alt="SunPower Maxeon 6 solar panels"
                                className="w-full h-56 object-cover"
                            />
                            <div className="p-6 md:p-8 text-left">
                                <h3 className="text-xl text-gray-900 dark:text-white font-semibold">LG NeON H+</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 leading-relaxed">
                                    Excellent value with high efficiency and proven reliability. A top choice for residential installations across the country.
                                </p>
                                <div className="mt-5 flex gap-3">
                                    <button className="px-5 rounded-lg dark:bg-gray-700">
                                       <h1 className="text-gray-800 dark:text-white font-bold">600W</h1>
                                       <p className="text-gray-400 text-sm">Wattage</p>
                                    </button>
                                    <button className="px-5 rounded-lg dark:bg-gray-700">
                                       <h1 className=" text-gray-800 dark:text-white font-bold">21.3%</h1>
                                       <p className="text-gray-400 text-sm">Efficiency</p>
                                    </button>
                                    <button className="px-5 rounded-lg   dark:bg-gray-700">
                                        <h1 className=" text-gray-800 dark:text-white font-bold">25yr</h1>
                                        <p className="dark:text-gray-400 text-gray-600 text-sm">Warranty</p>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="dark:bg-[#0f1a2b]/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&h=400&fit=crop"
                                alt="SunPower Maxeon 6 solar panels"
                                className="w-full h-56 object-cover"
                            />
                            <div className="p-6 md:p-8 text-left">
                                <h3 className="text-xl text-gray-900 dark:text-white font-semibold">Canadian Solar HiKu7</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 leading-relaxed">
                                    High-wattage panels designed for commercial installations. Maximize power output with fewer panels and lower installation costs.
                                </p>
                                <div className="mt-5 flex gap-5">
                                    <button className="px-5 rounded-lg dark:bg-gray-700">
                                       <h1 className="text-gray-800 dark:text-white font-bold">600W</h1>
                                       <p className="text-gray-400 text-sm">Wattage</p>
                                    </button>
                                    <button className="px-5 rounded-lg dark:bg-gray-700">
                                       <h1 className=" text-gray-800 dark:text-white font-bold">21.3%</h1>
                                       <p className="text-gray-400 text-sm">Efficiency</p>
                                    </button>
                                    <button className="px-5 rounded-lg   dark:bg-gray-700">
                                        <h1 className=" text-gray-800 dark:text-white font-bold">25yr</h1>
                                        <p className="dark:text-gray-400 text-gray-600 text-sm">Warranty</p>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}