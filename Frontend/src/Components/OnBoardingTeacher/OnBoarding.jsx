import React, { useEffect, useState } from 'react'
import OnBoardingHero from './OnBoardingHero/OnBoardingHero'
// import OnBoardingTeacherEducation from './OnBoardingTeacherEducation/OnBoardingTeacherEducation'
// import OnBoardingTeacherCourses from './OnBoardingTeacherCourses/OnBoardingTeacherCourses'
import OnBoardingEnrolled from './OnBoardingEnrolledCourses/OnBoardingEnrolledCourses'
import OnBoardingFormButtons from './OnBoardingFormButtons/OnBoardingFormButtons'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import {SetOnBoardStatus} from '../../Store/Features/onboardTeacherslice'

export function OnBoardingTeacher() {
  const [hasEducation, sethasEducation] = useState(false)
  const [hasCourse, sethasCourse] = useState(false)
  const dispatch=useDispatch()
  useEffect(() => {
    
    const fetchOnBoardingStatus=async()=>
    {
      try {
        const response=await axios.get("http://localhost:11000/api/Teacher/getOnBoardingStatus",{withCredentials:true})
        console.log("onboarding resposne is ",response.data.data)
        const {hasCourse,hasEducation}=response.data.data
        console.log("has Course is ",hasCourse)
        console.log("has education is ",hasEducation)
        if(response.data.statusCode==200)
        {
          console.log("condition true")
        sethasCourse(hasCourse)
        sethasEducation(hasEducation)
        dispatch(SetOnBoardStatus({hasCourse,hasEducation}))

        } 
        

      } catch (error) {
        console.log("error is ",error)
      }
    }
  fetchOnBoardingStatus()
   
  }, [])
  
  return (
    <>
    <OnBoardingHero/>
    <OnBoardingFormButtons />
    </>
  )
}