import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex items-center mx-[100px] my-5 flex-1
        max-[1200px]:mx-[60px]
        max-[1024px]:mx-[40px]
        max-[768px]:flex-col max-[768px]:mx-[30px] max-[768px]:text-center
        max-[480px]:mx-5
      ">
        {/* Description */}
        <div className="w-1/2 max-[768px]:w-full max-[768px]:mb-8">
          <h1 className="
            text-[54px] tracking-[10px] mb-5 leading-[70px] font-bold
            max-[1200px]:text-[44px] max-[1200px]:tracking-[7px] max-[1200px]:leading-[58px]
            max-[1024px]:text-[36px] max-[1024px]:tracking-[5px] max-[1024px]:leading-[50px]
            max-[768px]:text-[30px] max-[768px]:tracking-[4px] max-[768px]:leading-[42px]
            max-[480px]:text-[24px] max-[480px]:tracking-[2px] max-[480px]:leading-[34px]
            max-[360px]:text-[20px] max-[360px]:tracking-[1px] max-[360px]:leading-[28px]
          ">
            EMPOWERING MIND, INSPIRING FUTURE
          </h1>
          <p className="
            text-[25px] text-gray-400 tracking-[2px] mb-5
            max-[1200px]:text-[20px]
            max-[1024px]:text-[18px]
            max-[768px]:text-[16px]
            max-[480px]:text-[14px] max-[480px]:tracking-[1px]
          ">
            Welcome to Newtown International School, Get ready for another year of
            learning and growing together. We're excited to have you here!
          </p>

          <Link to="/about">
            <button className="
              w-[140px] h-[55px] bg-[#1e3a5f] border-none rounded-[13px] text-white text-base mr-4 cursor-pointer
              max-[480px]:w-[120px] max-[480px]:h-[45px] max-[480px]:text-sm
              max-[360px]:w-[110px] max-[360px]:h-[40px] max-[360px]:text-[13px] max-[360px]:mr-2
              hover:bg-[#2a4f82] transition-colors
            ">
              About Us
            </button>
          </Link>

          <a href="https://t.me/NISHIGHSCHOOL" target="_blank" rel="noreferrer">
            <button className="
              w-[140px] h-[55px] bg-black border-none rounded-[13px] text-white text-base cursor-pointer
              max-[480px]:w-[120px] max-[480px]:h-[45px] max-[480px]:text-sm
              max-[360px]:w-[110px] max-[360px]:h-[40px] max-[360px]:text-[13px]
              hover:bg-gray-800 transition-colors
            ">
              Contact Us
            </button>
          </a>
        </div>

        {/* Image */}
        <div className="w-1/2 max-[768px]:w-[90%] max-[768px]:flex max-[768px]:justify-center">
          <img
            src="/images/Group 1-2.png"
            alt="NIS students"
            className="
              w-[620px] ml-[50px]
              max-[1200px]:w-[500px]
              max-[1024px]:w-[400px] max-[1024px]:ml-[30px]
              max-[768px]:w-[90%] max-[768px]:ml-0
              max-[480px]:w-4/5
            "
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
