import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

function UserComplaintsTable() {
  const [allComplains, setAllComplains] = useState([]);
  const [isUserRestricted, setIsUserRestricted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  
 const enrollmentDetails = useSelector((state) => state.enrollmentDetails?.details);
  useEffect(() => {
    const fetchAllComplains = async () => {
      try {
        const response = await axios.get("http://localhost:11000/api/admin/complains");
        if (response) {
          setAllComplains(response.data.data);
        }
      } catch (error) {
        alert(error.message);
      }
    };

    fetchAllComplains();
  }, [isUserRestricted]);

  const handleRestrict = async (userId, problemId) => {
    const confirmRestrict = window.confirm("Are you sure you want to restrict this user?");
    if (confirmRestrict) {
      try {
        const response = await axios.post('http://localhost:11000/api/admin/restrict-user', {
          restrict: true,
          userId: userId,
          complainId: problemId,
        });

        if (response.status === 200) {
          alert("User has been restricted successfully.");
          setIsUserRestricted(!isUserRestricted); // trigger refetch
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
  };

  const openModal = (complaint) => {
    setSelectedComplaint(complaint);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedComplaint(null);
    setShowModal(false);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-[#0063ff]">User Complaints</h1>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full table-auto text-sm text-left">
          <thead className="bg-[#0063ff] text-white">
            <tr>
              <th className="px-4 py-3">Problem ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Reported By</th>
              <th className="px-4 py-3">Reported Against</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {allComplains.map((complaint, index) => (
              <tr
                key={complaint.problemId}
                className="border-b hover:bg-gray-100 transition"
              >
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{complaint.title}</td>
                <td className="px-4 py-3">{complaint.reportedBy}</td>
                <td className="px-4 py-3">{complaint.reportedAgainst}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      complaint.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : complaint.status === 'Resolved'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {complaint.status}
                  </span>
                </td>
                <td className="px-4 py-3 space-x-2">
                  <button
                    onClick={() => {
                        openModal(complaint)
                        selectedComplaint(complaint)
                    }}
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </button>
                  <button
                    onClick={() =>
                      handleRestrict(complaint?.reportedAgainstId, complaint.problemId)
                    }
                    className="text-red-600 hover:underline"
                  >
                    {
                        complaint.status =="resolved" ? "":"Restrict"
                    }
                </button>
                </td>
              </tr>
            ))}
            {allComplains.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center px-4 py-6 text-gray-500">
                  No complaints found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl"
            >
              &times;
            </button>
            <h3 className="text-xl font-bold text-[#0063ff] mb-4">Complaint Details</h3>
            <p className="text-gray-700 mb-3">
              <strong>Title:</strong> {selectedComplaint.title}
            </p>
            <p className="text-gray-700 mb-6">
              <strong>Description:</strong> {selectedComplaint.description}
            </p>
            <button
              onClick={closeModal}
              className="w-full bg-[#0063ff] text-white py-2 rounded hover:bg-[#0050cc] transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserComplaintsTable;
;
