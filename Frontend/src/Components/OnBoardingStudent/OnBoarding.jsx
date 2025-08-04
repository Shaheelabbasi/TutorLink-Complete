import React from 'react'
import OnBoardingHero from './OnBoardingHero/OnBoardingHero'
import OnBoardingCourses from './OnBoardingCourses/OnBoardingCourses'
import SubjectFilter from './SubjectFilter/SubjectFilter'
import OnBoardingEnrolled from './OnBoardingEnrolled/OnBoardingEnrolled'

export function OnBoardingStudent() {
  return (
    <>
    <OnBoardingHero/>
    <OnBoardingEnrolled/>
    <SubjectFilter/>
    </>
  )
}