import React from "react";
import Slider from "react-slick";
import FAQ from "../FAQ/FAQ";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Logos data
const logos = [
  { src: "https://carvaanofficial.com//logo/5865748073.webp", alt: "India", country: "India" },
  { src: "https://carvaanofficial.com//logo/4755176735.webp", alt: "Ivory Coast", country: "Ivory Coast" },
  { src: "https://carvaanofficial.com//logo/1302821483.webp", alt: "UK", country: "UK" },
  { src: "https://carvaanofficial.com//logo/7623403977.webp", alt: "Germany", country: "Germany" },
  { src: "https://carvaanofficial.com//logo/7074874169.webp", alt: "USA", country: "USA" },
  { src: "https://carvaanofficial.com//logo/5500317717.webp", alt: "India", country: "India" },
  { src: "https://carvaanofficial.com//logo/2109159941.webp", alt: "Belgium", country: "Belgium" },
  { src: "https://carvaanofficial.com//logo/2292867123.webp", alt: "USA", country: "USA" },
  { src: "https://carvaanofficial.com//logo/9928513298.webp", alt: "Philippines", country: "Philippines" },
];

// Features data
const features = [
  {
    img: "/land2-rider-1.webp",
    title: "Rider & Driver Apps",
    desc: "Branded Android and iOS apps with seamless onboarding, intuitive UI, ride booking, trip tracking, and essential features.",
  },
  {
    img: "/land2-rider-2.webp",
    title: "Real-Time Tracking",
    desc: "Monitor trips live to enhance passenger safety, operational efficiency, and real-time transparency for customers.",
  },
  {
    img: "/land2-rider-3.webp",
    title: "In-App Notifications",
    desc: "Keep users engaged with real-time alerts about ride confirmations, driver arrival, and other essential updates.",
  },
  {
    img: "/land2-rider-4.webp",
    title: "Payment Gateway Integration",
    desc: "Securely accept payments via cards, wallets, and cash with seamless integration of trusted payment gateways.",
  },
  {
    img: "/land2-rider-5.webp",
    title: "Auto & Manual Dispatching",
    desc: "Assign the nearest driver automatically or manually dispatch for scheduled trips, ensuring flexible ride management.",
  },
  {
    img: "/land2-rider-6.webp",
    title: "Admin Dashboard & Analytics",
    desc: "Track revenue, trip volumes, user activity, and driver performance with advanced analytics for data-driven decisions.",
  },
];

export default function Home() {
  const settings = {
  dots: false,
  infinite: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,       // no delay between slides
  speed: 5000,            // control speed of continuous scroll
  cssEase: "linear",      // makes it smooth
  arrows: false,
  pauseOnHover: false,
  responsive: [
    { breakpoint: 1280, settings: { slidesToShow: 4 } },
    { breakpoint: 768, settings: { slidesToShow: 2 } },
    { breakpoint: 480, settings: { slidesToShow: 1 } },
  ],
};


  return (
    <>
      {/* Hero Banner */}
      <section className="land-2-banner header-gap bg-gradient-to-b from-[#d2e4ff] to-transparent py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Advanced Taxi Dispatch Software
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              Empower your taxi business with a fully customizable solution. Get a
              taxi driver app, taxi rider app, taxi dispatcher panel, and taxi
              admin dashboard — all seamlessly integrated to streamline operations.
            </p>

            <span className="block text-sm md:text-base text-gray-700 mb-6">
              21 Days Free Trial | No Credit Card Required
            </span>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
              <a
                href="/best-taxi-dispatch-software"
                className="px-6 py-3 rounded-md bg-gradient-to-r from-blue-700 to-green-600   text-white font-medium hover:bg-blue-700 transition"
              >
                Book Free Demo
              </a>
              <a
                href="/features/taxi-software"
                className="px-6 py-3 rounded-md bg-gray-200 text-gray-900 font-medium hover:bg-gray-300 transition"
              >
                Explore Features
              </a>
            </div>

            <img
              src="/land2-banner.webp"
              alt="Taxi Dispatch Software"
              className="max-w-4xl ml-45 h-auto"
            />
          </div>
        </div>
      </section>

      {/* Trusted Logos Section */}
    <section className="py-12 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 text-center">
    <span className="block text-gray-700 text-lg font-medium mb-8">
      Trusted by 1,000+ Companies Worldwide
    </span>

    {/* First Row */}
    <Slider {...settings}>
      {logos.map((logo, i) => (
        <div key={i} className="px-4">
          <div className="teamlogo-box flex flex-col items-center">
            <img
              src={logo.src}
              alt={logo.alt}
              className="w-40 h-24 object-contain mb-2"
              loading="lazy"
            />
            <span className="text-sm text-gray-600">{logo.country}</span>
          </div>
        </div>
      ))}
    </Slider>

    {/* Second Row (reverse direction) */}
    <Slider {...{ ...settings, rtl: true }}>
      {logos.map((logo, i) => (
        <div key={i} className="px-4">
          <div className="teamlogo-box flex flex-col items-center">
            <img
              src={logo.src}
              alt={logo.alt}
              className="w-40 h-24 object-contain mb-2"
              loading="lazy"
            />
            <span className="text-sm text-gray-600">{logo.country}</span>
          </div>
        </div>
      ))}
    </Slider>
  </div>
</section>


      {/* Why Choose Section */}
      <section className="landing2-go py-16 bg-[#d2e4ff]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
                Why Pick a White Label Taxi Dispatch Solution?
              </h2>
              <span className="block text-lg text-gray-700 mb-4">
                Your Brand, Our Technology—A Winning Combination
              </span>
              <p className="text-gray-600 mb-6">
                Skip the hassle of building from scratch. Our white-label taxi
                dispatch solution delivers a fully production-ready platform that
                seamlessly integrates with your brand, logo, colors, and domain.
                Upgrade your fleet operations with a powerful Taxi Dispatch
                Software Solution, featuring real-time tracking, automation, and
                flexible subscriptions. Focus on scaling your taxi business while
                we handle the technical complexities.
              </p>
              <a
                href="/best-taxi-dispatch-software"
                className="inline-block px-6 py-3 rounded-md bg-gradient-to-r from-blue-700 to-green-600   text-white font-medium hover:bg-blue-700 transition"
              >
                Get Started
              </a>
            </div>

            <div className="flex justify-center">
              <img
                src="/land2-go.webp"
                alt="whitelabel"
                className="max-w-sm w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-4 bg-gray-50 p-5 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-14 h-14 object-contain"
                  loading="lazy"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-6 py-3 rounded-md bg-gradient-to-r from-blue-600 to-green-600   hover:shadow-xl   text-white font-medium  transition">
              Schedule a Free Demo
            </button>
            <a href="/features/taxi-software">
              <button className="px-6 py-3 rounded-md border border-gray-300 bg-white text-gray-900 font-medium hover:bg-gray-100 transition">
                Explore More
              </button>
            </a>
          </div>
        </div>
 

      </section>
             {/* Stay Connected Section */}
<section className="land2-market mt-10 mx-20 rounded-2xl mb-5 py-16 bg-gray-50" style={{backgroundImage: 'url(/motion-speed-effect-with-city-night.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
  <div className="max-w-7xl mx-auto px-4">
    <div className="text-center md:text-left md:max-w-2xl ">
      <label className="uppercase text-xs p-1 rounded-2xl tracking-wide text-white bg-gradient-to-r from-red-600 to-yellow-400 font-medium">
        Take Action
      </label>
      <h3 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
        <span className="">Stay Connected</span> with your market
      </h3>
      <p className="text-white mb-6">
        Partner with Mobility Infotech to streamline operations, boost efficiency, 
        and future-proof your taxi business.
      </p>
      <button className="px-6 py-3 rounded-md bg-white text-blue-600 font-medium border border-blue-600 hover:bg-gradient-to-r from-blue-700 to-green-600   hover:text-white transition">
        Get in touch
      </button>
    </div>
  </div>
</section>
{/* What You Get Section */}
<section className="land2-get-area bg-[#d2e4ff] mx-20 rounded-2xl py-16 ">
  <div className="max-w-7xl mx-auto px-4 ">
    <div className="land2-get-details">
      <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
          What You Get
        </span>
      </h3>
      <span className="block text-lg text-gray-700 mb-4">
        Everything you need to manage your taxi business efficiently
      </span>
      <p className="text-gray-600 max-w-4xl ">
        Boost your taxi operations with our advanced AI-based taxi dispatch solution, 
        seamlessly improving customer experience and enhancing driver efficiency. 
        Here’s what you’ll get:
      </p>
    </div>
  </div>
</section>


{/*passenger app*/}
<section className="mt-10 py-16">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="flex justify-center mb-12">
      <div className="lg:w-6/12 text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500  bg-clip-text text-transparent   mb-4">
          Passenger App
        </h2>
        <p className="text-gray-600 text-lg">
          Our user-friendly taxi app is developed and designed to make the booking process effortless and convenient for your customers.
        </p>
      </div>
    </div>

    {/* Features + Image */}
    <div className="flex flex-col w-6xl ml-40  lg:flex-row items-center lg:items-start gap-12">
      {/* Left: Features */}
      <div className="lg:w-lg lg:h-lg flex flex-col gap-6 order-2  lg:order-1">
        {[
          {
            icon: "/land2-app-logo-1.webp",
            title: "Quick & Easy Booking",
            desc: "Let customers book rides anytime, anywhere, in seconds—no calls or waiting—ensuring a hassle-free experience."
          },
          {
            icon: "/land2-app-logo-2.webp",
            title: "Fare Estimates",
            desc: "Provide transparent, upfront fare estimates, giving users peace of mind before confirming their ride with no unexpected charges."
          },
          {
            icon: "/land2-app-logo-3.webp",
            title: "Real-Time Driver Tracking",
            desc: "Allow passengers to track their driver’s location in real-time, enhancing convenience and safety throughout the journey."
          },
          {
            icon: "/land2-app-logo-4.webp",
            title: "Multiple Payment Methods",
            desc: "Support payments via cash, credit/debit cards, and digital wallets, ensuring a seamless and flexible payment experience for users."
          }
        ].map((feature, i) => (
          <div key={i} className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <img
              loading="lazy"
              src={feature.icon}
              alt={feature.title}
              className="w-10 h-10 object-contain"
            />
            <div>
              <h4 className="text-lg font-semibold mb-1">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Right: Image */}
      <div className="lg:w-7/12 h-[535px] rounded-2xl bg-[#b9d3ed] order-1 lg:order-2 flex justify-center lg:justify-end">
        <img
          loading="lazy"
          src="/land2-apps-1.webp"
          alt="apps"
          className="max-w-md lg:max-w-md  h-auto rounded-lg m-20 "
        />
      </div>
    </div>

    {/* CTA Button */}
    <div className="flex justify-center mt-12">
      <button className="bg-gradient-to-r from-blue-600 to-green-600   hover:shadow-xl text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-300">
        SCHEDULE A FREE DEMO
      </button>
    </div>
  </div>
</section>




{/* Driver App Section */}
<section className="bg-[#d2e4ff]  py-16">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="flex justify-center mb-12">
      <div className="lg:w-6/12 text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
          Driver App
        </h2>
        <p className="text-gray-600 text-lg">
          Equip your drivers with essential tools to ensure seamless service and increased productivity.
        </p>
      </div>
    </div>

    {/* App Image and Features */}
    <div className="flex flex-col lg:flex-row items-center  gap-4">
      {/* Left: App Image */}
      <div className="lg:w-7/12 h-[535px]  flex justify-center lg:justify-center pl-0 ">
        <img
          loading="lazy"
          src="/land2-apps-2.webp"
          alt="Driver App"
          className="max-w-md lg:max-w-full bg-white p-10   rounded-2xl shadow-lg"
        />
      </div>

      {/* Right: Features */}
      <div className="lg:w-4/12 h-[535px] mr-40 justify-start  flex flex-col gap-6">
        {[
          {
            icon: "/land2-app-logo-1.webp",
            title: "Trip Requests",
            desc: "Receive ride requests instantly, with an option to accept or decline in one tap for quick decision-making."
          },
          {
            icon: "/land2-app-logo-2.webp",
            title: "Built-in Navigation Support",
            desc: "Integrated GPS and real-time traffic updates guide drivers to destinations efficiently and minimize delays."
          },
          {
            icon: "/land2-app-logo-3.webp",
            title: "Earnings Tracking",
            desc: "Monitor daily earnings, completed trips, bonuses, and performance data on an intuitive, clean dashboard."
          },
          {
            icon: "/land2-app-logo-4.webp",
            title: "Identity Verification",
            desc: "Drivers can have their documents verified by the admin via email or SMS for identity confirmation."
          }
        ].map((feature, i) => (
          <div
            key={i}
            className="flex gap-6 items-start  bg-white p-4 rounded-xl border-[#b9d3ed]  border "
          >
            <img
              loading="lazy"
              src={feature.icon}
              alt={feature.title}
              className="w-10 h-10 object-contain"
            />
            <div>
              <h4 className="text-lg font-semibold mb-1">{feature.title}</h4>
              <p className="text-gray-600 lg:h-13 text-sm">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Button */}
    <div className="flex justify-center mt-12">
      <button className="bg-gradient-to-r from-blue-600 to-green-600   hover:shadow-xl text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-300">
        SCHEDULE A FREE DEMO
      </button>
    </div>
  </div>
</section>


{/* Admin Dashboard Section */}
<section className="bg-[#f9fafb] py-16">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="flex justify-center mb-12">
      <div className="lg:w-6/12 text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
          Admin Dashboard
        </h2>
        <p className="text-gray-600 text-lg">
          A comprehensive control panel designed to oversee all aspects of your taxi operations with precision and real-time insights.
        </p>
      </div>
    </div>

    {/* Features + Image */}
    <div className="flex flex-col w-6xl ml-40 lg:flex-row items-center lg:items-start gap-12">
      {/* Left: Features */}
      <div className="lg:w-lg lg:h-lg flex flex-col gap-6 order-2 lg:order-1">
        {[
          {
            icon: "/land2-app-logo-5.webp",
            title: "Real-Time Monitoring",
            desc: "Monitor ride activities, driver availability, and ongoing trips in real-time to ensure operational efficiency and service reliability."
          },
          {
            icon: "/land2-app-logo-6.webp",
            title: "Detailed Reports & Analytics",
            desc: "Access comprehensive data on trip history, driver earnings, fleet performance, and customer trends to improve taxi business decisions."
          },
          {
            icon: "/land2-app-logo-7.webp",
            title: "User & Fleet Management",
            desc: "Easily add or remove drivers, manage vehicle details, assign service zones, and update pricing rules—all from a single, centralized platform."
          },
          {
            icon: "/land2-app-logo-8.webp",
            title: "Corporate Console & Fleet Management",
            desc: "Enable businesses to manage profiles, create employee trips, set fares, and assign drivers. Corporates can also add, manage, and remove employees, streamlining fleet operations and enhancing control."
          }
        ].map((feature, i) => (
          <div
            key={i}
            className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm border border-gray-100"
          >
            <img
              loading="lazy"
              src={feature.icon}
              alt={feature.title}
              className="w-10 h-10 object-contain"
            />
            <div>
              <h4 className="text-lg font-semibold mb-1">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Right: App Image */}
      <div className="lg:w-7/12 h-[535px] rounded-2xl bg-[#b9d3ed] order-1 lg:order-2 flex justify-center lg:justify-end">
        <img
          loading="lazy"
          src="/land2-apps-3.webp"
          alt="Admin Dashboard"
          className="max-w-md lg:max-w-md h-auto rounded-lg m-20"
        />
      </div>
    </div>

    {/* CTA Button */}
    <div className="flex justify-center mt-12">
      <button className="bg-gradient-to-r from-blue-600 to-green-600   hover:shadow-xl text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-300">
        SCHEDULE A FREE DEMO
      </button>
    </div>
  </div>
</section>

{/* Dispatcher Panel Section */}

<section className="bg-[#d2e4ff]  py-16">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="flex justify-center mb-12">
      <div className="lg:w-6/12 text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
          Dispatcher Panel
        </h2>
        <p className="text-gray-600 text-lg">
          Empower your dispatch team with a powerful panel to manage bookings
          efficiently, assign rides, and support customers instantly.
        </p>
      </div>
    </div>

    {/* App Image + Features */}
    <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
      {/* Left: App Image */}
      <div className="lg:w-[600px] lg:ml-20 lg:h-[609px]  rounded-2xl bg-white order-1 lg:order-1 flex justify-center lg:justify-start">
        <img
          loading="lazy"
          src="/land2-apps-4.webp"
          alt="Dispatcher App"
          className="max-w-md lg:max-w-lg  h-full rounded-lg p-25"
        />
      </div>

      {/* Right: Features */}
      <div className="lg:w-5/12 h-200px flex flex-col gap-6 order-2">
        {[
          {
            img: "/land2-app-logo-9.webp",
            title: "Manual Ride Assignment",
            desc: "Easily assign rides to available drivers, effectively ensuring immediate service for phone bookings, urgent requests, or high-priority VIP clients."
          },
          {
            img: "/land2-app-logo-10.webp",
            title: "Live Fleet Overview",
            desc: "Track available, active, or offline drivers in real time to manage fleet operations efficiently and respond quickly to service changes."
          },
          {
            img: "/land2-app-logo-3.webp",
            title: "Automated Dispatch",
            desc: "Automated dispatching streamlines operations by automatically assigning tasks to drivers, ensuring quick, precise, and cost-effective service delivery."
          },
          {
            img: "/land2-app-logo-11.webp",
            title: "Efficient Dispatching",
            desc: "Efficient dispatching optimizes route assignments, reducing delays and maximizing fleet productivity for faster, reliable service."
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className="flex gap-4  items-start bg-white p-4 rounded-xl shadow-sm border border-gray-300"
          >
            <img
              loading="lazy"
              src={feature.img}
              alt={feature.title}
              className="w-10 h-10 object-contain"
            />
            <div className="h-25">
              <h4 className="text-lg font-semibold mb-1">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* CTA Button */}
    <div className="flex justify-center mt-12">
      <button className="bg-gradient-to-r from-blue-600 to-green-500 hover:shadow-xl text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-300">
        SCHEDULE A FREE DEMO
      </button>
    </div>
  </div>
</section>

{/* Why Choose Us Section */}

<section className="  py-16">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="flex justify-center mb-12">
      <div className="lg:w-10/12 text-center">
        <h3 className="text-3xl font-bold mb-4">
          Why Choose{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500 ">
            Mobility Infotech?
          </span>
        </h3>
        <div className="flex justify-center">
          <div className="lg:w-7/12">
            <label className="block text-lg font-medium mb-2">
              Because we care about your taxi business.
            </label>
            <p className="text-gray-600">
              We prioritize your success by offering more than just software.
              Our deep mobility expertise ensures customized taxi solutions
              that drive growth.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Features Grid */}
    <div className="grid w-[80%] lg:ml-40 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {[
        {
          img: "/land2-choose-icon-1.webp",
          title: "Scalability",
          desc: "Effortlessly expand your business with our scalable dispatch solution.",
        },
        {
          img: "/land2-choose-icon-2.webp",
          title: "24/7 Support",
          desc: "Receive expert assistance anytime, ensuring smooth operations.",
        },
        {
          img: "/land2-choose-icon-3.webp",
          title: "Secure Platform",
          desc: "Protect your data with top-tier security standards.",
        },
        {
          img: "/land2-choose-icon-4.webp",
          title: "Best Price",
          desc: "Enjoy pay-as-you-go pricing without long-term contracts.",
        },
        {
          img: "/land2-choose-icon-5.webp",
          title: "High Configurability",
          desc: "Tailor every feature to fit your business requirements.",
        },
        {
          img: "/land2-choose-icon-6.webp",
          title: "Easy Integration",
          desc: "Connect seamlessly with third-party tools and platforms.",
        },
      ].map((feature, idx) => (
        <div
          key={idx}
          className="bg-[#f1f7ff] rounded-xl p-6 text-center flex flex-col items-center gap-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
        >
          <span>
            <img
              loading="lazy"
              src={feature.img}
              alt={feature.title}
              className="w-16 h-16 object-contain"
            />
            
          </span>
          <h4 className="text-lg font-semibold">{feature.title}</h4>
          <p className="text-gray-600 text-sm">{feature.desc}</p>
        </div>
      ))}
    </div>

    {/* Call to Action */}
    <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-center">
      <h4 className="text-xl font-bold">
        Mobility Infotech - A Smarter Way to Manage Your Transport Business
      </h4>
      <button className="bg-gradient-to-r from-blue-600 to-green-500   hover:shadow-xl text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300">
        SCHEDULE A FREE DEMO
      </button>
      <a href="/features/taxi-software">
        <button className="bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300">
          EXPLORE MORE
        </button>
      </a>
    </div>
  </div>
</section>


{/* How It Works Section */}
<section className="bg-[#d2e4ff] py-16">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="text-center mb-12">
      <h3 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
        How It Works
      </h3>
      <label className="text-gray-600 text-lg">
        Launch Your Transport Business in 3 Easy Steps.
      </label>
    </div>

    {/* Steps */}
    <div className="grid  grid-cols-1 lg:w-[900px] lg:mx-70 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {[
        {
          img: "/land2-work-1.webp",
          title: "Tell Us About Your Brand",
          desc: "Share your logo, color scheme, and essential business details.",
        },
        {
          img: "/land2-work-2.webp",
          title: "We Set Everything Up",
          desc: "Our team configures the apps, admin panel, and domain.",
        },
        {
          img: "/land2-work-3.webp",
          title: "You Go Live!",
          desc: "Start accepting bookings and managing operations effortlessly.",
        },
      ].map((step, idx) => (
        <div
          key={idx}
          className="bg-gray-50 rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300"
        >
          <img
            loading="lazy"
            src={step.img}
            alt={step.title}
            className="w-20 h-20 object-contain mb-4"
          />
          <h4 className="text-lg font-semibold">{step.title}</h4>
          <p className="text-gray-600 text-sm">{step.desc}</p>
        </div>
      ))}
    </div>

    {/* Video */}
    <div className="flex justify-center">
      <div className="relative w-full lg:w-2/3  rounded-xl overflow-hidden shadow-lg">
        <video
          src="/land2-video.mp4"
          poster="/land2-video-thumbnail.webp"
          className="w-full bg-blue-400 lg:h-[200px]"
          controls
        />
        {/* Play button overlay */}
        <span className="absolute inset-0 flex justify-center items-center">
          <svg
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 384 512"
            className="w-16 h-16 text-white opacity-75 hover:opacity-100 transition-opacity duration-300"
          >
            <path
              fill="currentColor"
              d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"
            />
          </svg>
        </span>
      </div>
    </div>
  </div>
</section>

<FAQ />
<section className="bg-gray-50 py-12  " style={{backgroundImage: 'url(/images.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
  <div className="container mx-auto    px-4">
    <div className="flex max-w-6xl text-white lg:flex-row  items-center justify-between gap-6 ml-50 lg:gap-12">
      {/* Text Content */}
      <div className="lg:w-7/12 text-center  lg:text-left">
        <h3 className="text-3xl  font-bold mb-4">
          Launch Your Taxi App – Under Your Brand
        </h3>
        <p className="text-lg">
          Get branded rider and driver apps, an admin panel, and a taxi dispatch system — no coding required!
        </p>
      </div>

      {/* Buttons */}
      <div className="lg:w-5/12 lg:grid relative left-40  sm:flex-row justify-center lg:justify-start gap-4">
        <button className="bg-white  hover:shadow-xl border border-gray-300 text-blue-600 hover:bg-blue-700 hover:text-white font-semibold py-3 px-6 rounded-lg  transition-all duration-300">
          Schedule a Free Demo
        </button>  
        <a href="/features/taxi-software " >
          <button className="bg-white border px-12   text-blue-600 font-semibold py-3  rounded-lg hover:bg-blue-700 hover:text-white transition-all duration-300">
            Explore Features
          </button>
        </a>
      </div>
    </div>
  </div>
</section>

    </>
  );
}
