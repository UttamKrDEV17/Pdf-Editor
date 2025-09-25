import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Login = () => {
  return (
    <div className="flex md:min-h-screen w-full flex-col bg-gray-100 md:flex-row">
      {/* Left Section */}
      <div className="flex flex-col min-h-screen w-full items-center justify-center bg-gray-200 md:w-3/5">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-800 mb-2">PDF-Editor</h1>
        <h2 className="text-2xl font-medium text-gray-800 tracking-wide my-4">Login to your account</h2>
        <form className="flex w-4/5 md:w-3/5 flex-col">
          <input type="email" placeholder="Email" className="my-2 w-full rounded-md border border-gray-300 p-2" />
          <input type="password" placeholder="Password" className="my-2 w-full rounded-md border border-gray-300 p-2" />
          <Link href="/forgot-password" className="text-md text-gray-800 flex items-center justify-center my-4 font-semibold hover:underline">
            Forgot Password?
          </Link>
          <button type="submit" className="my-2 w-32 px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-500 self-center">
            Login
          </button>
          <p className="my-4 text-center text-gray-800">
            Don&#39;t have an account?
            <Link href="/register" className="ml-2 text-md text-gray-800 font-semibold hover:underline">Create an account</Link>
          </p>
        </form>
      </div>
      {/* Right Section */}
      <div className="flex w-full items-center justify-center bg-gray-300 md:w-2/5 min-h-screen">
        {/* You can add an illustration or branding here */}
        <div className="flex flex-col w-3/4 m-auto justify-center items-center">
        <Image
          src="/auth.png"
          alt="Register Illustration"
          width={400}
          height={400}
          style={{ height: "auto", width: "auto" }}
          priority
          placeholder="blur"
          blurDataURL="/auth.png"
        />
          <p className="text-3xl font-semibold text-gray-800 tracking-wide my-4">Log in to your workspace

</p>
          <p className="text-gray-800 text-md font-normal tracking-normal">Enter your email and password to access your PDF-Editor account. You are one step closer to boosting your document productivity.</p>
          <Link href={"/"} className="mt-4 w-40 px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-500 text-center">Learn More </Link>
          </div>
      </div>
    </div>
  )
}

export default Login