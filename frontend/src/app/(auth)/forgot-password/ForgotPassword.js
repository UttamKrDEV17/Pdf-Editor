"use client"
import Image from "next/image"
import Link from "next/link"
import React from 'react'

const ForgotPassword = () => {
  return (
    <div className="flex md:min-h-screen w-full flex-col bg-gray-100 md:flex-row">
      {/* Left Section */}
      <div className="min-h-screen flex flex-col w-full items-center justify-center bg-gray-200 md:w-3/5">
        <p className="text-4xl font-extrabold tracking-tight text-gray-800 mb-2">
          PDF-Editor
        </p>
        <p className="text-2xl font-medium text-gray-800 tracking-wide my-4">
          Reset your password
        </p>
        <p className="text-md text-gray-800 text-center w-3/5 mb-4">
          Enter your email and check your inbox for instructions. Please also
          check your spam folder.
        </p>
        <form className="flex w-4/5 md:w-3/5 flex-col">
          <input
            type="email"
            placeholder="Email"
            className="my-2 w-full rounded-md border border-gray-300 p-2"
          />

          {/* */}
          <button
            type="submit"
            className="my-4 px-8 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-500 self-center"
          >
            Send
          </button>
          <p className="my-4 text-center text-gray-800">
            Already have an account?
            <Link
              href="/login"
              className="ml-2 my-2 text-md text-gray-800 font-semibold hover:underline"
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
      {/* Right Section */}
      <div className="flex w-full items-center justify-center bg-gray-300 md:w-2/5 min-h-screen">
        {/* You can add an illustration or branding here */}
        <div className="flex flex-col m-auto justify-center items-center w-3/4">
          <Image
            src="/reset.png"
            alt="Forgot Password Illustration"
            width={400}
            height={400}
            style={{ height: "auto", width: "auto" }}
            priority
            placeholder="blur"
            blurDataURL="/reset.png"
          />
          <p className="text-3xl font-semibold text-gray-800 tracking-wide my-4">Lost Password?</p>
          <p className="text-gray-800 text-md font-normal tracking-normal">No worries. Let&#39;s get you a new one quickly!</p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword