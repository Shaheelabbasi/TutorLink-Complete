import React from 'react'
import {
    Navigate,
    Outlet,
  } from 'react-router';
  
const PrivateWraper = ({IsAuthenticated}) => {
   
     return IsAuthenticated ? <Outlet /> : <Navigate to="/signin" />;

}

export default PrivateWraper


