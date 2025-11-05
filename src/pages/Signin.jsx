import React, { useState } from 'react';
import AuthLayout from "../components/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { ClipLoader } from "react-spinners";

export default function Signin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await fetch("https://stackguard-io.onrender.com/api/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        Cookies.set("authToken", data.token, { expires: 7 }); // Set token in cookies for 7 days
        navigate("/dashboard"); // Redirect to dashboard
      } else {
        console.error("Sign-in failed");
      }
    } catch (error) {
      console.error("Error during sign-in:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back to Stackguard"
      subtitle="Secure your codebase with advanced secret scanning security best practices"
    >
      <form className="space-y-4" onSubmit={handleSignin}>
        <input name="email" type="email" placeholder="Enter email ID" className="w-full px-4 py-2 bg-gray-100 rounded-md outline-none hover:bg-[#F0DFFF] focus:bg-[#F0DFFF] transition-colors" />
        <input name="password" type="password" placeholder="Enter password" className="w-full px-4 py-2 bg-gray-100 rounded-md outline-none hover:bg-[#F0DFFF] focus:bg-[#F0DFFF] transition-colors" />
        <button
          className="text-[14px] w-full py-2 bg-purple-800 text-white rounded-md hover:bg-purple-900 transition flex justify-center items-center"
          disabled={loading}
        >
          {loading ? <ClipLoader color="#ffffff" size={20} /> : "Sign In"}
        </button>
        <p className="text-center text-[16px] text-gray-600 mt-4">
          Don't have an account?{' '}
          <Link to="/signup" className="underline">Sign up</Link>
        </p>
        <p className="text-xs text-center text-gray-500">
          By continuing, you agree to our{" "}
          <a href="#" className="underline">Terms of Service</a> and{" "}
          <a href="#" className="underline">Privacy Policy</a>
        </p>
      </form>
    </AuthLayout>
  );
}
