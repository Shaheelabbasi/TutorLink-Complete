import axios from "axios";
import React, { useState, useEffect } from "react";
import { useSelector,useDispatch } from "react-redux";
import defaultprofile from '/user.jpg'

function Profile() {
  const [user, setUser] = useState();

  const [isEditing, setIsEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState();
  const [selectedFile, setSelectedFile] = useState(null);  
  const [IsProfileUpdated, setIsProfileUpdated] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
      setUser((prevUser) => ({
        ...prevUser,
        profilePicture: imageUrl,
      }));
    }
  };

  const toggleEditMode = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = async() => {
    setIsEditing(false);
    console.log("Updated user data:", user);
 console.log("course id before is ",localStorage.getItem("courseid"))
    const formData = new FormData();
      formData.append("fullname", user.fullname);
      formData.append("email", user.email);
      formData.append("userId", userdetails._id);
     formData.append("courseId",localStorage.getItem("courseid"))
      if (selectedFile) {
        formData.append("profile", selectedFile);
      }
  
    try {
      const response = await axios.put("http://localhost:11000/api/Teacher/update-user", formData, {
       headers:{
        "Content-Type":"multipart/form-data"
       },
        withCredentials: true,
      });
  
      if (response.data.statusCode === 200) {
        console.log("Profile updated successfully:", response.data);
        setIsProfileUpdated(true)
        setIsEditing(false);
      }
    
  }
  catch(error)
  {
    console.log("error is ",error)
  }}

  const userdetails=JSON.parse(localStorage.getItem("user")) || useSelector(state=>state.auth.user) 

  console.log("user details in teacher profile page is ",user)
  useEffect(() => {
    
    const fetchUser=async()=>{

        try {
            const courseid=localStorage.getItem("courseid")
            console.log("user id before the api call is ",userdetails?._id)
            const response=await axios.get("http://localhost:11000/api/Teacher/fetch-teacherdetails",{
               params:{ userId:userdetails?._id,courseId:courseid},
               withCredentials:true
            })
            console.log("data fetching response is ",response.data.data)

            if(response.data.statusCode==200)
            {
                setUser(response.data.data)
            }
        } catch (error) {
            console.log("the error in profile fetching is ",error)
        }
    }
  
    fetchUser()
   
  }, [IsProfileUpdated])
  
 


  console.log("user details in public profile page is ",)

  return (
    <div className="bg-gradient-to-br from-blue-100 to-white p-8 rounded-2xl shadow-xl max-w-4xl mx-auto mt-10">
      <h2 className="text-3xl font-bold text-center text-[#0063ff] mb-8">
        Your Profile
      </h2>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="flex flex-col items-center">
          <img
            src={ user?.Profilepicture || defaultprofile}
            alt="Profile"
            className="rounded-full w-36 h-36 object-cover border-4 border-[#ffcf3a] shadow-md"
          />
          {isEditing && (
            <div className="mt-4 w-full text-center">
              <label className="block text-gray-700 mb-1 font-medium">
                Update Profile Picture
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="p-2 border rounded-lg w-full"
              />
            </div>
          )}
        </div>

        <div className="flex-1 space-y-6">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Name:
            </label>
            {isEditing ? (
              <input
                type="text"
                name="fullname"
                value={user?.fullname}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-[#0063ff]"
              />
            ) : (
              <p className="text-lg text-gray-800">{ user?.fullname}</p>
            )}
          </div>
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Email:
            </label>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={user?.email}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-[#0063ff]"
              />
            ) : (
              <p className="text-lg text-gray-800">{ user?.email}</p>
            )}
        </div>
          

          <div className="pt-4">
            {isEditing ? (
              <button
                onClick={handleSave}
                className="bg-[#0063ff] hover:bg-[#ffcf3a] hover:text-black text-white font-bold py-2 px-6 rounded-lg transition-all duration-300"
              >
                Save Profile
              </button>
            ) : (
              <button
                onClick={toggleEditMode}
                className="bg-[#0063ff] hover:bg-[#ffcf3a] hover:text-black text-white font-bold py-2 px-6 rounded-lg transition-all duration-300"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;