import React from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { MdContactPhone } from "react-icons/md";
import { FaInfoCircle } from "react-icons/fa";  
import { RiComputerLine } from "react-icons/ri";
import { CgToday } from "react-icons/cg";
import { TiMessages } from "react-icons/ti";
import { GrBusinessService } from "react-icons/gr";
import logo from "../assets/footer-logo.svg"; 

const Sidebar = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === "/auth";

  const toggle = useSelector((state) => state.toggle.value);

  return (
    <section
      className={`${
        toggle ? "translate-x-[0px]" : "-translate-x-[100%]"
      } ${isAuthPage ? "hidden" : "block"} w-[40%] sm:w-[30%] md:w-[20%] lg:w-[18%] xl:w-[15%] 2xl:w-[13%] h-[100vh] duration-500 bg fixed top-0 z-[20]`}
    >
      <img
        src={logo}
        alt="Logo"
        className="w-[120px] sm:w-[130px] md:w-[140px] mx-auto mt-[20px] hover:scale-[1.06] duration-300 cursor-pointer"
      />

      <div className="flex flex-col ml-[20px] md:ml-[40px] gap-[20px] mt-[90px]">
        <Link
          to="/"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Home</div>
        </Link>
        <Link
          to="/address"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Address</div>
        </Link>
        <Link
          to="/service1"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 1</div>
        </Link>
        <Link
          to="/service2"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 2</div>
        </Link>
        <Link
          to="/service3"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 3</div>
        </Link>
        <Link
          to="/service4"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 4</div>
        </Link>
        <Link
          to="/service5"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 5</div>
        </Link>
        <Link
          to="/service6"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 6</div>
        </Link>
        <Link
          to="/service7"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 7</div>
        </Link>
        <Link
          to="/service8"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 8</div>
        </Link>
        <Link
          to="/service9"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 9</div>
        </Link>
        <Link
          to="/service10"
          className="flex items-center gap-[10px] hover:scale-[1.06] duration-300 cursor-pointer"
        >
          <div className="text-white text-[16px] font-semibold">Service 10</div>
        </Link>
      </div>  
    </section>
  );
};

export default Sidebar;
