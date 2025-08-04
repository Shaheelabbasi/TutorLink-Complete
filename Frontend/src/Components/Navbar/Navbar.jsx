import React, { useState, useEffect } from "react";
import { MdComputer, MdMenu } from "react-icons/md";
import { motion } from "framer-motion";
import ResponsiveMenu from "./ResponsiveMenu";
import { useNavigate, Link, useLocation } from "react-router-dom";
import {useSelector,useDispatch} from 'react-redux'
import {logout} from '../../Store/Features/authslice'
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // to detect route change
const IsAuthenticated=useSelector(state=>state.auth.isAuthenticated)
const dispatch=useDispatch()
const username=JSON.parse(localStorage.getItem("user"))?.fullname || null

  const handleLogout = () => {
    dispatch(logout())
    navigate("/signin"); // Redirects to SignInPage when the button is clicked
  };

  const handleGoToSignUp = () => {
    dispatch(logout())
    navigate("/home"); // Redirects to SignUpPage when the button is clicked
  };

  // Close the menu on route change
  useEffect(() => {
    setIsOpen(false); // Close the menu when the location changes
  }, [location]);
  const NavMenu = [
    { id: 1, 
      name: "Home",
       url: "/home",
       visible:!IsAuthenticated
     },
    { id: 2, name: "About", url: "/about",visible:!IsAuthenticated

     },
    { id: 3, name: "Services", url: "/services",visible:!IsAuthenticated, },
    { id: 4, name: "Resources", url: "/resources",visible:!IsAuthenticated, },
    { id: 6, name: "Contact", url: "/contact", visible:!IsAuthenticated},
  ];

  console.log("auth status is ",IsAuthenticated)
  return ( 
  
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="container flex py-6 items-center justify-between gap-2">
          {/* Logo Section */}
          <div className="flex items-center gap-2 text-2xl font-bold">
            <MdComputer className="text-3xl  text-secondary" />
            {/* Use Link instead of <a> */}
            <Link to="/home">Tutor-Link</Link>
          </div>
          {/* Menu Section */}
          <div className="hidden md:block">
            <ul className="flex items-center gap-6">
              {NavMenu.map((nav) => {


                return nav.visible ?
  
                  <li key={nav.id}>
                    <Link
                      className="inline-block font-semibold text-gray-600 text-sm xl:text-base py-1 px-2 xl:px-3 hover:text-secondary transition-all duration-300"
                      to={nav.url}
                    >
                      {nav.name}
                    </Link>
                  </li>
              :null
              })}
            </ul>
          </div>
          {/* CTA Section */}
         

          <div className="hidden lg:block space-x-6">
            <div className="flex items-center space-x-6">
              <h1>{username ? "Hello "+ username :null}</h1>
              {IsAuthenticated ? (
                <button
                  className="font-semibold bg-secondary text-white py-2 px-6 rounded-full"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <div className="space-x-4">
                  <button
                    className="font-semibold"
                    onClick={() => navigate("/signin")}
                  >
                    Sign In
                  </button>
                  <button
                    className="font-semibold bg-secondary text-white py-2 px-6 rounded-full"
                    onClick={() => navigate("signup")}
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
          {/* Hamburger Section for Mobile */}
          <div
            className="md:hidden lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <MdMenu className="text-4xl text-secondary font-bold" />
          </div>
        </div>
      </motion.div>

      {/* Mobile Sidebar Section */}
      <ResponsiveMenu isOpen={isOpen} />
    </>
  );
};

export default Navbar;

