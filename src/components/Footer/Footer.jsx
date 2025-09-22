import React from 'react'

export default function Footer() {
  return (
    <div className='lg:mx-30 '>
      <footer className=" text-gray-800 py-12">
        <div className="container mx-auto px-4 space-y-12">
          {/* Top Section */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Logo & Certificates */}
          <div className="lg:w-1/3  space-y-4 text-center lg:text-left">
            <img src="/Logo1.webp" alt="Logo" className="mx-auto w-50 lg:mx-0" loading="lazy" />
            <p>Empowering Future Mobility with Innovation.</p>

            <div className="mt-4">
              <h2 className="font-semibold mb-2">CERTIFICATES</h2>
              <div className="flex gap-4 justify-center lg:justify-start">
                <img src="/ISO-2022.webp" alt="certificate" loading="lazy" className="h-12" />
                <img src="/ISO-2015.webp" alt="certificate" loading="lazy" className="h-12" />
              </div>
            </div>

            <div className="mt-4">
              <h3 className="flex items-center justify-center lg:justify-start gap-2 mb-1">
                <img src="/email-us.webp" alt="email" className="h-6" loading="lazy" /> Email Us:
              </h3>
              <a href="mailto:sales@mobilityinfotech.com" className="text-green-600 hover:underline">
                sales@mobilityinfotech.com
              </a>
            </div>
          </div>

          {/* Quick Links / Products / Addresses */}
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center sm:text-left">
            <div>
              <h2 className="font-semibold mb-2">Quick Links</h2>
              <ul className="space-y-1">
                <li><a href="/about" className="hover:text-green-600">About Us</a></li>
                <li><a href="/best-taxi-dispatch-software" className="hover:text-green-600">Solutions</a></li>
                <li><a href="/pricing" className="hover:text-green-600">Pricing</a></li>
                <li><a href="/blog" className="hover:text-green-600">Our Blogs</a></li>
                <li><a href="/contact" className="hover:text-green-600">Contact Us</a></li>
                <li><a href="/media" className="hover:text-green-600">Media</a></li>
              </ul>
            </div>

            <div>
              <h2 className="font-semibold mb-2">Products</h2>
              <ul className="space-y-1">
                <li><a href="/" className="hover:text-green-600">App Builder</a></li>
                <li><a href="/custom-app-development" className="hover:text-green-600">Custom App</a></li>
                <li><a href="/" className="hover:text-green-600">Chatbot Builder</a></li>
                <li><a href="/" className="hover:text-green-600">App Integration</a></li>
                <li><a href="/" className="hover:text-green-600">Super App</a></li>
              </ul>
            </div>

            <div>
              <h2 className="font-semibold mb-2">Addresses</h2>
              <p><strong>India:</strong> DLF Phase 2, Sector 25, Gurugram, Haryana, India 122022</p>
              <p className="mt-2"><strong>Taiwan:</strong> 16F, No. 19, Alley 31, Lane 743, Section 5, Zhongxiao East Road, Xinyi District, Taipei City</p>
              <p className="mt-2"><strong>US:</strong> 16192 Coastal Highway, Lewes, Delaware 19958, County of Sussex</p>
              <p className="mt-2"><strong>Italy:</strong> Viale D’Agostino 51, Imola (BO) 40026</p>
            </div>
          </div>
        </div>

        {/* GoodFirms & Company Logos */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="w-full  lg:w-1/3">
            <iframe
              title="GoodFirms Widget"
              src="https://widget.goodfirms.co?cid=161173&wt=goodfirms-widget-t3&wp=star-basic"
              frameBorder="0"
              width="100%"
              height="100"
              scrolling="no"
            />
          </div>
          <div className="w-full lg:w-2/3 flex flex-wrap justify-center lg:justify-end gap-4">
            {[
              "/footer-company-11.webp",
              "/footer-company-5.webp",
              "/footer-company-9.webp",
              "/footer-company-1.webp",
              "/footer-company-2.webp",
              "/footer-company-4.webp",
              "/footer-company-6.webp",
              "/footer-company-7.webp",
              "/footer-company-8.webp",
              "/footer-company-10.webp",
            ].map((src, idx) => (
              <img key={idx} src={src} alt="company" loading="lazy" className="h-12" />
            ))}
          </div>
        </div>

        {/* Social & Policy */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t pt-4">
          {/* Social */}
          <ul className="flex gap-4 justify-center md:justify-start">
            <li>
              <a href="https://www.facebook.com/profile.php?id=61565074738395" target="_blank" aria-label="Facebook" className="hover:text-green-600">
                <i className="fab fa-facebook-f" />
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/mobility_infotech/" target="_blank" aria-label="Instagram" className="hover:text-green-600">
                <i className="fab fa-instagram" />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/mobility-infotech-pvt-ltd/" target="_blank" aria-label="LinkedIn" className="hover:text-green-600">
                <i className="fab fa-linkedin-in" />
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@MobilityInfotech" target="_blank" aria-label="YouTube" className="hover:text-green-600">
                <i className="fab fa-youtube" />
              </a>
            </li>
          </ul>

          {/* Policies */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-end text-sm">
            <a href="/privacy-policy?tab=privacy" className="hover:text-green-600">Privacy Policy</a>
            <a href="/privacy-policy?tab=conditions" className="hover:text-green-600">Terms & Condition</a>
            <a href="/privacy-policy?tab=cookies" className="hover:text-green-600">Cookies Policy</a>
          </div>
        </div>
      </div>
    </footer>
 
 
    </div>
  )
}
