import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { ClipLoader } from "react-spinners";

export default function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://stackguard-io.onrender.com/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          password,
        }),
      });

      if (response.ok) {
        alert("Signup successful! Redirecting to sign-in page.");
        navigate("/"); // Redirect to sign-in page
      } else {
        const errorData = await response.json();
        alert(`Signup failed: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Error during signup:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome to Stackguard"
      subtitle="Secure your codebase with advanced secret scanning security best practices"
    >
      <form className="space-y-4" onSubmit={handleSignup}>
        <div className="flex gap-3">
          <input name="firstName" type="text" placeholder="Enter first name" className="w-1/2 px-4 py-2 bg-gray-100 rounded-md outline-none hover:bg-[#F0DFFF] focus:bg-[#F0DFFF] transition-colors" />
          <input name="lastName" type="text" placeholder="Enter last name" className="w-1/2 px-4 py-2 bg-gray-100 rounded-md outline-none hover:bg-[#F0DFFF] focus:bg-[#F0DFFF] transition-colors" />
        </div>
        <input name="email" type="email" placeholder="Enter email ID" className="w-full px-4 py-2 bg-gray-100 rounded-md outline-none hover:bg-[#F0DFFF] focus:bg-[#F0DFFF] transition-colors" />
        <input name="password" type="password" placeholder="Enter password" className="w-full px-4 py-2 bg-gray-100 rounded-md outline-none hover:bg-[#F0DFFF] focus:bg-[#F0DFFF] transition-colors" />
        <input name="confirmPassword" type="password" placeholder="Confirm password" className="w-full px-4 py-2 bg-gray-100 rounded-md outline-none hover:bg-[#F0DFFF] focus:bg-[#F0DFFF] transition-colors" />

        <button
          className="w-full py-2 bg-[#454545] text-white rounded-md hover:bg-[#F0DFFF] hover:text-black hover:font-semibold transition flex justify-center items-center"
          disabled={loading}
        >
          {loading ? <ClipLoader color="#ffffff" size={20} /> : "Create account"}
        </button>

        <p className="text-[14px] text-center text-#000000-500">
          By continuing, you agree to our{" "}
          <a href="#" className="underline">Terms of Service</a> and{" "}
          <a href="#" className="underline">Privacy Policy</a>
        </p>

        <p className="text-center text-[16px] text-#000000-600 mt-8">
          Already have an account?{" "}
          <Link to="/signin" className="underline">Sign in</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
