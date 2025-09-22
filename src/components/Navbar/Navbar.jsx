import React from 'react'

export default function Navbar() {
  return (
    <header className="w-full sticky top-0 z-60 bg-white ">
      <div className="container mx-auto px-4 w-full">
        <div className="flex w-[90%] items-center justify-between py-3">
          
          {/* Logo */}
          <div className="w-auto pl-20">
            <a href="/" className="block">
              <img
                src="/Logo1.webp"
                alt="Logo"
                width="140"
                height="54"
                className="w-[140px] h-[54px] object-contain"
              />
            </a>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-end">
            <nav className="hidden lg:flex items-center space-x-8">
              <ul className="flex pr-20 items-center space-x-6 text-black font-semibold text-sm tracking-wide">
                <li>
                  <a href="/solutions" className="hover:text-blue-600 transition">SOLUTIONS</a>
                </li>
                <li>
                  <a href="/industries" className="hover:text-blue-600 transition">INDUSTRIES</a>
                </li>
                <li>
                  <a href="/clone-apps" className="hover:text-blue-600 transition">CLONE APPS</a>
                </li>
                <li>
                  <a href="/features" className="hover:text-blue-600 transition">FEATURE</a>
                </li>
                <li>
                  <a href="/pricing" className="hover:text-blue-600 transition">PRICING</a>
                </li>
              </ul>

              {/* Contact Us button */}
              <a
                href="/contact"
                className="ml-6 border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
              >
                CONTACT US
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex flex-col space-y-1 cursor-pointer">
              <span className="w-6 h-0.5 bg-gray-800"></span>
              <span className="w-6 h-0.5 bg-gray-800"></span>
              <span className="w-6 h-0.5 bg-gray-800"></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
