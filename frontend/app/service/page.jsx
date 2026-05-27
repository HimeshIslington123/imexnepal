import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const page = () => {
  const data = [
    {
      icon: "flight_takeoff",
      topic: "Air Freight",
      info: "When time is critical, our air freight solutions ensure your goods reach any global destination within the tightest deadlines possible.",
      link: "Learn More",
    },
    {
      icon: "directions_boat",
      topic: "Sea Freight",
      info: "Cost-effective ocean transportation for large volumes. LCL and FCL options available with seamless port-to-door integration.",
      link: "Learn More",
    },
    {
      icon: "local_shipping",
      topic: "Express Courier",
      info: "Door-to-door small parcel delivery with real-time tracking. Perfect for high-value documents and urgent e-commerce fulfillment.",
      link: "Learn More",
    },
    {
      icon: "gavel",
      topic: "Customs Clearance",
      info: "Expert handling of complex regulatory requirements. We ensure your shipments pass through borders without unnecessary delays or costs.",
      link: "Learn More",
    },
    {
      icon: "ac_unit",
      topic: "Specialized Logistics",
      info: "Temperature-controlled environments and fragile goods handling. Secure solutions for pharmaceuticals and delicate electronics.",
      link: "Learn More",
    },
    {
      icon: "globe_uk",
      topic: "International Cargo",
      info: "End-to-end heavy-duty cargo management for global trade. We handle oversized shipments with extreme precision and dedicated route planning.",
      link: "Learn More",
    },
  ];
  return (
    <>
      <div className="w-full h-[70vh] md:h-[60vh] relative flex">
        {/* Background */}
        <div
          style={{ backgroundImage: "url('/image.png')" }}
          className="absolute inset-0 bg-cover md:bg-center bg-left bg-no-repeat z-0"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Content */}
        <div className="relative z-20 p-[20px] h-full flex flex-col md:gap-[10px] justify-center">
          <h1 className="font-bold text-white text-[40px] md:text-[50px] leading-none">
            Global Logistics Solutions
          </h1>

          <p className="w-[350px] md:w-[600px] text-white">
            Precision, speed, and reliability across every border. We bridge the
            gap between continents with enterprise-grade cargo and express
            courier services.
          </p>

          <div className="flex flex-col md:flex-row gap-[20px] mt-4">
            <button className="px-[30px] py-[15px]  rounded-[5px] bg-red-800 border border-amber-900 text-white">
              Start Shipping
            </button>
            <button className="px-[30px] hidden md:flex py-[15px] rounded-[5px] border border-white text-white">
              Our Reach
            </button>
          </div>
        </div>
      </div>

      <div className="w-full bg-white h-auto p-[20px]">
        <div className="text-center">
          <span className="font-semibold text-[20px] text-gray-700">
            Comprehensive Freight Services
          </span>
          <br></br>
          <span className="text-gray-600 text-[15px] md:text-[16px]   ">
            Leveraging a global network of partners and state-of-the-art
            tracking technology to move your business forward
          </span>
        </div>

        <div className="flex flex-wrap w-full justify-center  mt-[20px] gap-6">
          {data.map((item, index) => (
            <div
              key={index}
              className="w-[300px] md:w-[350px] h-[320px] md:h-[350px] flex flex-col justify-between border border-amber-800/10 rounded-xl p-[20px] md:p-[40px]"
            >
              <div className="w-[50px] h-[50px] bg-red-800 rounded flex items-center justify-center">
                <span className="material-symbols-outlined text-white">
                  {item.icon}
                </span>
              </div>

              <div>
                <p className="text-[20px] text-black">{item.topic}</p>
                <p className="text-black/60">{item.info}</p>
              </div>

              <button className="w-full border border-red-800/80 p-[10px] hover:bg-red-800 hover:text-white transition">
                {item.link}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white/50 px-[30px] md:px-[60px] py-[40px] flex justify-center items-center gap-[30px] w-full h-auto">
        {/* LEFT CONTENT */}
        <div className="flex-1 flex flex-col gap-[20px]">
          <h1 className="text-[40px] font-semibold text-black/80 leading-none">
            How Our Seamless Shipping Works
          </h1>

          <p className="">
            We’ve refined the logistics process into three precise stages to
            guarantee transparency and speed from the first click to the final
            signature.
          </p>

          <div className="flex flex-col gap-[30px]">
            <div className="flex gap-[10px]">
              <div className="rounded-full h-[50px] w-[50px] shrink-0 flex justify-center items-center text-white font-bold bg-red-800">
                1
              </div>

              <div>
                <p className="font-semibold">Instant Booking</p>
                <p>
                  Calculate your rate online and book your shipment in under 2
                  minutes with our automated platform.
                </p>
              </div>
            </div>

            <div className="flex gap-[10px]">
              <div className="rounded-full h-[50px] w-[50px] shrink-0 flex justify-center items-center text-white font-bold bg-red-800">
                2
              </div>

              <div>
                <p className="font-semibold">Priority Pickup</p>
                <p>
                  Our fleet arrives at your doorstep or warehouse. Every item is
                  scanned and entered into our global real-time network.
                </p>
              </div>
            </div>

            <div className="flex gap-[10px]">
              <div className="rounded-full h-[50px] w-[50px] shrink-0 flex justify-center items-center text-white font-bold bg-red-800">
                3
              </div>

              <div>
                <p className="font-semibold">Safe Delivery</p>
                <p>
                  Final mile delivery to your destination with signature
                  confirmation and digital proof of delivery available
                  immediately.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 hidden md:flex justify-end">
          <img
            src="service.png"
            alt="Service"
            className="rounded-2xl w-full max-w-[500px] object-cover"
          />
        </div>
      </div>
      <div className="w-full flex  gap-6 justify-around p-[20px] md:p-[40px] overflow-hidden bg-gray-300">
        <div className="flex flex-col justify-center items-center shrink-0">
          <span className="text-red-800 font-bold text-[20px] md:text-[30px]">10K</span>
          <span className="">TOTAL ORDERS</span>
        </div>

        <div className="flex flex-col justify-center items-center shrink-0">
          <span className="text-red-800 font-bold text-[20px] md:text-[30px]">200+</span>
          <span> COUNTRY COVERED</span>
        </div>
        <div className="flex flex-col justify-center items-center shrink-0">
          <span className="text-red-800 font-bold text-[20px] md:text-[30px]">120+</span>
          <span> LOGISTIC PARTNERS</span>
        </div>
        <div className="flex flex-col justify-center items-center shrink-0">
          <span className="text-red-800 font-bold text-[20px] md:text-[30px]">100%</span>
          <span>DELIVERY SUCCESS</span>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
};

export default page;
