import React, { use } from 'react';
import { AuthContext } from '../contex/AuthContex/AuthContext';
import { useNavigate } from 'react-router';

const SocialLogin = () => {
      const navigate = useNavigate()
    const {signInWithGoogle} = use(AuthContext)

    const handleGoogleLogin = () => {
        signInWithGoogle()
        .then(result=>{
            console.log(result.user);
            navigate('/')
        })
        .catch(error=>{
            console.log(error);
        })
        
        
    }
    return (
        <div>
    <button onClick={handleGoogleLogin}
    type="button"
    className="w-full btn btn-outline flex items-center justify-center gap-2"
  >
    <img
      src="https://www.svgrepo.com/show/475656/google-color.svg"
      alt="Google icon"
      className="w-5 h-5"
    />
    Login with Google
  </button>

        </div>
    );
};

export default SocialLogin;