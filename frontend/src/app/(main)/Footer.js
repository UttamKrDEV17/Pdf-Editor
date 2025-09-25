import React from "react";

const Footer = () => {
  return (
    <footer
      className="bg-gray-800 text-gray-200 md:py-6 py-2 w-full"
      role="contentinfo"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm">
          Created by{" "}
          <a
            href="https://github.com/UttamKrDev17"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 hover:underline"
          >
            UttamKrDev17
          </a>
        </p>
        <hr className="md:my-4 my-2 border-t border-gray-600" />
        <p className="text-sm">
          &copy; {new Date().getFullYear()} PDF-Editor. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
