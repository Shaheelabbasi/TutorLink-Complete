import React, { useEffect, useState } from "react";
import engineeringImage from "../OnBoardingImages/engineering.jpeg";
import scienceImage from "../OnBoardingImages/Science.jpeg";
import ProgrammingImage from "../OnBoardingImages/Programming.jpeg";
import CourseCard from "../CourseCard/CourseCard";

import { FaTimes } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SubjectFilter() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");

  const [searchTitle, setSearchTitle] = useState("");


  const [searchResults, setsearchResults] = useState([])

  const [Error, setError] = useState(null)

  const navigate=useNavigate()
  const clearSearch = () => setSearchTitle("");


 const handleSearch=async()=>{
try {
  console.log("i am called")
  const response=await axios.get(`http://localhost:11000/api/Student/search-course?title=${searchTitle}`)
  console.log("response from click is ",response)
   if(response.data.statusCode==200)
   {
     setsearchResults(response.data.data)
     setError(null)
   }

} catch (error) {
  console.log("Error is ",error)
  
}
 }

 useEffect(() => {
   
  const searchwithParams=async()=>{

    try {

      if(searchTitle.trim()=="")
      {
        return
      }
      const response=await axios.get(`http://localhost:11000/api/Student/search-course?title=${searchTitle}`,{
        params:{
          duration:selectedDuration ? selectedDuration :null,
          level:selectedLevel? selectedLevel:null,
        }
      },)

      console.log("search sith params response is ",response)
   if(response.data.statusCode==200)
   {
     setsearchResults(response.data.data)
     setError(null)
   }
    } catch (error) {
      setError(error.response.data.message)
      console.log("api error is  ",error)
    }
  }
 searchwithParams()
  
 }, [selectedDuration,selectedLevel])
 


 const enrollCousre=async(course)=>{

  try {
    

    const response=await axios.post("http://localhost:11000/api/Student/enroll-course",
      {
      title:course.courseTitle,
      teacherid:course.Instructor._id
    },{withCredentials:true})

    console.log("enrollment response is ",response)
if(response.data.statusCode==201)
{
  alert(`Successfully enrolled in ${course.courseTitle}`)
  window.location.href="/OnBoardingStudent"

}

  } catch (error) {

  alert(error.response.data.message)
    console.log("Enrollment error is ",error)
  }
 }
  return (
    <>
      <div className="container py-14 md:py-24 flex flex-col items-center">
        {/* Header Section */}
        <div className="p-6 space-y-4 text-center mb-10">
          <h1 className="text-[#ff8c00] uppercase text-lg font-semibold tracking-wider">
            Our Tutor Subjects
          </h1>
          <p className="text-2xl md:text-4xl font-bold text-gray-900">
            Find an Online Tutor in Any Subject
          </p>
        </div>

        {/* Fancy Search Input */}
        <div className="w-full max-w-2xl flex items-center relative">
          <input
            type="text"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
            className="w-full py-3 pl-5 pr-12 rounded-full border border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-[#0063ff] transition-all duration-300 text-gray-800 placeholder-gray-400"
            placeholder="Search for a course..."
          />

          {/* Clear Button */}
          {searchTitle && (
            <button
              onClick={clearSearch}
              className="absolute right-16 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition"
            >
              <FaTimes size={18} />
            </button>
          )}

          {/* Search Button */}
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#0063ff] hover:bg-[#004bbd] text-white p-3 rounded-full shadow-md transition-all duration-300">
            <FaSearch size={18}

            onClick={handleSearch}
            
            />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 p-4 gap-4">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">Filter by</h2>

          {/* Dropdown: Level */}
          <div className="mb-4">
            <label className="block font-medium mb-2" htmlFor="level">
              Level
            </label>
            <select
              id="level"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
            >
              <option value="">Select Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          {/* Dropdown: Duration */}
          <div>
            <label className="block font-medium mb-2" htmlFor="duration">
              Duration
            </label>
            <select
              id="duration"
              value={selectedDuration}
            onChange={(e) => setSelectedDuration(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
            >
              <option value="">Select Durations</option>
              <option value="1">1 month</option>
              <option value="2">2 months</option>
              <option value="3">3 months</option>
            </select>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
            <h1 className="text-xl font-semibold">Results for Subject</h1>
          </div>

{
  Error ? <h1> {Error}</h1>:

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">


            {searchResults?.map((course, index) => (
              <CourseCard
                key={index}
                course={course}
                onClick={() => setSelectedCourse(course)}
              />
            ))}
          </div>
            
          
}
        </main>
      </div>

      {/* Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-[95%] md:max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            {/* Left: Image */}
            <div className="flex items-center justify-center bg-gray-100 p-4">
              <img
                src={selectedCourse.Thumbnail}
                alt={selectedCourse.title}
                className="w-full max-w-xs h-auto object-cover rounded"
              />
            </div>

            {/* Right: Details */}
            <div className="p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {selectedCourse.courseTitle}
                </h2>
                <p className="text-gray-600 mb-4">{selectedCourse.description}</p>
                <div className="text-sm space-y-2">
                  <p>
                    <span className="font-semibold">Tutor:</span>{" "}
                    {selectedCourse.Instructor?.fullname}
                  </p>
                  <p>
                    <span className="font-semibold">Level:</span>{" "}
                    {selectedCourse.courselevel}
                  </p>
                  <p>
                    <span className="font-semibold">Duration:</span>{" "}
                    {selectedCourse.durationInMonths}
                  </p>
                  <p>
                    <span className="font-semibold">EnrollmentEnd:</span>{" "}
                    {new Date(selectedCourse.enrollmentEnd).toDateString()}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  onClick={()=>enrollCousre(selectedCourse)}
                  className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded"

                  
                >
                  Enroll
                </button>
                <button
                  onClick={() =>navigate(`/T_Profile/?id=${selectedCourse.Instructor?._id}`)
                    
                  }
                  className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded"

                 
                >
                  View Tutor Profile
                </button>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SubjectFilter;