import Link from "next/link"
import Login from "./Login";

export const metadata = {
  title: "Login - PDF Editor",
  description: "Login to your PDF Editor account to access powerful PDF editing tools and features.",
}

const page = () => {
  return (
    <Login />
  );
}

export default page
