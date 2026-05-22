import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = () => {
    if (email === '' || password === '') {
      setError('Please fill in all fields!')
      return
    }

    setError('')

    console.log('Email:', email)
    console.log('Password:', password)

    navigate('/dashboard')
  }

  return (
    <div className="flex h-screen w-screen">

      {/* Left SIDE */}
      <div className="w-1/2 bg-blue-100 flex flex-col items-center justify-center p-12 text-white relative">

        <div className="w-64 h-64 rounded-2xl flex items-center justify-center mb-8">
          <span className="text-6xl"></span>
        </div>

        <h2 className="text-2xl text-center mb-3 text-slate-500">
          The Corporate Meal, Elevated.
        </h2>

        <p className="text-sm text-center max-w-xs text-slate-500">
          Manage menus, schedules, and analytics for your team's daily dining experience.
        </p>

        <p className="absolute bottom-6 text-xs text-white/50">
          © 2025 MealBells Admin Panel. All rights reserved.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col justify-center px-16 w-1/2 bg-white">

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            <span className="text-orange-800">MealBells</span>
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Welcome Back!
          </p>

          <p className="text-gray-400 text-xs">
            Please enter your details to sign in.
          </p>
        </div>

        {/* FORM */}
        <div className="flex flex-col gap-4 w-full max-w-sm">

          {/* ERROR MESSAGE */}
          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          {/* EMAIL */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-orange-900">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              placeholder="admin@mealbells.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-orange-500 transition"
            />
          </div>

          {/* PASSWORD */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-orange-900">
              PASSWORD
            </label>

            <input
              type="password"
              placeholder="............"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-orange-500 transition"
            />

            <a href="#" className="text-sm text-orange-900 text-right mt-1">
              Forgot Password?
            </a>
          </div>

          {/* BUTTON */}
          <button
            onClick={handleLogin}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition mt-2"
          >
            SIGN IN
          </button>

          {/* DIVIDER */}
          <div className="flex items-center gap-2 my-1">
            <div className="flex-1 h-px bg-gray-200" />

            <span className="text-xs text-orange-900">
              AUTHORIZED ACCESS ONLY
            </span>

            <div className="flex-1 h-px bg-gray-200" />
          </div>

        </div>

        <p className="text-xs text-orange-900 mt-8">
          New admin?{' '}
          <a href="#" className="text-orange-700">
            Contact System Owner
          </a>
        </p>

      </div>
    </div>
  )
}

export default Login