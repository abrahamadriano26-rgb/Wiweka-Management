
"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) return;

    // Navigasi ke Service Dashboard
    router.push("/admin/service");
  };

  return (
    <main className="min-h-screen w-full bg-[#3755BA] flex items-center justify-center px-4 py-10 font-inter">
      <div className="w-full max-w-[49.5rem] min-h-[50rem] bg-white rounded-xl shadow-[0px_4px_6px_rgba(0,0,0,0.1),0px_10px_15px_rgba(0,0,0,0.1)] flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-[24rem] flex flex-col gap-5">

          {/* Logo */}
          <div className="w-full h-20 flex items-center justify-center">
            <Image
              src="/Logo.avif"
              alt="Wiweka Management"
              width={384}
              height={80}
              priority
              className="w-auto h-full object-contain"
            />
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-2xl font-bold leading-8 text-black">
              Login to your account
            </h1>
            <p className="text-sm leading-5 text-slategray mt-2">
              Enter your details to login.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Email */}
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-[3.125rem] px-4 rounded-lg border border-gainsboro outline-none text-black focus:border-dodgerblue"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full h-[3.125rem] px-4 pr-20 rounded-lg border border-gainsboro outline-none text-black focus:border-dodgerblue"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slategray"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slategray">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-dodgerblue"
                />
                Remember me
              </label>

              <a
                href="/forgot-password"
                className="text-royalblue hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full h-12 rounded-lg bg-dodgerblue text-white font-medium hover:bg-royalblue transition-colors"
            >
              Sign In
            </button>

          </form>
        </div>
      </div>
    </main>
  );
}
