import { MdWbSunny } from "react-icons/md"
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";
import { CiPhone } from "react-icons/ci";
import { CiMail } from "react-icons/ci";

export default function Footer() {
    return (
        <footer className="bg-gray-800 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start text-left space-y-10 md:space-y-0">

                    {/* Brand */}
                    <div className="max-w-xs">
                        <div className="flex items-center space-x-2">
                            <MdWbSunny className="text-2xl text-green-500" />
                            <a href="/" className="text-xl font-bold">
                                <span className="text-white">Solar</span>
                                <span className="text-green-500">Shift</span>
                            </a>
                        </div>
                        <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                            Harness the power of the sun. Save money. Save the planet.
                        </p>
                        <div className="flex items-center mt-5 space-x-3">
                            <div className="bg-gray-700 p-2 rounded-lg flex items-center justify-center cursor-pointer hover:bg-green-600 transition-colors duration-200">
                                <FaFacebook className="text-xl text-gray-400 hover:text-white transition-colors duration-200" />
                            </div>
                            <div className="bg-gray-700 p-2 rounded-lg flex items-center justify-center cursor-pointer hover:bg-green-600 transition-colors duration-200">
                                <FaLinkedin className="text-xl text-gray-400 hover:text-white transition-colors duration-200" />
                            </div>
                            <div className="bg-gray-700 p-2 rounded-lg flex items-center justify-center cursor-pointer hover:bg-green-600 transition-colors duration-200">
                                <FaXTwitter className="text-xl text-gray-400 hover:text-white transition-colors duration-200" />
                            </div>
                        </div>
                    </div>

                    {/* Solutions */}
                    <div>
                        <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">
                            Solutions
                        </h3>
                        <div className="flex flex-col space-y-2">
                            {[
                                { label: "Residential Solar", href: "/services/residential" },
                                { label: "Commercial Solar", href: "/services/commercial" },
                                { label: "Battery Storage", href: "/services/battery" },
                                { label: "EV Charging", href: "/services/ev" },
                            ].map((link) => (
                                <a key={link.href} href={link.href}
                                    className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">
                            Resources
                        </h3>
                        <div className="flex flex-col space-y-2">
                            {[
                                { label: "Savings Calculator", href: "/savings-calculator" },
                                { label: "Incentives & Rebates", href: "/incentives" },
                                { label: "Blog", href: "/blog" },
                                { label: "FAQ", href: "/faq" },
                            ].map((link) => (
                                <a key={link.href} href={link.href}
                                    className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">
                            Company
                        </h3>
                        <div className="flex flex-col space-y-2">
                            {[
                                { label: "About", href: "/about" },
                                { label: "Products", href: "/products" },
                                { label: "Pricing", href: "/pricing" },
                                { label: "Contact", href: "/contact" },
                            ].map((link) => (
                                <a key={link.href} href={link.href}
                                    className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">
                            Contact Us
                        </h3>
                        <div className="flex flex-col space-y-3">
                            <div className="flex items-start space-x-2 text-gray-400 text-sm">
                                <CiLocationOn className="text-green-500 text-lg mt-0.5 shrink-0" />
                                <span>123 Solar Street, Sunnytown, CA 90210</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-400 text-sm">
                                <CiPhone className="text-green-500 text-lg shrink-0" />
                                <span>(555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-400 text-sm">
                                <CiMail className="text-green-500 text-lg shrink-0" />
                                <span>info@solarshift.com</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom bar */}
                <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} SolarShift. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-6">
                        <a href="/privacy" className="text-gray-500 text-xs hover:text-white transition-colors duration-200">
                            Privacy
                        </a>
                        <a href="/terms" className="text-gray-500 text-xs hover:text-white transition-colors duration-200">
                            Terms of Service
                        </a>
                        <a href="/guide" className="text-gray-500 text-xs hover:text-white transition-colors duration-200">
                            Study Guide
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    )
}