import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaUserGraduate,FaPlus, } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setEnrollmentDetails } from '../../../Store/Features/enrollmentdetails.slice';




function CourseDetails() {
const [CourseDetails, setCourseDetails] = useState(null)
const [EnrolledStudents, setEnrolledStudents] = useState([])
const [isModalOpen, setIsModalOpen] = useState(false);
const [selectedFiles, setSelectedFiles] = useState([]);
const [IslectureUploaded, setIslectureUploaded] = useState(false)
const dispatch=useDispatch()


const navigate=useNavigate()
  useEffect(() => {
    
    const FetchCourseDetails=async()=>{

      try {
        const response=await axios.get("http://localhost:11000/api/Teacher/view-coursedetails",{
          params:{courseId:localStorage.getItem("courseid")},
          withCredentials:true
        })
       if(response.data.statusCode==200)
       {
        setCourseDetails(response.data.data)
       }

      } catch (error) {
        console.log("error fetching course details are :",error)
      }
    }
  
    FetchCourseDetails()
  }, [IslectureUploaded])
  useEffect(() => {
    
    const FetchEnrollmentDetails=async()=>{

      try {
        const response=await axios.get("http://localhost:11000/api/Teacher/view-enrollments",{
          params:{courseId:localStorage.getItem("courseid")},
          withCredentials:true
        })
       if(response.data.statusCode==200)
       {
         console.log("enrolled students details are :",EnrolledStudents)
        setEnrolledStudents(response.data.data)
        console.log("enrolled stds are :",EnrolledStudents)
        dispatch(setEnrollmentDetails(EnrolledStudents))
       }

      } catch (error) {
        console.log("error fetching course details are :",error)
      }
    }
  
    FetchEnrollmentDetails()
  }, [])
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      alert("You can upload up to 5 files only!");
      return;
    }
    setSelectedFiles(files);
  };
  
  const HandleLectureUpload=async()=>{
    
    const formdata=new FormData()

    if(selectedFiles.length==0)
    {
      alert('please select atleast one file')
      return
    }
    selectedFiles.forEach((file) => {
      formdata.append("lectures", file);
    });

    formdata.append("courseId",localStorage.getItem("courseid"))
    try {

      const response=await axios.post("http://localhost:11000/api/Teacher/addcourse-lectures",formdata,{
        withCredentials:true
      })
      if(response.data.statusCode==201)
      {
        alert("lecture uploaded successfully")

        setIslectureUploaded(true)

        setIsModalOpen(false)
        

      }
    } catch (error) {
      alert(error.response.data.message)
      console.log("error adding the lecture files ",error)
    }

  }
  console.log("Course Details here are :",CourseDetails)
  return (
    <div className="min-h-[180vh] bg-gradient-to-br from-[#f8fafc] to-[#e0e7ff] p-8">
      {/* Course Info */}
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-12">
        <h1 className="text-4xl font-extrabold text-[#0063ff] mb-4">{CourseDetails?.courseTitle}</h1>
        <p className="text-gray-700 mb-4 text-lg">{CourseDetails?.description}</p>
        <div className="text-gray-600 text-sm">
          <span className="font-semibold">Start Date:</span> {new Date(CourseDetails?.enrollmentStart).toDateString()}
        </div>
      </div>

    {/* Lecture Files Section */}
<div className="bg-white rounded-3xl shadow-lg p-8 mt-12 mb-12">
  <h2 className="text-3xl font-bold text-[#0063ff] mb-6">Uploaded Lectures</h2>

  {CourseDetails?.lectures && CourseDetails.lectures.length > 0 ? (
    <div className="space-y-4">
      {CourseDetails.lectures.map((lectureUrl, index) => (
        <div 
          key={index} 
          className="flex items-center justify-between p-4 border rounded-xl hover:shadow-md transition"
        >
          <div className="flex items-center space-x-4">
            <div className="text-[#0063ff] text-2xl">
              📄
            </div>
            <div className="text-gray-800 font-semibold">
              Lecture {index + 1}
            </div>
          </div>
          <a 
            href={lectureUrl.content} 
            download
            rel="noopener noreferrer" 
            className="text-[#0063ff] hover:underline"
          >
            View
          </a>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-gray-500">No lectures uploaded yet.</p>
  )}
</div>






      {/* Students Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-[#0063ff]">Enrolled Students</h2>
        <p className="text-gray-500">{EnrolledStudents.length} Students</p>
        <button 
      onClick={() => setIsModalOpen(true)} 
      className="flex items-center bg-[#0063ff] text-white px-4 py-2 rounded-full shadow-md hover:bg-[#0051d4] transition"
    >
      <FaPlus className="mr-2" /> Add Lectures
    </button>

      </div>

      {/* Students List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {EnrolledStudents.length >0 && EnrolledStudents.map((student) => (
          <div
            key={student.id}
            className="bg-white rounded-2xl shadow-xl p-6  flex items-center space-x-4 hover:shadow-2xl hover:scale-105 transition transform duration-300"
          >
            <div className="text-[#0063ff] text-3xl">
              <FaUserGraduate />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">{student.StudentId?.fullname}</h3>
              <p className="text-gray-500 text-sm">{student.StudentId?.email}</p>
            </div>
          </div>
        ))}
      </div>
  {isModalOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
    <div className="bg-white p-8 rounded-3xl shadow-2xl w-96 relative">
      <h2 className="text-2xl font-bold text-[#0063ff] mb-4">Upload Lecture Files</h2>
      
      <input 
        type="file" 
        multiple 
        name='lectures'
        accept=".pdf,.ppt,.pptx," 
        onChange={handleFileChange}
        className="border-2 border-gray-300 rounded-lg p-2 w-full mb-4"
      />

      {selectedFiles.length > 0 && (
        <div className="mb-4 text-gray-600">
          Selected {selectedFiles.length} file(s)
        </div>
      )}

      <div className="flex justify-end gap-4">
        <button 
          onClick={() => setIsModalOpen(false)} 
          className="px-4 py-2 rounded-full bg-gray-300 hover:bg-gray-400 transition"
        >
          Cancel
        </button>
        <button 
          onClick={() => { 
            HandleLectureUpload()
            ;
          }}
          className="px-4 py-2 rounded-full bg-[#0063ff] text-white hover:bg-[#0051d4] transition"
        >
          Upload
        </button>
      </div>
    </div>
  </div>
)}


    </div>

    
  );
}

export default CourseDetails;