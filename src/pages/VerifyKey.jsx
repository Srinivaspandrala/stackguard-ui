import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import AuthLayout from "../components/AuthLayout";

export default function VerifyKey() {
  const [key, setKey] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    setError('')
    if (key.length < 100 || key.length > 1000) {
      setError('Key must be between 100 and 1000 characters')
      return
    }
    // store config key and redirect to dashboard
    localStorage.setItem('configKey', key)
    navigate('/dashboard')
  }

  return (
    <AuthLayout
      title="Verify your public key"
      subtitle="To get started provide your public key for verification"
    >
      <form className="space-y-4" onSubmit={submit}>
        <textarea value={key} onChange={(e) => setKey(e.target.value)} placeholder="Enter your public key" className="w-full px-4 py-2 bg-gray-100 rounded-md outline-none h-40" />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button className="w-full py-2 bg-purple-800 text-white rounded-md hover:bg-purple-900 transition">
          Verify
        </button>
        <p className="text-center text-[14px] text-gray-600 mt-4">
          Don’t have a public key? Contact your administrator
        </p>
      </form>
    </AuthLayout>
  );
}
