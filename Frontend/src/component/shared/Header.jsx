import React from "react";
import { Link } from "react-router";
import { FiSearch } from "react-icons/fi";


const Header = () => {
  return (
    <header className="shadow-lg sticky">
      <div className="flex justify-between items-center max-w-6xl lg:max-w-7xl mx-auto p-4">
        <Link to={"/"}>
          <h1 className="font-bold text-xl sm:text-2xl flex flex-wrap">
            <span className="text-slate-500">MORNING</span>
            <span className="text-slate-900">DISPATCH</span>
          </h1>
        </Link>

        {/* search box bananur jonno form */}
        <form className="p-3 bg-slate-100 rounded-lg flex items-center ">
          <input
            type="text"
            placeholder="SEARCH..."
            className="focus:outline bg-transparent w-24 sm:w-64"
          ></input>
          <button>
            <FiSearch className="text-slate-600"/>
          </button>
        </form>

        <ul className="flex gap-4 "> 
            <Link to={"/"}>
                <li className="hidden lg:inline hover:underline">HOME</li>
            </Link>
            <Link to={"/about"}>
                <li className="hidden lg:inline hover:underline">About</li>
            </Link>
            <Link to={"/news"}>
                <li className="hidden lg:inline hover:underline">News Article</li>
            </Link>
        </ul>
            <Link to={"/sign-in"} className="btn bg-black text-white rounded">
                Sign-In
            </Link>
        
      </div>
    </header>
  );
};

export default Header;
