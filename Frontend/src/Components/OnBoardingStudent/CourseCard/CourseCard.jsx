import React from 'react'

    const CourseCard = ({ course, onClick }) => {
      return (
        <div
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden cursor-pointer"
          onClick={onClick}
        >
          <img
            src={course.Thumbnail}
            alt={course.title}
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">{course.courseTitle}</h2>
            <p className="text-sm text-gray-600">
              Tutor: <span className="font-medium">{course?.Instructor?.fullname}</span>
            </p>
          </div>
        </div>
      );
    };
    
  

export default CourseCard
