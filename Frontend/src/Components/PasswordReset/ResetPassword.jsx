import React from 'react'
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const ResetPassword = () => {
   

  const [email, setEmail] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const verifyEmail = async () => {
    setError(null);
    setSuccess(null);
    try {
      const response = await axios.post("http://localhost:11000/api/Student/check-email", {
        email,
      });

      console.log("response reecived heer is ",response.data)
      if (response.data.statusCode==200) {
        setEmailVerified(true);
      }
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  const handleResetPassword = async () => {

    if(newPassword.trim()==""|| confirmPassword.trim()=="")
    {
        alert("both fields are required")
        return
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:11000/api/Student/reset-password", {
        email,
        newPassword,
      });

      if(res.data.statusCode==200)
      {
      setSuccess("Password reset successful!");
      }
      setTimeout(() => {
        navigate("/signin");
      }, 1500);
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div className="w-full max-w-md bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Reset Password</h2>

      {!emailVerified ? (
        <>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mb-4 px-4 py-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error && (
            <div className="text-red-600 text-sm mb-2">
              {error}{" "}
              <button
                className="text-blue-600 underline ml-2"
                onClick={() => navigate("/signup")}
              >
                Sign up
              </button>
            </div>
          )}
          <button
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            onClick={verifyEmail}
          >
            Continue
          </button>
        </>
      ) : (
        <>
          <input
            type="password"
            placeholder="New password"
            className="w-full mb-4 px-4 py-2 border rounded"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm password"
            className="w-full mb-4 px-4 py-2 border rounded"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
          {success && <div className="text-green-600 text-sm mb-2">{success}</div>}

          <button
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            onClick={handleResetPassword}
          >
            Reset Password
          </button>
        </>
      )}
    </div>
  </div>
  )
}

export default ResetPassword
