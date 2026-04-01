import React, { useState } from "react";
import { CiPhone } from "react-icons/ci";
const Header: React.FC = () => {
  const [bill, setBill] = useState(150);
  const savings = Math.round(bill * 13.26);
  const co2 = (bill * 0.075).toFixed(1);
  const payback = (10000 / (bill * 12)).toFixed(1);
  const taxCredit = 7500;

  return (
    <section className="w-full dark:bg-linear-to-br from-[#0b1220] via-[#0d1b2a] to-[#050b16] text-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 text-green-400 text-sm font-medium">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Go Solar Today
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight text-gray-950 dark:text-white">
            Power Your Home
            <br />
            <span className="bg-linear-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent">
              With Savings
            </span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-lg">
            Harness the power of the sun to reduce your energy bills and protect the environment.
            Professional installation, premium equipment, and savings you can count on.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="px-6 py-3 rounded-lg bg-green-500 hover:bg-green-600 transition font-semibold">
              Get Free Quote →
            </button>
            <button className="px-6 py-3 rounded-lg border border-gray-300 hover:border-gray-500 transition text-gray-800 dark:text-white">
              <CiPhone className="inline mr-2 text-green-500 text-2xl" />
              Call (555) 763-2748
            </button>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Join 10,000+ homeowners who switched to solar
          </p>

          <div className="mt-6 flex gap-12">
            <div>
              <p className="text-2xl font-bold text-green-400">25,038+</p>
              <p className="text-sm text-gray-500">Trees Saved</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-400">8,542+</p>
              <p className="text-sm text-gray-500">Tons CO2 Offset</p>
            </div>
          </div>
        </div>

        <div className="dark:bg-[#0f1a2b]/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl p-8 shadow-2xl w-full lg:w-150">
          <h3 className="text-xl text-gray-900 dark:text-white font-semibold">Estimate Your Savings</h3>
          <p className="text-gray-400 text-sm mt-1">
            See how much you could save with solar
          </p>

          <div className="mt-6">
            <label className="block text-sm dark:text-gray-200 text-gray-800 mb-2">Your State</label>
            <select className="w-full dark:bg-[#162235] border dark:border-gray-700 border-gray-300 rounded-lg px-4 py-3 text-gray-900 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Arizona</option>
              <option>California</option>
              <option>Texas</option>
              <option>Florida</option>
            </select>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-sm dark:text-gray-200 text-gray-800 mb-2">
              <span>Monthly Electric Bill</span>
              <span className="text-green-600 font-semibold">${bill}</span>
            </div>
            <input
              type="range"
              min={50}
              max={500}
              value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              className="w-full text-green-500 accent-green-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>$50</span>
              <span>$500</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-green-900/10 rounded-xl p-5">
              <p className="text-2xl font-bold text-green-600">
                ${savings.toLocaleString()}
              </p>
              <p className="text-sm text-green-600 mt-1">Annual Savings</p>
            </div>

            <div className="bg-green-900/10 rounded-xl p-5">
              <p className="text-2xl font-bold text-green-600">
                {co2} tons
              </p>
              <p className="text-sm text-green-300 mt-1">CO2 Offset/yr</p>
            </div>

            <div className="bg-orange-900/10 rounded-xl p-5">
              <p className="text-2xl font-bold text-orange-700">
                {payback} yrs
              </p>
              <p className="text-sm text-orange-500 mt-1">Payback Period</p>
            </div>

            <div className="bg-blue-900/10 rounded-xl p-5">
              <p className="text-2xl font-bold text-blue-600">
                ${taxCredit.toLocaleString()}
              </p>
              <p className="text-sm text-gray-400 mt-1">Federal Tax Credit</p>
            </div>
          </div>

          <button className="mt-8 w-full py-3 rounded-lg bg-green-500 hover:bg-green-600 transition font-semibold">
            Get Free Assessment
          </button>
        </div>
      </div>
    </section>
  );
};

export default Header;