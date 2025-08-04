import axios from 'axios';
import React, { useEffect, useState } from 'react';

const LiveSessions = () => {
  
  const [pendingRequests, setPendingRequests] = useState([]);
  const [scheduledSessions, setScheduledSessions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSession, setNewSession] = useState({
    topic: '',
    scheduledDate: '',
    scheduledTime: '',
  })

  useEffect(() => {
    const fetchLiveSessionRequests = async () => {
      try {
        const response = await axios.get(
          'http://localhost:11000/api/Teacher/view-livesession-requests',
          {
            params: { courseId: localStorage.getItem('courseid') },
            withCredentials: true,
          }
        );

        if (response.data.statusCode === 200) {
          const allRequests = response.data.data;
          setPendingRequests(allRequests.filter((req) => req.status === 'Pending'));
        }
      } catch (error) {
        console.error('Error fetching live session requests:', error);
      }
    };

    fetchLiveSessionRequests();
  }, []);


  //effect to fetch all the scheduld live sessions of a particular course

  useEffect(() => {
    
    const fetchScheduledSessions=async()=>{

      try {
        const response=await axios.get("http://localhost:11000/api/Teacher/view-scheduled-sessions",{
          params:{courseId:localStorage.getItem("courseid")},
          withCredentials:true
        })
        console.log("the response of fetching scheduled live sessions is ",response.data)

        if(response.data.statusCode==200)
        {
          setScheduledSessions(response.data.data)
        }
        
      } catch (error) {
        console.log("no live session requests yet")
        
      }
    }
  
    fetchScheduledSessions()
  }, [])
  
  const handleStatusChange = async (requestId, newStatus) => {
    try {
      const response = await axios.put(
        'http://localhost:11000/api/Teacher/update-request-status',
        { requestId, status: newStatus },
        { withCredentials: true }
      );

      if (response.data.statusCode === 201) {
        alert('Session scheduled successfully');
        setScheduledSessions((prev) => [...prev, response.data.data]);
      }
    } catch (error) {
      console.error('Error updating request status:', error);
    }
  };
const ConvertTime=(time)=>{
  const[hours,minutes]=time.split(":")

  const currenttime=new Date()

  return currenttime.setHours(hours,minutes,0,0)

}
 
  const handleCreateSession=async(req,res)=>{

    try {
      const response = await axios.post('http://localhost:11000/api/Teacher/schedule-live-session', 
      {
        topic: newSession.topic,
        scheduledDate: newSession.scheduledDate,
        scheduledTime: ConvertTime(newSession.scheduledTime),
        courseId:localStorage.getItem("courseid")
      }, 
      { withCredentials: true });
  
      if (response.data.statusCode === 201) {
        alert('Live session created successfully');
        setScheduledSessions((prev) => [...prev, response.data.data]);
        setIsModalOpen(false);
        setNewSession({ topic: '', scheduledDate: '', scheduledTime: '' }); // Reset form
      }
    } catch (error) {
      console.error('Error creating live session:', error);
    }
  }
  return (
    <div className="space-y-12 p-4">
      {
   pendingRequests.length>0&&(
      
      <h1 className='text-lg text-center'>Live Session Requests</h1>)
}
      {/* Pending Requests Table */}
      {pendingRequests.length > 0 ? (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="min-w-full">
            <thead className="bg-[#0063ff] text-white">
              <tr>
                {['Student Name', 'Requested Date', 'Requested Time', 'Topic', 'Status', 'Edit'].map((heading) => (
                  <th key={heading} className="py-3 px-6 text-left text-sm font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {pendingRequests.map((session) => (
                <tr key={session.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-6">{session?.studentId?.username}</td>
                  <td className="py-3 px-6">{new Date(session?.requestedDate).toDateString()}</td>
                  <td className="py-3 px-6">{new Date(session?.requestedTime).toLocaleTimeString()}</td>
                  <td className="py-3 px-6">{session?.topic}</td>
                  <td className="py-3 px-6">
                    <span
                      className={`inline-block py-1 px-3 rounded-full text-xs font-medium ${
                        session.status === 'Approved'
                          ? 'bg-green-200 text-green-800'
                          : session.status === 'Rejected'
                          ? 'bg-red-200 text-red-800'
                          : 'bg-yellow-200 text-yellow-800'
                      }`}
                    >
                      {session.status}
                    </span>
                  </td>
                  <td className="py-3 px-6">
                    <select
                      onChange={(e) => handleStatusChange(session._id, e.target.value)}
                      className="border-gray-300 border rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select</option>
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-500">No requests yet.</p>
      )}
      {

    <div className="flex justify-between items-center">
  {scheduledSessions.length > 0 && (
    <h1 className='text-lg text-center'>Scheduled Live Sessions</h1>
  )}
  <button
    onClick={() => setIsModalOpen(true)}
    className="bg-[#0063ff] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
  >
    Create Live Session
  </button>
</div>
    }


      {/* Scheduled Sessions Table */}
      {scheduledSessions.length > 0 ? (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="min-w-full">
            <thead className="bg-[#0063ff] text-white">
              <tr>
                {['Topic', 'Scheduled Date', 'Scheduled Time', 'Start URL'].map((heading) => (
                  <th key={heading} className="py-3 px-6 text-left text-sm font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {scheduledSessions.map((session) => (
                <tr key={session.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-6">{session?.topic}</td>
                  <td className="py-3 px-6">{new Date(session.scheduledDate).toLocaleDateString()}</td>
                  <td className="py-3 px-6">{new Date(session.scheduledTime).toLocaleTimeString()}</td>
                  <td className="py-3 px-6 max-w-xs truncate">
                    <a
                      href={session.start_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {session.start_url}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-500">No scheduled sessions yet.</p>
      )}

{isModalOpen && (
  <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
      <h2 className="text-lg font-semibold mb-4">Create Live Session</h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">Live Session Topic</label>
          <input
            type="text"
            id="topic"
            placeholder="Live Session Topic"
            value={newSession.topic}
            onChange={(e) => setNewSession({ ...newSession, topic: e.target.value })}
            className="w-full border p-2 rounded"
          />
        </div>
        
        <div>
          <label htmlFor="scheduledDate" className="block text-sm font-medium text-gray-700 mb-1">Live Session Date</label>
          <input
            type="date"
            id="scheduledDate"
            value={newSession.scheduledDate}
            onChange={(e) => setNewSession({ ...newSession, scheduledDate: e.target.value })}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label htmlFor="scheduledTime" className="block text-sm font-medium text-gray-700 mb-1">Live Session Time</label>
          <input
            type="time"
            id="scheduledTime"
            value={newSession.scheduledTime}
            onChange={(e) => setNewSession({ ...newSession, scheduledTime: e.target.value })}
            className="w-full border p-2 rounded"
          />
        </div>
      </div>

      <div className="flex justify-end mt-6 space-x-4">
        <button
          onClick={() => setIsModalOpen(false)}
          className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
        >
          Cancel
        </button>
        <button
          onClick={handleCreateSession}
          className="px-4 py-2 rounded bg-[#0063ff] text-white hover:bg-blue-700"
        >
          Create
        </button>
      </div>
    </div>
  </div>
)}


    </div>
  );
};

export default LiveSessions;
