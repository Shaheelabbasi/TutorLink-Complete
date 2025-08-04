import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaUser, FaCalendarCheck, FaBookOpen, FaChartLine, FaDollarSign, FaComments, FaBook,FaVideo,FaUsers,FaComment } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import {logout} from '../../Store/Features/authslice'
function TeacherDashboard() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const [accountOpen, setAccountOpen] = useState(false);

    const isMenuActive = (path) => {
        return location.pathname === path ? 'bg-white text-[#0063ff]' : 'hover:text-[#ffcf3a]';
    };

    const handleLinkClick = () => {
        if (window.innerWidth < 768) {
            setMenuOpen(false);
        }
    };

    const toggleAccount = () => {
        setAccountOpen(!accountOpen);
    };

 const navigate=useNavigate()
const dispatch=useDispatch()

const query=new URLSearchParams(useLocation().search)
const courseid = query.get('courseid');
//console.log("course id is ",courseid)

const userdetails=JSON.parse(localStorage.getItem("user")) || useSelector(state=>state.auth.user)
useEffect(() => {
  
    const SaveCourseId=()=>{
        if(courseid)
        {

        localStorage.setItem("courseid",courseid)
        }
    }
     SaveCourseId()
  
}, [courseid])
    return (
        <div className="flex flex-col md:flex-row h-screen">
                    {/* Sidebar */}
                    <div
                        style={{ height: '280vh' }}
                        className={`bg-[#0063ff] text-white w-full md:w-64 p-4 transition-transform duration-300 transform md:translate-x-0 ${menuOpen ? 'translate-y-0' : '-translate-y-full md:translate-y-0'} fixed top-0 left-0 z-10 md:relative shadow-md`}
                    >
                        {/* ... (sidebar content - same as before) */}
                        <div className="flex justify-between items-center md:block">
                            <h2 className="text-xl font-bold mb-6">Teacher Dashboard</h2>
                            <button
                                className="md:hidden text-white focus:outline-none text-2xl"
                                onClick={() => setMenuOpen(!menuOpen)}
                            >
                                <FaTimes />
                            </button>
                        </div>
                        <ul>
                            <li className={`mb-4 cursor-pointer p-2 rounded flex items-center ${isMenuActive('/profile')}`}>
                                <FaUser className="mr-2" />
                                <Link to="/TeacherDashboard/TeacherProfile" onClick={handleLinkClick}>Profile</Link>
                            </li>
                            <li
                                className={`mb-4 cursor-pointer p-2 rounded flex items-center ${isMenuActive(
                                    "/search-tutors"
                                )}`}
                            >
                                <FaVideo className="mr-2 text-white" />
                                <Link
                                    to="/TeacherDashboard/LiveSessions"
                                    onClick={handleLinkClick}
                                >
                                     Live Session
                                </Link>
                            </li>
                           
                            <li className={`mb-4 cursor-pointer p-2 rounded flex items-center ${isMenuActive('/resources')}`}>
                                <FaBook className="mr-2" />
                                <Link to="/TeacherDashboard/coursedetails" onClick={handleLinkClick}>Course Detail</Link>
                            </li>
                            <li className={`mb-4 cursor-pointer p-2 rounded flex items-center ${isMenuActive('/my-appointments')}`}>
                                <FaUsers className="mr-2" />
                                <Link to="/TeacherDashboard/community" onClick={handleLinkClick}>Course Community</Link>
                            </li>
                            <li className={`mb-4 cursor-pointer p-2 rounded flex items-center ${isMenuActive('/progress')}`}>
                                <FaComment className="mr-2" />
                                <Link to="/TeacherDashboard/feedbacks" onClick={handleLinkClick}>Feedback</Link>
                            </li>

                        </ul>
                    </div>
        
                    {/* Main Content */}
                    <div className="flex-1 bg-gray-100">
                        <header className="bg-white p-4 shadow-md flex justify-between items-center">
                            <button
                                className="md:hidden text-[#0063ff] focus:outline-none text-2xl"
                                onClick={() => setMenuOpen(!menuOpen)}
                            >
                                <FaBars />
                            </button>
                            <h1 className="text-2xl font-bold">Welcome, {userdetails?.fullname}!</h1>
        
                            {/* Account Dropdown */}
                            <div className="relative"> {/* Added relative positioning */}
                                <button onClick={toggleAccount} className="focus:outline-none">
                                    <FaUser className="text-2xl text-[#0063ff]" /> {/* Account Icon */}
                                </button>
        
                                {accountOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-20"> {/* Dropdown menu */}
                                        <Link to="/StudentProfile" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={toggleAccount}>
                                            Profile
                                        </Link>
                                        {/* Add more account options here (e.g., Logout, Settings) */}
                                        <button className="block px-4 py-2 text-gray-800 hover:bg-gray-100 w-full text-left" onClick={()=>{
                                            dispatch(logout())
                                            navigate("/signin")
                                            }}>
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </header>
        
                        <main className="p-6">
                        
                        <Outlet/>
                          
                        </main>
                    </div>
                </div>
    );
}

export default TeacherDashboard;
