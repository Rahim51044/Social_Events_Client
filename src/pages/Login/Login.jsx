import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../contex/AuthContex/AuthContext";
import Swal from "sweetalert2";
import SocialLogin from "../../shared/SocialLogin";

const Login = () => {
  const navigate = useNavigate()
  const {signInUser} = use(AuthContext)
    const [errorMsg, setErrorMsg] = useState("");
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';


  const handleLognIn = e => {
    e.preventDefault()
    setErrorMsg("");
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;



    // SignInUser
    signInUser(email, password)
      .then((result) => {
        console.log(result.user);
        Swal.fire({
          icon: "success",
          title: "Login Successful!",
          text: `Welcome back, ${result.user.email}`,
          timer: 2000,
          showConfirmButton: false,
        });
        form.reset();
        // navigate("/");
        navigate(from, { replace: true });

      })
      .catch((error) => {
        console.error(error);
        setErrorMsg(error.message);
      });

  }

  return (
    <div>
     <form onSubmit={handleLognIn} className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-8 max-w-md mx-auto space-y-6">
  <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white">Login to Your Account</h2>

  <div>
    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
    <input
      name="email"
      type="email"
      placeholder="you@example.com"
      required
      className="w-full input input-bordered focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div>
    <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
    <input
      name="password"
      type="password"
      placeholder="Enter your password"
      required
      className="w-full input input-bordered focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

   {/* Error Message */}
        {errorMsg && (
          <p className="text-red-500 text-sm text-center -mt-4">{'Invalid password, please try again'}</p>
        )}

  <button type="submit" className="w-full btn btn-primary text-lg">Login</button>

  <div className="flex items-center gap-2">
    <div className="flex-grow h-px bg-gray-300 dark:bg-gray-700"></div>
    <span className="text-sm text-gray-500 dark:text-gray-400">or</span>
    <div className="flex-grow h-px bg-gray-300 dark:bg-gray-700"></div>
  </div>

 <SocialLogin></SocialLogin>

  <p className="text-center text-sm text-gray-600 dark:text-gray-400">
    Don't have an account?{" "}
    <Link to="/register" className="text-blue-600 hover:underline">
      Register
    </Link>
  </p>
</form>

    </div>
  );
};

export default Login;
