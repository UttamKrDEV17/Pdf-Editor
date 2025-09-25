import Link from "next/link";
import ForgotPassword from "./ForgotPassword";

export const metadata = {
  title: "Forgot Password - PDF Editor",
  description:
    "Reset your password to regain access to your PDF Editor account.",
};

const page = () => {
  return (
    <ForgotPassword />
  );
};

export default page;
