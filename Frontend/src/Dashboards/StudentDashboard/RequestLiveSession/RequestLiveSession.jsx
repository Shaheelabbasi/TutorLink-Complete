import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const RequestLiveSession = () => {
  const [requests, setRequests] = useState([]);
  const [HasSentRequest, setHasSentRequest] = useState(false)
  const [Showjoinurl, setShowjoinurl] = useState(false)
  const [formData, setFormData] = useState({
    topic: "",
    requestedDate: "",
    requestedTime: "",
    courseId: localStorage.getItem("courseid")
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const userdetails = JSON.parse(localStorage.getItem("user")) || useSelector(state => state.auth.user)

  const handleSubmit = (e) => {
    e.preventDefault();
    const currentDate = new Date();

    // Set the time from the form input to the current date
    const timeObject = new Date(currentDate.setHours(
      formData.requestedTime.split(":")[0], // Hour part of the time
      formData.requestedTime.split(":")[1]  // Minute part of the time
    ))
    const dataToSend = {
      ...formData,
      requestedTime: timeObject, // Send the Date object with the time
    };

    const RequestLiveSession = async () => {

      try {
        const resposne = await axios.post("http://localhost:11000/api/Student/request-live-session", dataToSend, {
          withCredentials: true
        })

        if (resposne.data.statusCode == 200) {
          setHasSentRequest(true)
          alert("request sent successfully")
          setFormData({
            topic: "",
            requestedDate: "",
            requestedTime: "",
            courseId: ""
          })
        }
      } catch (error) {
        alert(error.response.data.message)
        console.log("the live session error is ", error)
      }
    }

    RequestLiveSession()

  };
  useEffect(() => {

    const loadLiveSessionRequests = async () => {
      try {

        const response = await axios.get("http://localhost:11000/api/Student/view-sentRequests", {
          params: { courseId: localStorage.getItem("courseid"), studentid: userdetails?._id },
          withCredentials: true
        })

        console.log("loaded requests are :", response.data.data)
        if (response.data.statusCode == 200) {
          setRequests(response.data.data)
        }

      } catch (error) {
        console.log("error loading live session requests", error)
      }
    }

    loadLiveSessionRequests()
  }, [HasSentRequest])


  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-10 px-6 rounded-md">
      <div className="max-w-5xl mx-auto">
        {/* Form Section */}

        <div className="bg-white shadow-xl rounded-2xl p-8 mb-10 border border-blue-100">
          <h2 className="text-3xl font-bold text-center text-[#0063ff] mb-6">
            Book Your Live Session
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Fill in the details to request a one-on-one session with a tutor.
          </p>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="col-span-1">
              <label className="block mb-1 font-medium text-gray-700">
                Session Topic
              </label>
              <input
                type="text"
                name="topic"
                placeholder="e.g. Trigonometry, Python Basics..."
                value={formData.topic}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0063ff] focus:outline-none"
              />
            </div>

            <div className="col-span-1">
              <label className="block mb-1 font-medium text-gray-700">
                Preferred Date
              </label>
              <input
                type="date"
                name="requestedDate"
                value={formData.requestedDate}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0063ff] focus:outline-none"
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block mb-1 font-medium text-gray-700">
                Preferred Time
              </label>
              <input
                type="time"
                name="requestedTime"
                value={formData.requestedTime}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0063ff] focus:outline-none"
              />
            </div>

            <div className="col-span-1 md:col-span-2 flex justify-center">
              <button
                type="submit"
                className="bg-[#0063ff] hover:bg-yellow-400 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 shadow-md hover:scale-105"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>

        {/* Status Table Section */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-2xl font-bold text-center text-[#0063ff] mb-6">
            Your Session Requests
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-md shadow-sm">
              <thead>
                <tr className="bg-[#0063ff] text-white">
                  <th className="py-3 px-4 text-left">#</th>
                  <th className="py-3 px-4 text-left">Topic</th>
                  <th className="py-3 px-4 text-left">Date</th>
                  <th className="py-3 px-4 text-left">Time</th>
                  <th className="py-3 px-4 text-left">Status</th>

                </tr>
              </thead>
              <tbody>
                {requests?.map((req, index) => (
                  <tr
                    key={req.id}
                    className="border-t hover:bg-blue-50 transition"
                  >
                    <td className="py-3 px-4">{index + 1}</td>
                    <td className="py-3 px-4">{req.topic}</td>
                    <td className="py-3 px-4">{new Date(req.requestedDate).toDateString()}</td>
                    <td className="py-3 px-4">{new Date(req.requestedTime).toLocaleTimeString()}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 text-sm font-semibold rounded-full ${req.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : req.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                          }`}
                      >
                        {req.status}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      {req.liveSession?.join_url && (
                        <a href={req.liveSession.join_url} target="_blank" rel="noopener noreferrer">
                          {req.liveSession.join_url}
                        </a>
                      )}
                    </td>

                  </tr>
                ))}
                {requests.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-6 text-gray-500">
                      No session requests yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestLiveSession;