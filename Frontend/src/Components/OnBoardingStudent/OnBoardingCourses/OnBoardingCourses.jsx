import React, { useEffect } from 'react'
import { motion } from "framer-motion";
import { FaBook, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import engineeringImage from '../OnBoardingImages/engineering.jpeg'
import scienceImage from '../OnBoardingImages/Science.jpeg';
import ProgrammingImage from '../OnBoardingImages/Programming.jpeg';
import EnglishImage from '../OnBoardingImages/English.jpeg';
import { useState } from 'react';
import SubjectFilter from '../SubjectFilter/SubjectFilter';
import { a } from 'framer-motion/client';
import axios from 'axios';

import {useDispatch } from 'react-redux';

export const SubjectList = [
    {
      id: 1,
      name: "Engineering",
      color: "#0063ff",
      delay: 0.2,
      details:
        "Engineering is a broad discipline that involves applying scientific principles to design and build structures, machines, and technology. It includes various fields such as mechanical, electrical, civil, and software engineering. This course provides an in-depth understanding of engineering fundamentals, practical applications, and innovative solutions to modern challenges.",
      tutor: "Dr. John Doe",
      duration: "12 Weeks",
      level: "Advanced",
      image: engineeringImage,
    },
    {
      id: 2,
      name: "Science",
      color: "#00c986",
      delay: 0.3,
      details:
        "Science explores the natural world through observation, experimentation, and analysis. This course covers major scientific disciplines, including physics, chemistry, biology, and environmental science. Students will develop critical thinking skills and gain practical knowledge applicable in research, medicine, and technology.",
      tutor: "Dr. Alice Smith",
      duration: "10 Weeks",
      level: "Intermediate",
      image: scienceImage,
    },
    {
      id: 3,
      name: "Programming",
      color: "#922aee",
      delay: 0.4,
      details:
        "Learn the fundamentals of coding with hands-on experience in Python, JavaScript, Java, and other programming languages. This course covers data structures, algorithms, and real-world applications, preparing students for careers in software development, artificial intelligence, and web technologies.",
      tutor: "Prof. Mark Wilson",
      duration: "8 Weeks",
      level: "Beginner",
      image: ProgrammingImage,
    },
    {
      id: 4,
      name: "English",
      color: "#ea7516",
      delay: 0.5,
      details:
        "This course enhances communication skills through in-depth studies of English grammar, literature, writing techniques, and public speaking. Ideal for students looking to improve their writing skills, comprehension, and overall command of the English language.",
      tutor: "Ms. Emily Johnson",
      duration: "6 Weeks",
      level: "Beginner",
      image: EnglishImage,
    }
  ];
  



function OnBoardingCourses() {


    const [selectedSubject, setSelectedSubject] = useState(null);
    const [searchTitle, setSearchTitle] = useState("");
    const [filteredCourses, setFilteredCourses] = useState([]);
    const navigate = useNavigate();
  const dispatch=useDispatch()
    // Filter courses based on search term
   // const filteredCourses = SubjectList.filter((course) =>
     // course.name.toLowerCase().includes(searchTitle.toLowerCase())
   // );


   useEffect(() => {

    const searchSubjects=async(req,res)=>{


      try {

        if(searchTitle.trim()=="")
        {
          return
        }
        

        const response =await axios.get(`http://localhost:11000/api/Student/search-course`,{
          params:{title:searchTitle}
        })

        if(response.data.statusCode==200)
        {
          setFilteredCourses(response.data.data)
          dispatch(AddSearchResults(response.data.data))
        }
        
      } catch (error) {
        console.log("error is ",error)
      }

    }
  
    const debounce = setTimeout(() => {
      searchSubjects()
    }, 300);
     return () => {
      clearTimeout(debounce)
     }
   }, [searchTitle])
   



  
    // Clear search input
    const clearSearch = () => setSearchTitle("");
  
console.log("the search result is ",filteredCourses)
    return (
        <div className="container py-14 md:py-24 flex flex-col items-center">
          {/* Header Section */}
          <div className="p-6 space-y-4 text-center mb-8">
            <h1 className="text-[#ff8c00] uppercase text-lg font-semibold tracking-wider">
              Our Tutor Subjects
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-gray-900">
              Find an Online Tutor in Any Subject
            </p>
          </div>
    
          {/* Search Input */}
          <div className="mb-8 w-full max-w-xs mx-auto relative">
            <input
              type="text"
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              className="w-full p-3 border rounded-md shadow-md"
              placeholder="Search for a course..."
            />
            {/* Cross button */}
            {searchTitle && (
              <button
                onClick={clearSearch}
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 hover:text-gray-800"
              >
                <FaTimes />
              </button>
            )}
          </div>
    
          {/* Suggestions Section */}
          {searchTitle && (
            <div className="w-full max-w-xs mx-auto bg-white border rounded-md shadow-md mt-2 mb-4">
              {filteredCourses?.map((course) => (
                <div
                  key={course._id}
                  className="flex items-center p-4 cursor-pointer hover:bg-gray-100"
                  onClick={() => setSelectedSubject(course)}
                >
                  <img
                    src={course.Thumbnail}
                    alt={course.courseTitle}
                    className="w-12 h-12 object-cover rounded-md mr-4"
                  />
                  <p className="text-gray-800">{course.courseTitle}</p>
                </div>
              ))}
            </div>
          )}
    
          {/* Cards Section */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
            {SubjectList.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: item.delay, stiffness: 150 }}
                className="p-6 rounded-xl bg-white border border-gray-200 shadow-md 
                          flex flex-col items-center gap-4 transform hover:scale-105 transition-all 
                          hover:shadow-lg cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-lg flex justify-center items-center"
                  style={{ color: item.color, backgroundColor: item.color + "20" }}
                >
                  <FaBook />
                </div>
                <p className="text-lg font-medium text-gray-800">{item.name}</p>
                <button
                  onClick={() => setSelectedSubject(item)}
                  className="px-4 py-2 bg-[#0063ff] text-white rounded-md shadow-md hover:bg-[#004bbd] transition-all"
                >
                  Details
                </button>
              </motion.div>
            ))}
          </div> */}
    
          {/* Popup Modal */}
          {selectedSubject && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-md p-6"
            >
              <div className="bg-white p-8 rounded-xl shadow-lg max-w-4xl w-full relative">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedSubject(null)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl"
                >
                  <FaTimes />
                </button>
    
                {/* Two-Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left Column - Image */}
                  <div className="flex justify-center">
                    <img
                      src={selectedSubject.image}
                      alt={selectedSubject.name}
                      className="w-60 h-60 object-cover rounded-md"
                    />
                  </div>
    
                  {/* Right Column - Details */}
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedSubject.name}
                    </h2>
                    <p className="text-gray-700 mt-3 text-lg">
                      {selectedSubject.details}
                    </p>
                    <p className="text-gray-600 mt-4">
                      <strong>Instructor:</strong> {selectedSubject.tutor}
                    </p>
                    <p className="text-gray-600 mt-2">
                      <strong>Duration:</strong> {selectedSubject.duration}
                    </p>
                    <p className="text-gray-600 mt-2">
                      <strong>Level:</strong> {selectedSubject.level}
                    </p>
                  </div>
                </div>
    
                {/* Enroll Button */}
                <button
                  onClick={() => navigate("/signup?role=student")}
                  className="mt-6 w-full px-6 py-3 bg-secondary text-white text-lg font-semibold rounded-md shadow-md hover:bg-primary transition-all"
                >
                  Enroll Now
                </button>
              </div>
            </motion.div>
          )}
        </div>
      );
}

export default OnBoardingCourses


 