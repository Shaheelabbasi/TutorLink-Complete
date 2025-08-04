import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function OnBoardingTeacherCourses() {
  const [courseData, setCourseData] = useState({
    courseTitle: "",
    description: "",
    thumbnail: "",
    durationInMonths: 1,
    courseLevel: "Beginner",
    enrollmentStart: "",
    enrollmentEnd: "",
    lectures: [],
  });
  const [IsCourseCreated, setIsCourseCreated] = useState(false)

  const navigate = useNavigate();
 
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setCourseData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    } else {
      setCourseData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleLecturesChange=(e)=>{

    const files=Array.from(e.target.files)

    if(files.length>5)
    {
      alert("you can add only up to 5 lectures")
      return
    }

    setCourseData((prev)=>({
      ...prev,
      lectures:files
    }))
  }

 const handleSubmit=async(e)=>{
  e.preventDefault()

  console.log("courselevel is ",courseData.courseLevel)

  const formData = new FormData();
  formData.append("courseTitle", courseData.courseTitle);
  formData.append("description", courseData.description);
  formData.append("thumbnail", courseData.thumbnail);
  formData.append("durationInMonths", courseData.durationInMonths);
  formData.append("courseLevel", courseData.courseLevel);
  formData.append("enrollmentStart", courseData.enrollmentStart);
  formData.append("enrollmentEnd", courseData.enrollmentEnd);
  courseData.lectures.map((lecture) => {
    formData.append("lectures", lecture);
  });
  try {
    const response=await axios.post("http://localhost:11000/api/Teacher/create-course",formData,{withCredentials:true,headers:{"Content-Type":"multipart/form-data"}})
    console.log("Course creation response is ",response.data.data)

    if(response.data.statusCode==201)
    {
      alert("course created successfully")

      navigate("/OnBoardingEnrolledCourses")
      setIsCourseCreated(true)
    }
  } catch (error) {
    alert(error.response.data.message)
    console.log("something went wrong while creating the course ",error)
  }

 }
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto mt-8">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
        Step 2: Create Your Course
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Course Title */}
        <div>
          <label
            htmlFor="courseTitle"
            className="block text-sm font-medium text-gray-600"
          >
            Course Title
          </label>
          <input
            type="text"
            id="courseTitle"
            name="courseTitle"
            value={courseData.courseTitle}
            onChange={handleChange}
            placeholder="Enter course title"
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Course Description */}
        <div>
          <label
            htmlFor="courseDescription"
            className="block text-sm font-medium text-gray-600"
          >
            Course Description
          </label>
          <textarea
            id="courseDescription"
            name="description"
            value={courseData.description}
            onChange={handleChange}
            placeholder="Enter course description"
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
            required
          />
        </div>

        {/* Thumbnail */}
        <div>
          <label
            htmlFor="thumbnail"
            className="block text-sm font-medium text-gray-600"
          >
            Thumbnail{"( png,jpg and jpeg only )"}
          </label>
          <input
            type="file"
            id="thumbnail"
            name="thumbnail"
            onChange={handleChange}
             accept=".png,.jpg,.jpeg"
            placeholder="Enter thumbnail URL (default will be used if empty)"
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Course Level */}
        <div>
          <label
            htmlFor="courseLevel"
            className="block text-sm font-medium text-gray-600"
          >
            Course Level
          </label>
          <select
            id="courseLevel"
            name="courseLevel"
            value={courseData.courseLevel}
            onChange={handleChange}
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="" disabled>Select Course Level</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>




        </div>

        <div>
          <label
            htmlFor="courseDuration"
            className="block text-sm font-medium text-gray-600"
          >
            Course Duration
          </label>
          <select
            id="courseduration"
            name="durationInMonths"
            value={courseData.durationInMonths}
            onChange={handleChange}
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option>Select Course Duration</option>
            <option value="1">1 months</option>
            <option value="2">2 months</option>
            <option value="3">3 months</option>
          </select>




        </div>


        {/* Enrollment Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="enrollmentStart"
              className="block text-sm font-medium text-gray-600"
            >
              Enrollment Start Date
            </label>
            <input
              type="date"
              id="enrollmentStart"
              name="enrollmentStart"
              value={courseData.enrollmentStart}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label
              htmlFor="enrollmentEnd"
              className="block text-sm font-medium text-gray-600"
            >
              Enrollment End Date
            </label>
            <input
              type="date"
              id="enrollmentEnd"
              name="enrollmentEnd"
              value={courseData.enrollmentEnd}
            onChange={handleChange}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        {/* Lectures */}
        <div>
          <label
            htmlFor="lectures"
            className="block text-sm font-medium text-gray-600"
          >
            Course Lectures ( up to 5 pdf and ppt only)
          </label>
          <div className="flex gap-2 mt-2">
            <input
              type="file"
              id="lectures"
              name="lectures"
              multiple
            onChange={handleLecturesChange}
              placeholder="Enter lecture content URL"
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* List of added lectures */}
         


        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
          onClick={() => navigate(`${IsCourseCreated ? "/OnBoardingEnrolledCourses":""}`)}
            type="submit"
            className="w-full py-2 mt-4 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-300"
          >
            Finish 
          </button>
        </div>
      </form>
    </div>
  );
}

export default OnBoardingTeacherCourses;