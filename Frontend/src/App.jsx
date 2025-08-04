import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux'

//utils for private routing
import PrivateWraper from './/Utils/PrivateWraper'

// Pages
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Services from "./Components/Services/Services";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import Courses from './Components/Courses/Courses'
import Contact from "./Components/Contact/Contact";
import SignInPage from "./Components/SignIn/SignInPage/SignInpage";
import SignUpPage from "./Components/SignUp/SignUpPage/SignUpPage";
import Resources from "./Components/Resources/Resources";
import ResetPassword from'./Components/PasswordReset/ResetPassword'
//Student Dashboard

import StudentDashboard from './Dashboards/StudentDashboard/StudentDashboard'
import StudentProfile from './Dashboards/StudentDashboard/Profile/Profile'
import RequestLiveSession from "./Dashboards/StudentDashboard/RequestLiveSession/RequestLiveSession";
import Community from "./Dashboards/StudentDashboard/Community/Community";
import CourseDetail from "./Dashboards/StudentDashboard/CourseDetail/CourseDetail";
import Feedback from "./Dashboards/StudentDashboard/Feedback/Feedback";

//teacher dashboard
import TeacherDashboard from './Dashboards/TeacherDashboard/TeacherDashboard'
import TeacherDashboardProfile from "./Dashboards/TeacherDashboard/Profile/Profile";
import LiveSessions from "./Dashboards/TeacherDashboard/LiveSessions/LiveSessions";
import CourseDetails from './Dashboards/TeacherDashboard/CourseDetails/CourseDetails'
import ViewFeedbacks from "./Dashboards/TeacherDashboard/ViewFeedbacks/ViewFeedbacks";
import TeacherDashboardCommunity from './Dashboards/TeacherDashboard/Community/Community'
// Dashboard Pages
import Profile from "./Dashboards/TeacherDashboard/Profile/Profile";
import MyAppointments from "./Dashboards/TeacherDashboard/MyAppointments/MyAppointments";
import MyCourses from "./Dashboards/TeacherDashboard/MyCourses/MyCourses";
import TeacherResources from "./Dashboards/TeacherDashboard/Resources/Resources"
import Earnings from "./Dashboards/TeacherDashboard/ViewFeedbacks/ViewFeedbacks";
import Reviews from "./Dashboards/TeacherDashboard/Reviews/Reviews";
// import Messages from "./Dashboards/TeacherDashboard/Messages/Messages";

import Users from "./Dashboards/AdminDashboard/Users/users"
import Complains from "./Dashboards/AdminDashboard/Complains/complains"
//onboarding students
import { OnBoardingStudent } from "./Components/OnBoardingStudent/OnBoarding";
import { OnBoardingTeacher } from "./Components/OnBoardingTeacher/OnBoarding";
import TeacherProfile from "../src/Components/OnBoardingTeacher/TeacherProfile/TeacherProfile";


import OnBoardingTeacherEducation from "./Components/OnBoardingTeacher/OnBoardingTeacherEducation/OnBoardingTeacherEducation";
import OnBoardingTeacherCourses from "./Components/OnBoardingTeacher/OnBoardingTeacherCourses/OnBoardingTeacherCourses";
import OnBoardingEnrolledCourses from "./Components/OnBoardingTeacher/OnBoardingEnrolledCourses/OnBoardingEnrolledCourses";
import AdminDashboard from "./Dashboards/AdminDashboard/AdminDashboard"
import SubmitComplain from "./Dashboards/StudentDashboard/Complain/complain";
import TeacherComplain from "./Dashboards/TeacherDashboard/Complains/complains"


function App() {


  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const location = useLocation(); // Now inside Router context

  const IsAuthenticated = useSelector(state => state.auth.isAuthenticated)

  { /* Hide Header/Footer in dashboard routes */ }
  const hideHeaderFooter = location.pathname.startsWith("/TeacherDashboard") || location.pathname.startsWith("/StudentDashboard") || location.pathname.startsWith("/AdminDashboard");

  return (
    <>
      {!hideHeaderFooter && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* OnBoarding routes */}







        {/* Teacher Dashboard Routes */}


        {/* Student Dashboard */}

        {/* <Route path="/profile" element={<Profile />} ></Route> */}



        { /*all the private routes start form here*/}

        <Route element={<PrivateWraper IsAuthenticated={IsAuthenticated} />} >

          <Route path="OnBoardingStudent/" element={<OnBoardingStudent />} />
          <Route path="OnBoardingTeacher/" element={<OnBoardingTeacher />} />
          <Route path="OnBoardingTeacherEducation/" element={<OnBoardingTeacherEducation />} />
          <Route path="OnBoardingTeacherCourses/" element={<OnBoardingTeacherCourses />} />
          <Route path="OnBoardingEnrolledCourses/" element={<OnBoardingEnrolledCourses />} />


          <Route path="StudentDashboard/" element={<StudentDashboard />}>
            <Route path="Profile" element={<StudentProfile />} />
            <Route path="RequestLiveSession" element={<RequestLiveSession />} />
            <Route path="community" element={<Community />} />
            <Route path="coursedetail" element={<CourseDetail />} />
            <Route path="feedback" element={<Feedback />} />
           <Route path="complain" element={<SubmitComplain />} />
          </Route>
         
          <Route path="TeacherDashboard/" element={<TeacherDashboard />}>

          <Route path="TeacherProfile" element={<TeacherDashboardProfile />} />
          <Route path="LiveSessions" element={<LiveSessions />} />
          <Route path="coursedetails" element={<CourseDetails />} />
          <Route path="feedbacks" element={<ViewFeedbacks />} />
          <Route path="community" element={<TeacherDashboardCommunity />} />
          <Route path="complainsteacher" element={<TeacherComplain />} />
          </Route>
    
<Route path="AdminDashboard/" element={<AdminDashboard />}>

          <Route path="users" element={<Users />} />
          <Route path="complains" element={<Complains />} />
          </Route>


        </Route>
        { /*use public routes here */}
        <Route path="T_Profile/" element={<TeacherProfile />} />
        <Route path="reset_password/" element={<ResetPassword />} />

      </Routes>
      {!hideHeaderFooter && <Footer />}




    </>
  );
}

export default App;
