import React from 'react';
import { NavLink } from 'react-router';
import "./header.css"
import logo from "../../../Mission-Restart-A3/assets/logo.png"
import Banner from '../Banner/Banner';
import AllCompany from '../../Pages/AllAppsCompany/AllAppsCompany';


const Header = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li className='font-bold'><NavLink to="/" className={({ isActive }) => (isActive ? "active-link2" : "")}>
                Home</NavLink></li>
              <li className='font-bold'><NavLink to="/apps" className={({ isActive }) => (isActive ? "active-link2" : "")}>
                Apps</NavLink></li>
              <li className='font-bold'><NavLink to="/installation" className={({ isActive }) => (isActive ? "active-link2" : "")}>Installation</NavLink></li>
            </ul>
          </div>
          <div className="flex gap-2 items-center">
            <img src={logo} alt="" className='w-[30px] h-[30px]' />
            <h3 className='text-2xl font-bold text-violet-400'>HERO.IO</h3>
          </div>
        </div>
        <div className="navbar-center hidden  gap-5 lg:flex">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Home</NavLink>
          <NavLink to="/apps" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Apps</NavLink>
          <NavLink to="/installation" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Installation</NavLink>
        </div>
        <div className="navbar-end">
          <button className="btn flex items-center gap-2 bg-gradient-to-r 
    from-[#7B42F6] to-[#B066FE] text-white px-6 py-2 rounded-lg flex items-center
     gap-2 font-semibold hover:opacity-90 transition-all" onClick={() => window.open("https://github.com/")}>
            <img src="https://i.ibb.co.com/Pzj94Vsw/Git-Hub-Invertocat-Logo-svg.png"
              className='w-[30px] h-[30px] rounded-3xl' alt="" /> <span>Contribute</span>
          </button>

        </div>
      </div>
     
      
    </div>
  );
};

export default Header;