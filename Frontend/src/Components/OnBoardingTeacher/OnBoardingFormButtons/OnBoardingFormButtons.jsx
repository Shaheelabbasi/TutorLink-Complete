import { button } from 'framer-motion/client';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';


function OnBoardingFormButtons() {

const hasEducation=useSelector(state=>state.onboard_status.hasEducation)
const hasCourse=useSelector(state=>state.onboard_status.hasCourse)
const navigate = useNavigate()



  return (
    <>
      <div
        style={{
          minHeight: '70vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#eef2f5',
          padding: '2rem'
        }}
      >
        <div
          style={{
            padding: '2rem',
            backgroundColor: '#f9f9f9',
            borderRadius: '1rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            maxWidth: '600px',
            width: '100%',
            textAlign: 'center'
          }}
        >
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              marginBottom: '0.5rem',
              color: '#0063ff'
            }}
          >
            Let’s Begin Your Journey!
          </h2>
          {
            hasCourse ? <p className='mt-6 mb-6 text-xl'>Add a new Cousre or skip to OnBoarding</p>
          :
          <p
            style={{
              fontSize: '1rem',
              marginBottom: '1.5rem',
              color: '#333'
            }}
          >
            Please start by entering your education details, and then proceed to create your course.
          </p>
}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}
          >
            {
              !hasCourse ? 
            
            <button
              onClick={() => navigate('/OnBoardingTeacherEducation')}
              style={{
                backgroundColor: '#0063ff',
                color: '#fff',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Add Education
            </button>:
            <div>
              <button  style={{
                backgroundColor: '#0063ff',
                color: '#fff',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer'
              }} 
              onClick={()=>navigate("/OnBoardingTeacherCourses")}
              
              >Add a new course</button>
             <button   style={{
                backgroundColor: '#0063ff',
                color: '#fff',
                padding: '0.75rem 1.5rem',
                margin:"0 15px",
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer'
              }}
              onClick={()=>navigate("/OnBoardingEnrolledCourses")}
              
              >skip</button>
              
            </div>

}
          </div>
  

        </div>
      </div>
    </>
  );
  
}

export default OnBoardingFormButtons;
