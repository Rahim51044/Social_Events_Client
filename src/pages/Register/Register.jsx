import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../contex/AuthContex/AuthContext";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const {createUser} = use(AuthContext)
  const handleRegister = e => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photoURL = form.photoURL.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log(name, photoURL, email, password);

    // password validation
      if (password.length < 6) {
    alert("Password must be at least 6 characters long");
    return;
  }
  if (!/[A-Z]/.test(password)) {
    alert("Password must contain at least one uppercase letter");
    return;
  }
  if (!/[a-z]/.test(password)) {
    alert("Password must contain at least one lowercase letter");
    return;
  }

    // Create User
    createUser(email, password)
    .then(result=>{
      console.log(result.user);
      Swal.fire({
        title: "Registration Successful!",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
      form.reset();
      navigate("/");
    })
    .catch(error=>{
            toast.error(error.message);

    })

  }
  return (
    <div>
      <form onSubmit={handleRegister} className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-8 max-w-md mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white">
          Create an Account
        </h2>

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Name
          </label>
          <input
            name="name"
            type="text"
            placeholder="Your name"
            required
            className="w-full input input-bordered focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="photoURL"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Photo URL
          </label>
          <input
            name="photoURL"
            type="text"
            placeholder="Link to your profile photo"
            className="w-full input input-bordered focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Email
          </label>
          <input
            name="email"
            type="email"
            placeholder="example@example.com"
            required
            className="w-full input input-bordered focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Password
          </label>
          <input
            name="password"
            type="password"
            placeholder="At least 6 characters"
            required
            className="w-full input input-bordered focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full btn btn-primary text-white text-lg"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
