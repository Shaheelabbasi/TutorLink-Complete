import { createSlice } from '@reduxjs/toolkit';

// Initial state for the auth slice


const initialState = {
  hasEducation:false,
  hasCourse: false,
};

export const OnBoardSlice = createSlice({
  name: 'onboard_status',
  initialState,
  reducers: {
    SetOnBoardStatus: (state, action) => {
     state.hasEducation = action.payload.hasEducation;
     state.hasCourse=action.payload.hasCourse
    },
  
    
   
  },
});

// Export the actions to use them in components
export const {SetOnBoardStatus, } = OnBoardSlice.actions;

// Export the reducer to add it to the store
export default OnBoardSlice.reducer;