import { useEffect, useRef, useState } from 'react'

export default function StatsCounter() {
  const [counts, setCounts] = useState([0, 0, 0, 0])
  const ref = useRef(null)
  const animated = useRef(false)

  const stats = [
    { value: 10, suffix: 'K+', label: 'Installations' },
    { prefix: '$', value: 50, suffix: 'M+', label: 'Saved for Customers' },
    { value: 98, suffix: '%', label: 'Customer Satisfaction' },
    { value: 50, suffix: ' States', label: 'States Served' },
  ]

  useEffect(() => {
    const DURATION = 1800
    const ease = (t: number): number => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        const start = performance.now()

        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1)
          const eased = ease(progress)
          setCounts(stats.map(s => Math.round(eased * s.value)))
          if (progress < 1) requestAnimationFrame(tick)
          else setCounts(stats.map(s => s.value))
        }

        requestAnimationFrame(tick)
      }
    }, { threshold: 0.3 })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative bg-gray-50 dark:bg-gray-800 border-y border-gray-200 dark:border-gray-800 py-12 px-4">
      {/* Green background - on top, wave inverted */}
      <div className="absolute inset-x-0 top-0 -mt-20 md:-mt-24 lg:-mt-42 pointer-events-none z-10">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="w-full h-full rotate-180">
          <path
            d="M0,0 L1440,0 L1640,60 C1200,20 960,100 720,60 C400,20 20,100 0,60 Z"
            className="fill-gray-50 dark:fill-gray-800"
          />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 z-20">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`flex flex-col items-center text-center px-6 py-4 ${
              i < stats.length - 1 ? 'border-r border-gray-200 dark:border-gray-800' : ''
            } ${i >= 2 ? 'border-t md:border-t-0 border-gray-200 dark:border-gray-800' : ''}`}
          >
            <span className="text-4xl font-semibold text-gray-900 dark:text-white leading-none mb-2">
              {stat.prefix ?? ''}{counts[i]}{stat.suffix}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}