import Navbar from "../components/Navbar";
import Image from "next/image";
const Page = () => {
  return (
    < >
      <Navbar></Navbar>
      <div className="relative p-6 md:p-20 overflow-visible w-full h-[90vh] md:h-screen">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/shipment.jpg')" }}
        />

        {/* Red overlay */}
        <div className="absolute inset-0 bg-red-800/80 z-10 pointer-events-none" />

        {/* Content */}
        <div className="relative z-20 h-full text-white  flex gap-[10px] md:gap-[15px] flex-col justify-center md:justify-center">
          <div className="font-bold text-[35px]  md:text-[50px] leading-none">
            नेपालदेखि विश्वभर भरपर्दो
          </div>

          <div className="font-bold text-white text-[35px] leading-none">
            Cargo & Courier <br />
            Service
          </div>
          <p className="text-[12px] md:text-[18px] ">
            Fast, Secure & Worldwide Shipping Solutions from Nepal.<br></br> We
            connect your business to the global market with <br></br> precision
            and institutional trust.
          </p>
          <div className=" flex flex-col md:flex-row gap-[20px]">
            <button className="bg-white p-[15px] font-semibold rounded-[5px] hover:bg-transparent text-[#970012]  hover:text-white border border-transparent hover:border-white transition">
              Calculate charge
            </button>
            <button className="border font-semibold hover:bg-white transition hover:text-[#970012] border-white rounded-[5px]  p-[15px]">
              Get Instant Quotation
            </button>
          </div>
        </div>


      </div>



      <div className="bg-white w-full hidden  overflow-hidden text-gray-700 md:flex font-light justify-between py-[10px] px-[20px] md:py-[30px] md:px-[40px]">
        <span className="flex items-center gap-[2px] md:gap-[5px]">
          <span className="material-symbols-outlined ">task_alt</span> 
          SECURE DELIVERY
        </span>
        <span className="flex items-center gap-[5px]">
          {" "}
          <span className="material-symbols-outlined text-3xl">globe_uk</span>
          INTERNATIONAL SHIPPINGs
        </span>

        <span className="flex items-center gap-[5px]">
          {" "}
          <span className="material-symbols-outlined text-3xl">
            delivery_truck_speed
          </span>
          FAST EXPRESS
        </span>
        <span className="flex items-center gap-[5px]">
          {" "}
          <span className="material-symbols-outlined text-3xl">door_open</span>
          DOOR TO DOOR
        </span>
      </div>

      <div className="w-full flex gap-4 py-[40px] px-[40px]">
        {/* Left Side */}
        <div className="flex-1 relative">
          <img
            className="w-[70%] h-[400px] object-cover rounded-xl"
            src="/warehouse.jpg"
            alt="warehouse"
          />

          <div className="absolute -bottom-8 -right-6 bg-white px-6 py-4 rounded-xl shadow-lg">
            <h1 className="text-4xl font-bold text-orange-500">5+</h1>
            <p className="text-gray-700 font-medium">Years of Experience</p>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 border border-amber-800 rounded-xl p-6">ddd</div>
      </div>

      <div className="bg-white mt-[50px]">
        <div className=" w-full p-[40px]">
          <span className="text-red-800/80 text-[20px]">OUR EXPERISE</span>
          <h1 className="font-bold text-[40px] leading-none">
            Premium Logistics Service
          </h1>
          <div className="flex  gap-6 py-[30px]">
            {/* Card */}
            <div className="flex-1 group w-[280px] h-[300px] border rounded-2xl origin-bottom p-[40px] hover:scale-105 transition duration-500 flex flex-col justify-between hover:i hover:shadow-xl hover:border-red-800 ">
              <div className="w-[40px] h-[40px] bg-red-800 rounded-lg p-[5px] flex justify-center items-center">
                <span className="material-symbols-outlined text-white w-full h-full">
                  flight_takeoff
                </span>
              </div>

              <h2 className="text-2xl font-semibold mt-6">
                International <br /> Cargo
              </h2>

              <p className="text-gray-600 mt-4 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                quibusdam quas ducimus perferendis rerum distinctio.
              </p>
            </div>

            {/* Card */}
            <div className="flex-1 w-[280px] h-[300px] border rounded-2xl p-[40px] flex flex-col justify-between hover:shadow-xl transition duration-300">
              <div className="w-[60px] h-[60px] bg-red-800 rounded-lg flex justify-center items-center">
                <span className="material-symbols-outlined text-white text-4xl">
                  flight_takeoff
                </span>
              </div>

              <h2 className="text-2xl font-semibold mt-6">
                International <br /> Cargo
              </h2>

              <p className="text-gray-600 mt-4 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                quibusdam quas ducimus perferendis rerum distinctio.
              </p>
            </div>

            <div className="flex-1 w-[280px] h-[300px] border rounded-2xl p-[40px] flex flex-col justify-between hover:shadow-xl transition duration-300">
              <div className="w-[60px] h-[60px] bg-red-800 rounded-lg flex justify-center items-center">
                <span className="material-symbols-outlined text-white text-4xl">
                  flight_takeoff
                </span>
              </div>

              <h2 className="text-2xl font-semibold mt-6">
                International <br /> Cargo
              </h2>

              <p className="text-gray-600 mt-4 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                quibusdam quas ducimus perferendis rerum distinctio.
              </p>
            </div>
            <div className="flex-1 w-[280px] h-[300px] border rounded-2xl p-[40px] flex flex-col justify-between hover:shadow-xl transition duration-300">
              <div className="w-[60px] h-[60px] bg-red-800 rounded-lg flex justify-center items-center">
                <span className="material-symbols-outlined text-white text-4xl">
                  flight_takeoff
                </span>
              </div>

              <h2 className="text-2xl font-semibold mt-6">
                International <br /> Cargo
              </h2>

              <p className="text-gray-600 mt-4 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                quibusdam quas ducimus perferendis rerum distinctio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
