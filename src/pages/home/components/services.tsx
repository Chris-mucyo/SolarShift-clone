import { MdOutlineWbSunny } from "react-icons/md";
import { GrOrganization } from "react-icons/gr";
import { LiaToolsSolid } from "react-icons/lia";
import { CiBatteryEmpty } from "react-icons/ci";
import { RiFileCopy2Line } from "react-icons/ri";
import { AiOutlineHome } from "react-icons/ai";


export default function Services() {
  return (
    <section className="w-full min-h-screen dark:bg-gray-950 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 text-green-600 text-sm font-medium">
            Services
          </span> 
          <br /><br />
        </div>

        <h2 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Complete Solar Solutions
        </h2>
        <p className="text-gray-700 text-xl dark:text-gray-500 mb-10 max-w-3xl mx-auto">
          From initial consultation to ongoing maintenance, we handle every aspect of your solar <br /> energy journey.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mx-auto ">
          <div className="group bg-white dark:bg-gray-900 rounded-xl hover:shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="w-14 h-14 bg-green-400/15 dark:bg-green-800/50 rounded-2xl flex items-center justify-center shadow-lg mb-6">
              <MdOutlineWbSunny className="text-2xl text-green-500" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-left">Residential Solar</h3>
            <p className="text-gray-600 dark:text-gray-300 text-left leading-relaxed">
              Custom-designed rooftop solar systems for homeowners. Reduce your electricity bills by up to 90% with a system tailored to your home's energy needs.
            </p>
          </div>

          <div className="group bg-white dark:bg-gray-900 rounded-xl hover:shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="w-14 h-14 bg-green-400/15 dark:bg-green-800/50 rounded-2xl flex items-center justify-center shadow-lg mb-6">
              <GrOrganization className="text-2xl text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-left">Commercial Solar</h3>
            <p className="text-gray-600 dark:text-gray-300 text-left leading-relaxed">
              Scalable solar solutions for businesses of all sizes to reduce energy costs and carbon footprint.
            </p>
          </div>

          <div className="group bg-white dark:bg-gray-900 rounded-xl hover:shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="w-14 h-14 bg-green-400/15  dark:bg-green-800/50 rounded-xl flex items-center justify-center mb-6">
              <CiBatteryEmpty className="text-2xl text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-left">Battery Storage</h3>
            <p className="text-gray-600 dark:text-gray-300 text-left leading-relaxed">
              Store excess solar energy for use during nighttime or power outages with our advanced battery systems.
            </p>
          </div>

          <div className="group bg-white dark:bg-gray-900 rounded-xl hover:shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="w-14 h-14 bg-green-400/15 dark:bg-green-800/50 rounded-2xl flex items-center justify-center shadow-lg mb-6">
              <LiaToolsSolid className="text-2xl text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-left">Solar Maintenance</h3>
            <p className="text-gray-600 dark:text-gray-300 text-left leading-relaxed">
              Keep your system performing at peak efficiency with our comprehensive maintenance plans. Regular inspections, cleaning, and monitoring included.
            </p>
          </div>

          <div className="group bg-white dark:bg-gray-900 rounded-xl hover:shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="w-14 h-14 bg-green-400/15 dark:bg-green-800/50 rounded-2xl flex items-center justify-center shadow-lg mb-6">
              <RiFileCopy2Line className="text-2xl text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-left">Energy Audits</h3>
            <p className="text-gray-600 dark:text-gray-300 text-left leading-relaxed">
              Professional assessment of your property's energy consumption and solar potential. Get a detailed report with personalized recommendations.
            </p>
          </div>

          <div className="group bg-white dark:bg-gray-900 rounded-xl hover:shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="w-14 h-14 bg-green-400/15 dark:bg-green-800/50 rounded-2xl flex items-center justify-center mb-6">
              <AiOutlineHome className="text-2xl text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-left">Roof Assessment</h3>
            <p className="text-gray-600 dark:text-gray-300 text-left leading-relaxed">
              Comprehensive evaluation of your roof's condition, orientation, and suitability for solar panel installation before any work begins.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}