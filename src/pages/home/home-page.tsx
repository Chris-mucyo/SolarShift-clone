import Header from "./components/header"
import StatsCounter from "./components/counter"
import Services from "./components/services"
import Products from "./components/products"
import { useEffect, useState } from "react"
import { FiHome, FiMapPin, FiZap } from "react-icons/fi"
import { PiTree } from "react-icons/pi";

export default function Home() {
    const stats = [
        { label: "Tons CO2 Offset", target: 12551, icon: FiMapPin, format: (value: number) => `${value.toLocaleString()}+` },
        { label: "Trees Equivalent", target: 200054, icon: PiTree, format: (value: number) => `${value.toLocaleString()}+` },
        { label: "kWh Generated", target: 92000000, icon: FiZap, format: (value: number) => `${Math.floor(value / 1000000)}M+` },
        { label: "Homes Powered", target: 2536, icon: FiHome, format: (value: number) => `${value.toLocaleString()}+` }
    ]

    const [counts, setCounts] = useState<number[]>(stats.map(() => 0))

    useEffect(() => {
        const durationMs = 1600
        const start = performance.now()

        const animate = (now: number) => {
            const progress = Math.min((now - start) / durationMs, 1)
            setCounts(stats.map((stat) => Math.floor(stat.target * progress)))

            if (progress < 1) {
                requestAnimationFrame(animate)
            }
        }

        const frame = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(frame)
    }, [])

    return (
        <>
            <Header />
            <StatsCounter />
            <Services />
            <Products />
            <section className="w-full bg-green-700 dark:bg-green-900 text-white flex items-center">
                <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                    <div>
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium">
                            Impact
                        </span>
                        <h1 className="text-3xl md:text-5xl font-bold text-gray-100 mt-4 mb-3">
                            Our Environmental Impact
                        </h1>
                        <p className="text-gray-200 text-sm md:text-lg mb-14 max-w-3xl mx-auto">
                            Together with our customers, we are making a measurable difference for the planet.
                        </p>
                    </div>
                    <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-y-15 gap-x-25 max-w-6xl mx-auto">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon
                            return (
                                <div key={stat.label}>
                                    <div className="w-15 h-15 mx-auto mb-6 rounded-lg bg-white/10 flex items-center justify-center">
                                        <Icon className="text-3xl text-white" />
                                    </div>
                                    <p className="text-5xl font-bold tracking-wide">{stat.format(counts[index])}</p>
                                    <p className="text-green-100 mt-3 text-md">{stat.label}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}