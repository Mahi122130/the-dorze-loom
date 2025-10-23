"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Check } from "lucide-react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const passwordStrength = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
    special: /[!@#$%^&*]/.test(formData.password),
  };

  const getPasswordStrength = () => {
    const score = Object.values(passwordStrength).filter(Boolean).length;
    if (score === 0) return { text: "Very Weak", color: "bg-red-500", width: "w-1/4" };
    if (score === 1) return { text: "Weak", color: "bg-red-400", width: "w-1/4" };
    if (score === 2) return { text: "Fair", color: "bg-yellow-500", width: "w-1/2" };
    if (score === 3) return { text: "Good", color: "bg-green-400", width: "w-3/4" };
    return { text: "Strong", color: "bg-green-600", width: "w-full" };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    if (!formData.agreeToTerms) {
      alert("Please agree to the terms and conditions");
      return;
    }

    setLoading(true);

    // Mock registration - all users are customers by default
    setTimeout(() => {
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        email: formData.email,
        name: formData.name,
        role: "customer", // Default role for all users
        avatar: `/api/placeholder/100/100?text=${formData.name.charAt(0).toUpperCase()}`,
        joinedDate: new Date().toISOString(),
        phone: "",
        address: "",
        bio: ""
      };

      localStorage.setItem("user", JSON.stringify(userData));
      setLoading(false);

      // Redirect to profile setup
      router.push("/profile/setup");
    }, 1500);
  };

  const passwordStrengthInfo = getPasswordStrength();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Illustration */}
        <div className="flex-1 bg-gradient-to-br from-green-600 to-green-800 hidden lg:flex items-center justify-center p-12">
          <div className="text-center text-white max-w-lg">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <div className="w-24 h-24 bg-white/30 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-2xl">🎨</span>
                </div>
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-6">Join Our Community</h2>
            <p className="text-green-100 text-lg leading-relaxed">
              Become part of Ethiopia's premier artisan marketplace. Discover authentic 
              handwoven textiles and support traditional craftsmanship.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-left">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-300" />
                <span className="text-green-100">Authentic Handmade Products</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-300" />
                <span className="text-green-100">Secure Transactions</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-300" />
                <span className="text-green-100">Direct from Artisans</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-300" />
                <span className="text-green-100">Global Shipping</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-20">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="text-center mb-8">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-700 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">DL</span>
                </div>
                <span className="font-serif text-2xl font-bold text-gray-900">The Dorze Loom</span>
              </Link>
              <p className="mt-4 text-gray-600">Create your account and start shopping</p>
            </div>

            {/* Registration Form */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Get Started</h1>
                <p className="mt-2 text-gray-600">Join our community of craft lovers</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 pr-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      placeholder="Create a password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {formData.password && (
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Password strength</span>
                        <span className={`font-medium ${
                          passwordStrengthInfo.text === "Strong" ? "text-green-600" :
                          passwordStrengthInfo.text === "Good" ? "text-green-500" :
                          passwordStrengthInfo.text === "Fair" ? "text-yellow-500" : "text-red-500"
                        }`}>
                          {passwordStrengthInfo.text}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`h-2 rounded-full transition-all duration-300 ${passwordStrengthInfo.color} ${passwordStrengthInfo.width}`}></div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Check className={`w-3 h-3 ${passwordStrength.length ? 'text-green-500' : 'text-gray-300'}`} />
                          <span>8+ characters</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Check className={`w-3 h-3 ${passwordStrength.uppercase ? 'text-green-500' : 'text-gray-300'}`} />
                          <span>Uppercase</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Check className={`w-3 h-3 ${passwordStrength.number ? 'text-green-500' : 'text-gray-300'}`} />
                          <span>Number</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Check className={`w-3 h-3 ${passwordStrength.special ? 'text-green-500' : 'text-gray-300'}`} />
                          <span>Special char</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10 pr-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      placeholder="Confirm your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    id="agreeToTerms"
                    name="agreeToTerms"
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  <label htmlFor="agreeToTerms" className="ml-2 text-sm text-gray-700">
                    I agree to the{" "}
                    <Link href="/terms" className="text-green-600 hover:text-green-700 font-medium">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-green-600 hover:text-green-700 font-medium">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading || !formData.agreeToTerms}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-4 rounded-xl hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  Already have an account?{" "}
                  <Link href="/login" className="text-green-600 hover:text-green-700 font-semibold">
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>

            {/* Demo Accounts */}
            <div className="mt-8 bg-gray-50 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 text-center">Demo Accounts</h3>
              <div className="space-y-3">
                <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                  <p className="text-sm font-medium text-gray-900">Customer Account</p>
                  <p className="text-xs text-gray-500">customer@dorze.com</p>
                  <p className="text-xs text-gray-500">Password: customer123</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}