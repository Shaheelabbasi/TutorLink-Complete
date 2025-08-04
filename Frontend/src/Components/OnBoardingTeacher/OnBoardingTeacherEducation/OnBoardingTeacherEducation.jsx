import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function OnBoardingTeacherEducation({ }) {
  const [education, setEducation] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [degreeLevel, setDegreeLevel] = useState("");
  const [Institute, setInstitute] = useState("");
  const [startYear, setstartYear] = useState("");
  const [endYear, setendYear] = useState("");
  const navigate = useNavigate()
  const [IsEducationAdded, setIsEducationAdded] = useState(false)
  const [Error, setError] = useState(null)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post("http://localhost:11000/api/Teacher/addEducation", {
        fieldOfStudy,
        degreeLevel,
        Institute,
        startYear,
        endYear,
      }, { withCredentials: true })

      console.log("education response is ", response)
      if (response.data.statusCode == 201) {
        alert("education added successfully")
        setIsEducationAdded(true)
        navigate("/OnBoardingTeacherCourses")
      }
    } catch (error) {
      setError(error.response.data.message)
      console.log("error is ", error)
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg mx-auto mt-8">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
        Step 1: Your Educational Information
      </h2>
      <p className="text-center mb-8 font-semibold">
        Add your latest Educational Qualification here:
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="fieldOfStudy"
            className="block text-sm font-medium text-gray-600"
          >
            Field of Study
          </label>
          <input
            type="text"
            id="fieldOfStudy"
            value={fieldOfStudy}
            onChange={(e) => setFieldOfStudy(e.target.value)}
            placeholder="e.g. Computer Science, Mathematics"
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label
            htmlFor="degreeLevel"
            className="block text-sm font-medium text-gray-600"
          >
            Degree Level
          </label>
          <select
            id="degreeLevel"
            value={degreeLevel}
            onChange={(e) => setDegreeLevel(e.target.value)}
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select Degree Level</option>
            <option value="Associate">Associate</option>
            <option value="Bachelors">Bachelors</option>
            <option value="Masters">Masters</option>
            <option value="Doctorate">Doctorate</option>
            <option value="Diploma">Diploma</option>


          </select>
        </div>

        <div>
          <label
            htmlFor="instituteName"
            className="block text-sm font-medium text-gray-600"
          >
            Institute Name
          </label>
          <input
            type="text"
            id="instituteName"
            value={Institute}
            onChange={(e) => setInstitute(e.target.value)}
            placeholder="e.g. Harvard University"
            className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="startingDate"
              className="block text-sm font-medium text-gray-600"
            >
              Starting Date
            </label>
            <input
              type="date"
              id="startingDate"
              value={startYear}
              onChange={(e) => setstartYear(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label
              htmlFor="endingDate"
              className="block text-sm font-medium text-gray-600"
            >
              Ending Date (or Expected)
            </label>
            <input
              type="date"
              id="endingDate"
              value={endYear}
              onChange={(e) => setendYear(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate(`${IsEducationAdded ? "/OnBoardingTeacherCourses" : "/OnBoardingTeacherEducation"}`)}
            type="submit"
            className="w-full py-2 mt-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}

export default OnBoardingTeacherEducation