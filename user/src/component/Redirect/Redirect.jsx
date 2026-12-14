import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Redirect = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Get the redirect URL from query parameters or state
    const urlParams = new URLSearchParams(location.search);
    const redirectTo = urlParams.get('to') || urlParams.get('url') || '/';
    
    // Perform the redirect
    if (redirectTo && redirectTo !== location.pathname) {
      navigate(redirectTo, { replace: true });
    } else {
      // If no valid redirect URL, go to home
      navigate('/', { replace: true });
    }
  }, [navigate, location]);

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Redirecting...</span>
        </div>
        <p className="mt-3">Redirecting...</p>
      </div>
    </div>
  );
};

export default Redirect;
