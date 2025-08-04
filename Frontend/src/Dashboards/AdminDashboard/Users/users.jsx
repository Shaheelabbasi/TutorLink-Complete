import axios from 'axios';
import React, { useState,useEffect } from 'react';

const usersData = [
  {
    id: 1,
    name: 'Ayesha Khan',
    role: 'Student',
    email: 'ayesha.khan@example.com',
    date: '2025-06-10',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Mr. Usman',
    role: 'Teacher',
    email: 'usman.teacher@example.com',
    date: '2025-06-12',
    status: 'Inactive',
  },
  {
    id: 3,
    name: 'Ali Raza',
    role: 'Student',
    email: 'ali.raza@example.com',
    date: '2025-06-15',
    status: 'Active',
  },
];







function Users() {
const [allUsers, setallUsers] = useState([])
const [IsUserUnRestricted, setIsUserUnRestricted] = useState(false)
useEffect(()=>{

      const allUsers=async()=>{

        try {

            const response=await axios.get("http://localhost:11000/api/admin/users")

             if(response){
                 setallUsers(response.data.data)
             }
            
        } catch (error) {
            alert(error.message)
        }
      }

      allUsers()
    },[IsUserUnRestricted])


 const handleUnrestrict=async(userId)=>{
    const confirmRestrict = window.confirm("Are you sure you want to restrict this user?");
  if (confirmRestrict) {
    try {
      const response = await axios.post('http://localhost:11000/api/admin/unrestrict-user', {
        userId: userId,
      });

      if (response.status === 200) {
        alert("User has been unrestricted successfully.");
        setIsUserUnRestricted(true)
      } else {
        alert("Failed to restrict user.");
      }
    } catch (error) {
      console.error("Error restricting user:", error);
      alert("An error occurred while restricting the user.");
    }
  } else {
    alert("Action cancelled.");
  }
 }
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-[#0063ff]">User Management</h1>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full table-auto text-sm text-left">
          <thead className="bg-[#0063ff] text-white">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Status</th>
              <th className='px-4 py-3'>Action</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-100 transition">
                <td className="px-4 py-3">{user.fullname}</td>
                <td className="px-4 py-3">{user.role}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">{user?.IsRestricted ? "RESTRICTED":"UNRESTRICTED"}</td>
                <td className="px-4 py-3">
               {
                user.IsRestricted ? 
                <button
      onClick={() => handleUnrestrict(user._id)} // Optional: function to unrestrict
      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold hover:bg-green-200 transition"
    >

                UnRestrict User

                </button> :null

               }
                </td>
              </tr>
            ))}
            {allUsers.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center px-4 py-6 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
