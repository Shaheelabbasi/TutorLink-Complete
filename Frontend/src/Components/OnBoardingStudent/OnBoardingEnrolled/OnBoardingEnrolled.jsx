import axios from "axios";
import React, { useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";

function OnBoardingEnrolled() {
  
  const [EnrollmentDetails, setEnrollmentDetails] = useState(null)

  const navigate=useNavigate()
  useEffect(() => {
    //api request to load a enrollment details of a student when this component loads.


    const loadEnrollments=async()=>{
      try {
        
      
      const response=await axios.get("http://localhost:11000/api/Student/view-enrolled-courses",{withCredentials:true})

      console.log("enrollment loading response is ",response.data)
      if(response.data.statusCode==200)
      {
        setEnrollmentDetails(response.data.data)
      }
    }
      catch (error) {
        console.log("Error is ",error)
      }
    
      }
    
    loadEnrollments()
    


    
  }, [])
  
  console.log("Enrollment details are :",EnrollmentDetails)
  return (
    <div className="p-16 bg-gradient-to-br from-white via-[#fefce8] to-[#fff8dc]">
      <div className="p-6 space-y-4 text-center mb-8">
        <h1 className="text-[#ff8c00] uppercase text-lg font-semibold tracking-wider">
          Enrolled Courses
        </h1>
        <p className="text-2xl md:text-3xl font-bold text-gray-900">
        Your Learning Journey Starts Here
        </p>
      </div>

      <div className="max-w-6xl mx-auto shadow-2xl rounded-2xl overflow-hidden border border-[#ffcf3a]">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto text-sm md:text-base">
            <thead className="bg-[#ffcf3a] text-[#0063ff] uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 text-left">Course Name</th>
                <th className="py-4 px-6 text-left">Tutor</th>
                <th className="py-4 px-6 text-left">Level</th>
                <th className="py-4 px-6 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {EnrollmentDetails?.map((course,index) => (
                <tr
                  key={course._id}
                  className={`transition-all duration-300 ${
                    index % 2 === 0 ? "bg-white" : "bg-[#fef9c3]"
                  } hover:bg-[#e0f2fe]`}
                >
                  <td className="py-4 px-6 font-medium">{course?.CourseId.courseTitle}</td>
                  <td className="py-4 px-6">{course?.CourseId.Instructor.fullname}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        course?.CourseId.courselevel === "Beginner"
                          ? "bg-green-100 text-green-700"
                          :  course?.CourseId.courselevel === "Intermediate"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {course?.CourseId.courselevel}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      className="bg-[#0063ff] hover:bg-[#004ecc] text-white px-4 py-2 rounded-full text-sm font-medium shadow-md transition duration-200"
                      onClick={() => navigate(`/StudentDashboard/?courseid=${course?.CourseId._id}`)}
                    >
                      View Course
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default OnBoardingEnrolled;
