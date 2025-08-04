import axios from 'axios';
import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { LuCloudCog } from 'react-icons/lu';

const Feedback = () => {
    const [rating, setRating] = useState(null);
    const [hover, setHover] = useState(null);
    const [content, setContent] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Reset


        try {
            const response = await axios.post("http://localhost:11000/api/Student/provide-feedback", { rating, content }, {
                params: { courseId: localStorage.getItem("courseid") },
                withCredentials: true
            })

            if (response.data.statusCode == 201) {
                alert("feedback posted successfully")
                setContent("");
                setRating(null);
            }
        } catch (error) {
            alert(error.response.data.message)
            setContent("");
            setRating(null);
            console.log("error in posting feedback is ", error)
        }

    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-2xl">
                <h2 className="text-3xl font-bold text-center text-[#0063ff] mb-6">We Value Your Feedback</h2>

                <form onSubmit={handleSubmit}>
                    {/* Content Field */}
                    <div className="mb-6">
                        <label className="block text-lg font-semibold text-gray-700 mb-2">Your Feedback</label>
                        <textarea
                            rows="5"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Write your thoughts..."
                            className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffcf3a]"
                            required
                        ></textarea>
                    </div>

                    {/* Star Rating */}
                    <div className="mb-6">
                        <label className="block text-lg font-semibold text-gray-700 mb-2">Your Rating</label>
                        <div className="flex space-x-2">
                            {[...Array(5)].map((_, index) => {
                                const currentRating = index + 1;
                                return (
                                    <label key={index}>
                                        <input
                                            type="radio"
                                            name="rating"
                                            value={currentRating}
                                            onClick={() => setRating(currentRating)}
                                            className="hidden"
                                        />
                                        <FaStar
                                            size={32}
                                            className="cursor-pointer transition-all"
                                            color={
                                                currentRating <= (hover || rating) ? "#ffcf3a" : "#ccc"
                                            }
                                            onMouseEnter={() => setHover(currentRating)}
                                            onMouseLeave={() => setHover(null)}
                                        />
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-[#0063ff] to-[#ffcf3a] text-white font-bold py-3 rounded-full hover:opacity-90 transition-all"
                    >
                        Submit Feedback
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Feedback;