import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Navigate, useLocation } from 'react-router';
import { ClimbingBoxLoader } from 'react-spinners';

const PrivateRouter = ({children}) => {
  const {user, loading} = use(AuthContext)

  const location = useLocation()

  if(loading){
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <ClimbingBoxLoader color="#9333EA" size={20} />
      </div>
    );
  }
  if(user){ 
    return children
  }

  return <Navigate state={location?.pathname} to='/login'></Navigate>
};

export default PrivateRouter;