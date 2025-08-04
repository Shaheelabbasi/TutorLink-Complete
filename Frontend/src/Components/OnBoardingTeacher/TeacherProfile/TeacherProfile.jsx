import React, { useEffect, useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChalkboardTeacher,
  FaGraduationCap,
  FaStar,
} from "react-icons/fa";
import Profile from "../../../Dashboards/StudentDashboard/Profile/Profile";
import axios from "axios";
import { useLocation } from "react-router-dom";
import user from '../../../../public/user.jpg'
function TeacherProfile() {
  const [profileDetails, setprofileDetails] = useState(null)
const query=new URLSearchParams(useLocation().search)

const id=query.get("id")

  useEffect(() => {
    
    const loadProfile=async()=>{

try {

const response=await axios.get(`http://localhost:11000/api/Teacher/view-profile?id=${id}`)

console.log("teacher profile response is ", response.data.data)
  if(response.data.statusCode==200)
  {
    setprofileDetails(response.data.data)
  }
} catch (error) {
  console.log("error loading profile",error)
}

    }
    loadProfile()
    
  }, [])
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-6 md:p-12">
      {/* Card Container */}
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden">
        {/* Top Section */}
        <div className="bg-blue-600 p-8 text-white flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <img
            src={profileDetails?.user?.Profilepicture || user}
            alt="Teacher"
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold">{profileDetails?.user?.fullname}</h1>
            <div className="mt-2 space-y-1 text-sm">
              <div className="flex items-center">
                <FaEnvelope className="mr-2" /> {profileDetails?.user?.email}
              </div>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <FaGraduationCap className="mr-2 text-blue-500" /> Degree Level
            </h2>
            <p className="text-gray-700">{profileDetails?.education[0]?.degreeLevel}</p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <FaChalkboardTeacher className="mr-2 text-blue-500" /> Institute
            </h2>
            <p className="text-gray-700">{profileDetails?.education[0]?.Institute}</p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <FaGraduationCap className="mr-2 text-blue-500" /> Duration
            </h2>
            <p className="text-gray-700">{new Date(profileDetails?.education[0]?.startYear).getFullYear()} - { new Date(profileDetails?.education[0]?.endYear).getFullYear()}</p>
          </div>
        </div>

        {/* Courses Section */}
        <div className="p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">My Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {
                profileDetails?.courses?.map((course)=>(
                  <div className="bg-blue-100 p-4 rounded-xl shadow">
             
                  <h3 className="font-semibold text-blue-900">{course.courseTitle}</h3>
                  <p className="text-sm text-blue-800">{course.courselevel}</p>
                  
                </div>
                ))
                      
}  
          </div>
        </div>

        {/* Reviews Section */}
        <div className="p-6 md:p-8 border-t bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Student Reviews</h2>
          <div className="space-y-4">
            {/* Review 1 */}
            {
              profileDetails?.feedback?.map((feedback)=>(
       
                <div className="bg-white p-4 rounded-lg shadow flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800">{feedback.userId.fullname}</span>
                  <div className="text-yellow-400 flex">
                    {[...Array(feedback.stars)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                 {feedback.content}
                </p>
              </div>
              ))
            }
          

            {/* Review 2 */}
          </div>
        </div>

      </div>
    </div>
  );
}

export default TeacherProfile;
