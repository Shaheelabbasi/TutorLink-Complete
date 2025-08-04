
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../Store/Features/authslice'; // Import the auth slice
import OnBoardReducer from './Features/onboardTeacherslice'
import enrollmentReducer from './Features/enrollmentdetails.slice'
export const store = configureStore({
  reducer: {
    auth: authReducer,
    onboard_status:OnBoardReducer,
    enrollment_details:enrollmentReducer
    
  },
});

export default store;