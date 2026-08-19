"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import PasswordInput from "./components/PasswordInput";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] =
    useState("");

  const validateForm = () => {
    let valid = true;

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Enter valid email");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else {
      setPasswordError("");
    }

    return valid;
  };

  const handleLogin = () => {
    if (!validateForm()) return;

    router.push("/dashboard");
  };

  return (
    <main className="h-screen w-screen overflow-hidden bg-white lg:flex">
      <div className="flex flex-1 items-center justify-center bg-[#FAFAFA] px-4 py-4 h-full">
        <div className="w-full max-w-[560px] rounded-[22px] border border-[#EAE3E2] bg-white px-8 py-7 flex flex-col items-center shadow-[0_4px_24px_rgba(0,0,0,0.02)]">

          <Image
            src="/logo.png"
            alt="Logo"
            width={240}
            height={40}
            priority
          />

          <h1 className="mt-5 text-center text-[24px] font-bold text-[#1A0E0E]">
            Welcome back to{" "}
            <span className="text-[#F33431]">
              Move My Stuff
            </span>
          </h1>

          <p className="mt-2 w-full max-w-[380px] text-center text-[11.5px] leading-[18px] text-[#6E5F5E]">
            Your trusted partner for hassle-free moving. Sign in to manage your bookings and track your moves.
          </p>

          <div className="mt-4 w-full max-w-[380px]">
            <label className="mb-1.5 block text-xs font-semibold text-[#334155]">
              E-mail
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="h-11 w-full rounded-[10px] border border-[#EAE3E2] px-3.5 text-sm outline-none focus:border-[#F33431]"
            />

            {emailError && (
              <p className="mt-1 text-xs text-red-500">
                {emailError}
              </p>
            )}
          </div>

          <div className="mt-3.5 w-full max-w-[380px]">
            <label className="mb-1.5 block text-xs font-semibold text-[#334155]">
              Password
            </label>

            <PasswordInput
              value={password}
              onChange={setPassword}
            />

            {passwordError && (
              <p className="mt-1 text-xs text-red-500">
                {passwordError}
              </p>
            )}
          </div>

          <div className="mt-3.5 flex w-full max-w-[380px] items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-[#6E5F5E] cursor-pointer">
              <input type="checkbox" className="accent-[#F33431] rounded" />
              Remember me
            </label>

            <button
              type="button"
              className="text-[#F33431] hover:underline cursor-pointer font-medium"
            >
              Forgot password?
            </button>
          </div>

          <button
            onClick={handleLogin}
            className="mt-5 h-11 w-full max-w-[380px] rounded-[12px] bg-[#F33431] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(243,52,49,0.3)] hover:opacity-95 transition-all cursor-pointer"
          >
            Log In
          </button>

          <p className="mt-6 text-[11px] text-[#8D8180]">
            Copyright © 2025 Move My Stuff
          </p>
        </div>
      </div>

      <div className="relative hidden lg:block lg:h-full lg:w-[48%] xl:w-[52%]">
        <Image
          src="/moving-family.jpg"
          alt="Moving"
          fill
          priority
          className="object-cover"
        />
      </div>
    </main>
  );
}
