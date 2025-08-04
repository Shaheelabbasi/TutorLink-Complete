import { createSlice } from '@reduxjs/toolkit';


// Initial state for the auth slice
const getStoredEnrollments = () => {
  const data = localStorage.getItem("enrollments");
  if (!data) return []; // if null or empty, return an empty array
  try {
    return JSON.parse(data);
  } catch (err) {
    console.error("Error parsing enrollments from localStorage:", err);
    return [];
  }
}

const initialState = {
  details:getStoredEnrollments()
};

export const enrollmentDetailsSlice = createSlice({
  name: 'enrollment_details',
  initialState,
  reducers: {
    setEnrollmentDetails: (state, action) => {
     state.details = action.payload;
     console.log("payload received heer is ",action.payload)
     console.log("payload for enrollmensts is ",action.payload)
    localStorage.setItem("enrollments", JSON.stringify(state.details));
    },
  
    
  },
});

// Export the actions to use them in components
export const {setEnrollmentDetails, } = enrollmentDetailsSlice.actions;

// Export the reducer to add it to the store
export default enrollmentDetailsSlice.reducer;