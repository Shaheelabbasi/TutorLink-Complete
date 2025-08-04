
 import React, { useState } from 'react';
import axios from 'axios';

const SubmitComplain = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const courseId=localStorage.getItem("courseid")
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Please fill in all fields.");
      return;
    }

    try {
    const response = await axios.post(
  'http://localhost:11000/api/Student/submit-complain',
  {
    title,
    description,
    courseId,
  },
  {
    withCredentials: true,
  }
);


      if (response.status === 200) {
        alert("Complaint submitted successfully.");
        setTitle('');
        setDescription('');
      } else {
        alert("Failed to submit complaint.");
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("An error occurred while submitting the complaint.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-center text-[#0063ff] mb-6">Submit a Complaint</h2>

        <form onSubmit={handleSubmit}>
          {/* Complaint Title */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-2">Complaint Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter the complaint title..."
              className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0063ff]"
              required
            />
          </div>

          {/* Complaint Description */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              rows="5"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your issue in detail..."
              className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffcf3a]"
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#0063ff] to-[#ffcf3a] text-white font-bold py-3 rounded-full hover:opacity-90 transition-all"
          >
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitComplain;
