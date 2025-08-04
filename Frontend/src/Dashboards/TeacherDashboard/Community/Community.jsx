import axios from "axios";
import React, { useState, useEffect } from "react";
import { FaPlus, FaUserCircle } from "react-icons/fa";
import defaultprofile from '/user.jpg'
import { useSelector } from "react-redux";
function Community() {
    const [view, setView] = useState("all"); 
    const [showModal, setShowModal] = useState(false);
    const [allQuestions, setAllQuestions] = useState([]); // this would come from API
    const [content, setContent] = useState("");
    const [media, setMedia] = useState([]);
    const [previewImage, setPreviewImage] = useState(null);
    const [selectedQuestionId, setSelectedQuestionId] = useState(null);
    const userdetails = JSON.parse(localStorage.getItem("user")) || useSelector(state => state.auth.user)
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files).slice(0, 3);
        setMedia(files);
    };

    const handlePost = async (questionId) => {

        console.log("question id in here ",questionId)
        // This will later be an API call
        const formData = new FormData();
        formData.append("content", content);
        formData.append("questionId", questionId);

        media.forEach((file) => {
            formData.append("answer_media", file); // must match req.files['question_media'] on backend
        });

        try {
            const response = await axios.post("http://localhost:11000/api/Teacher/post-answer", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                withCredentials: true,
            });
      
            console.log("answer posted successfully: ", response.data.data);

            if(response.data.statusCode==201)
            {
                alert("answer posted successfully")
            }
           // setAllQuestions((prev) => [response.data.data, ...prev]); // add new question to UI
            setContent("");
            setMedia([]);
            setShowModal(false)

        } catch (error) {
            alert(error.response.data.message)
            console.error("Error posting question:", error);
        }



        //setShowModal(false);
    };


    // useeffect to fetch all the questions and answers in the community for a particular course

    useEffect(() => {

        const fetchQuestions = async () => {
            try {
                const response = await axios.get("http://localhost:11000/api/Teacher/view-all-questions", {
                    params: { courseId: localStorage.getItem("courseid") },
                    withCredentials: true
                }
                )

                if (response.data.statusCode == 200) {
                    console.log("resposne from fetching questions is ", response.data.data)

                    setAllQuestions(response.data.data)
                }
            } catch (error) {
                console.log("error fetching community questions ", error)
            }
        }

        fetchQuestions()
    }, [])

    

    console.log("all question list in teachers community are  ", allQuestions)
    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-6 text-[#0063ff]">
                Course Community
            </h1>

            {/* Toggle View */}
            <div className="flex justify-between items-center mb-4">
                <div className="space-x-3">
                    <button
                        onClick={() => setView("all")}
                        className={`px-4 py-2 rounded ${view === "all"
                            ? "bg-[#0063ff] text-white"
                            : "bg-gray-100 text-gray-700"
                            }`}
                    >
                        All Questions
                    </button>
                </div>

            </div>

            {/* Questions List */}
            {allQuestions.length==0 ? (
                <div className="text-center text-gray-500 italic">No questions yet.</div>
            ) : (
                <div className="space-y-6">
                    {allQuestions?.map((q) => (
                            <div
                                key={q._id}
                                className="bg-white p-5 rounded-xl shadow border border-gray-200"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <img src={q.studentId?.Profilepicture || defaultprofile} alt="no img"
                                        className="w-10 h-10 rounded-full text-[#0063ff] object-center"

                                    />

                                    <span className="font-semibold text-gray-800">
                                        {q.studentId.fullname}
                                    </span>
                                </div>
                                <p className="text-gray-700">{q.content}</p>

                               


                                {q.media?.length > 0 && (
                                    <div className="flex gap-3 mt-3 flex-wrap">
                                        {q.media.map((img, idx) => (
                                            <img
                                                key={idx}
                                                src={img.url}
                                                alt={`media-${idx}`}
                                                className="w-28 h-28 object-center rounded border"
                                                onClick={() => setPreviewImage(img.url)}
                                            />
                                        ))}
                                    </div>
                                )}

                                {q.answer ? (
                                    <div className="mt-4 border-l-4 border-[#0063ff] bg-[#f8faff] p-4 rounded">
                                        <div className="flex items-center gap-2 mb-2">
                                            <FaUserCircle className="text-xl text-[#ffcf3a]" />
                                            <span className="font-medium text-[#0063ff]">
                                                {q.answer.teacherId.username}
                                            </span>
                                        </div>
                                        <p className="text-gray-700">{q.answer.content}</p>

                                        {q.answer.media?.length > 0 && (
                                            <div className="flex gap-3 mt-2 flex-wrap">
                                                {q.answer.media.map((img, idx) => (
                                                    <img
                                                        key={idx}
                                                        src={img}
                                                        alt={`ans-img-${idx}`}
                                                        className="w-24 h-24 object-cover rounded border"
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <p className="italic text-sm text-gray-500 mt-2">
                                        No answer yet.
                                    </p>

                                )}
                                 <button
                                    onClick={() => {
                                        // you can later open a modal to type an answer
                                        setShowModal(true)
                                        setSelectedQuestionId(q._id)
                                    }}
                                    className="mt-4 bg-[#ffcf3a] text-black font-semibold px-4 py-2 rounded hover:bg-yellow-400 transition"
                                >
                                    Post an Answer
                                </button>
                            </div>
                        ))}
                </div>
            )}

            {/* Post Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
                        <h2 className="text-2xl font-bold text-[#0063ff] mb-4">
                           Post an Answer
                        </h2>
                        <textarea
                            rows="4"
                            className="w-full p-3 border border-gray-300 rounded mb-3"
                            placeholder="Type your answer here..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageChange}
                            className="mb-3"
                        />
                        <p className="text-sm text-gray-500 mb-4">
                            You can upload up to 3 images
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="bg-gray-200 px-4 py-2 rounded"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={()=>handlePost(selectedQuestionId)}
                                className="bg-[#ffcf3a] px-4 py-2 rounded text-black font-semibold"
                            >
                                Post
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {previewImage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
                    <div className="relative bg-white p-4 rounded-lg shadow-lg max-w-xl w-full">
                        <button
                            className="absolute top-2 right-2 text-3xl text-white bg-black bg-opacity-50 hover:bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center"
                            onClick={() => setPreviewImage(null)}
                        >
                            &times;
                        </button>
                        <img
                            src={previewImage}
                            alt="preview"
                            className="w-full h-auto max-h-[80vh] object-contain rounded"
                        />
                    </div>
                </div>
            )}



        </div>
    );
}

export default Community;
