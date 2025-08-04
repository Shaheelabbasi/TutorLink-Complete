import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { FaUserCircle } from 'react-icons/fa';

const dummyFeedbacks = [
  {
    id: 1,
    studentName: 'Ahmed Ali',
    feedback: 'The live session was extremely helpful! The instructor explained concepts very clearly.',
    rating: 5,
  },
  {
    id: 2,
    studentName: 'Sara Khan',
    feedback: 'Good session overall but could be more interactive.',
    rating: 4,
  },
  {
    id: 3,
    studentName: 'John Doe',
    feedback: 'Loved the session, learned a lot about React hooks!',
    rating: 5,
  },
];




function ViewFeedbacks() {
  const [feedbacks, setfeedbacks] = useState([])
  useEffect(() => {
    const fetchFeedbacks=async()=>{
      try {
        const response=await axios.get("http://localhost:11000/api/Teacher/view-feedback",{
          params:{courseId:localStorage.getItem("courseid")},
          withCredentials:true
        })

        if(response.data.statusCode==200)
        {
          setfeedbacks(response.data.data)
        }
      } catch (error) {
        console.log("error fetching feedbacks ",error)
      }
    }
  
    fetchFeedbacks()
  }, [])
console.log("feedback is ",feedbacks)
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#e0e7ff] p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-[#0063ff] mb-2">Student Feedbacks</h1>
        <p className="text-gray-600">See what students are saying about their live session experiences</p>
      </div>

      {/* Feedback Cards */}

      {
        feedbacks?.length > 0 ?
    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {feedbacks?.map((feedback) => (
          <div
            key={feedback._id}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transform transition duration-300"
          >
            {/* Student Avatar and Name */}
            <div className="flex items-center mb-4">
              <div className="text-[#0063ff] text-4xl mr-4">
                <img src={feedback?.userId?.Profilepicture} alt="" className='w-10 h-10 rounded-full' />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">{feedback?.userId?.fullname}</h2>
              </div>
            </div>

            {/* Feedback Text */}
            <p className="text-gray-700 text-sm mb-4 leading-relaxed">
              "{feedback.content}"
            </p>

            {/* Star Rating */}
            <div className="flex items-center">
              {[...Array(feedback.stars)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 mr-1" />
              ))}
              {[...Array(5 - feedback.stars)].map((_, i) => (
                <FaStar key={i} className="text-gray-300 mr-1" />
              ))}
            </div>
          </div>
        ))}
      </div>:
      <p>no feedbacks yet</p>

      }
    </div>
  );
}

export default ViewFeedbacks;