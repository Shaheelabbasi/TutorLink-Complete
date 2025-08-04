import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa"; // icon for button

const CourseDetail = () => {


    const [currentPage, setCurrentPage] = useState(1);

    const [courseDetails, setcourseDetails] = useState(null)
    const lecturesPerPage = 5;

    // Pagination Logic



    useEffect(() => {

        const fetchCourseDetails = async () => {

            try {
                const response = await axios.get("http://localhost:11000/api/Student/get-course-lectures", {
                    params: { courseId: localStorage.getItem("courseid") },
                    withCredentials: true
                }
                )
                console.log("course fetching response is ", response.data.data)

                if (response.data.statusCode == 200) {
                    setcourseDetails(response.data.data)
                }
            } catch (error) {
                console.log("error fetching coure lectures ", error)
            }
        }
        fetchCourseDetails()
    }, [])

    return (
        <div className="container mx-auto px-6 py-12 bg-gradient-to-b from-blue-50 to-white min-h-screen">
            <h2 style={{ color: "#0063ff" }} className="text-4xl font-extrabold mb-6 text-center text-secondary-700">
                Available Lectures
            </h2>
            <p className="text-lg mb-10 text-center text-gray-600">
                Explore a wide range of lectures tailored to boost your skills.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {courseDetails?.lectures?.length === 0 ? (
                    <div className="col-span-full text-center text-2xl text-gray-600">
                        No lectures found.
                    </div>
                ) : (
                    courseDetails?.lectures?.map((lecture, index) => (

                        <div
                            key={index}
                            className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-4 overflow-hidden"
                        >
                            <div className="p-8 flex flex-col items-start justify-between h-full">
                                <div>
                                    <h3
                                        className="text-2xl font-semibold mb-4"
                                        style={{ color: "#0063ff" }}
                                    >
                                        {courseDetails?.courseTitle}
                                    </h3>

                                    <p className="flex items-center text-gray-500 mb-6">
                                        <span className="mr-2 text-blue-600">📚</span>
                                        {"Lecture no :" + (index + 1)}
                                    </p>
                                </div>

                                <a
                                    href={lecture?.content}
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold px-5 py-3 rounded-full hover:from-blue-600 hover:to-indigo-600 transition-all w-full justify-center"
                                >
                                    <FaDownload /> Download Lecture
                                </a>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CourseDetail;