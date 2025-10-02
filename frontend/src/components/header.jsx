"use client";
import Link from "next/link";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Downfill from "@/Icons/Downfill";
import Wordtopdf from "@/Icons/Wordtopdf";
import Pptxtopdf from "@/Icons/Pptxtopdf";
import Jpgtopdf from "@/Icons/Jpgtopdf";
import Pdftoword from "@/Icons/Pdftoword";
import Pdftoexcel from "@/Icons/Pdftoexcel";
import Pdftopptx from "@/Icons/Pdftopptx";
import Pdftojpg from "@/Icons/Pdftojpg";

const Header = () => {
  const [isSideBarOpen, setSideBarOpen] = useState(false);

  return (
    <header className="border-b border-gray-300 bg-white shadow-sm h-16 px-2 md:px-8 flex items-center justify-between">
      <div className="flex h-full justify-center items-center">
        {/* Mobile Hamburger */}
        <div
          className="flex md:hidden px-2 cursor-pointer"
          onClick={() => setSideBarOpen(!isSideBarOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 24 24"
          >
            <path
              fill="none"
              stroke="black"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 17h14M5 12h14M5 7h14"
            />
          </svg>
        </div>
        <Sidebar isOpen={isSideBarOpen} onClose={() => setSideBarOpen(false)} />
        {/* Logo placeholder */}
        <Link href="/">
          <span className="text-3xl font-extrabold tracking-tight text-gray-800">
            PDF-Editor
          </span>
        </Link>
        {/* Desktop navigation menu */}
        <nav className="ml-12 hidden lg:flex items-center h-full">
          <ul className="gap-12 items-center h-full text-sm flex">
            <li className="text-gray-800 font-medium hover:text-gray-400 tracking-wide">
              <Link href="/merge_pdf">MERGE PDF</Link>
            </li>
            <li className="text-gray-800 font-medium hover:text-gray-500 tracking-wide">
              <Link href="/split_pdf">SPLIT PDF</Link>
            </li>
            <li className="text-gray-800 font-medium hover:text-gray-500 tracking-wide">
              <Link href="/compress_pdf">COMPRESS PDF</Link>
            </li>
            <li className="text-gray-800 h-full relative font-medium tracking-wide flex items-center justify-center gap-1 cursor-pointer group">
              <p>CONVERT PDF</p>
              <span
                className={`transition-transform duration-0 group-hover:rotate-180`}
              >
                <Downfill />
              </span>

              <div className="absolute top-full flex-col left-1/2 transform -translate-x-1/2 hidden group-hover:flex bg-transparent min-w-md  z-10">
                <div className="w-0 h-0 border-l-12 border-r-12 border-b-8 border-transparent border-b-gray-50 flex pt-2 m-auto"></div>
                <div className="bg-gray-50 p-4">
                  <ul className="mt-4 flex justify-between gap-4">
                    <li className="py-2 px-4">
                      <h3 className="font-semibold text-md text-gray-500">
                        CONVERT TO PDF
                      </h3>
                      <ul>
                        <Link href="word_to_pdf" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                          <Wordtopdf w={20}  h={20}/>
                          <p>WORD to PDF</p>
                        </Link>
                        <Link href="excel_to_pdf" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                         <p>EXCEL to PDF</p>
                        </Link>
                        <Link href="pptx_to_pdf" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                          <Pptxtopdf w={20} h={20}/>
                          <p>PPT to PDF</p>
                        </Link>
                        <Link href="jpg_to_pdf" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                          <Jpgtopdf w={20} h={20}/>
                          <p>JPG to PDF</p>
                        </Link>
                      </ul>
                    </li>
                    <li className="py-2 px-4">
                      <h3 className="font-semibold text-md text-gray-500">
                        CONVERT FROM PDF
                      </h3>
                      <ul>
                        <Link href="pdf_to_word" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                          <Pdftoword w={20} h={20} />
                          <p>PDF to WORD</p>
                        </Link>
                        <Link href="pdf_to_excel" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                          <Pdftoexcel w={20} h={20} />
                          <p>PDF to EXCEL</p>
                        </Link>
                        <Link href="pdf_to_pptx" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                          <Pdftopptx w={20} h={20} />
                          <p>PDF to PPT</p>
                        </Link>
                        <Link href="pdf_to_jpg" className="py-2 px-4 hover:bg-gray-200 cursor-pointer flex items-center gap-2 rounded">
                          <Pdftojpg w={20} h={20} />
                          <p>PDF to JPG</p>
                        </Link>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
          </ul>
        </nav>
        {/* Tablet view */}
        <div className="ml-12 group text-gray-800 text-sm font-medium tracking-wide hidden md:flex gap-1 items-center justify-center h-full relative z-10 cursor-pointer">
          <div className="flex items-center gap-1 cursor-pointer">
            <p>ALL PDF TOOLS</p>
            <span className={`transition-transform duration-0 `}>
              <Downfill />
            </span>
          </div>
          <div className="absolute top-full flex-col left-1/2 transform -translate-x-1/2 hidden group-hover:flex bg-transparent min-w-md  z-10">
            <div className="w-0 h-0 border-l-12 border-r-12 border-b-8 border-transparent border-b-gray-50 flex pt-2 m-auto"></div>
            <div className="bg-gray-50 p-4">
              <ul className="mt-4 flex justify-between">
                <li className="py-2 px-4">
                  <h3 className="font-semibold text-md text-gray-500">
                    CONVERT TO PDF
                  </h3>
                  <ul>
                    <Link href="word_to_pdf" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      <Wordtopdf w={20} h={20}/>
                      WORD to PDF
                    </Link>
                    <Link href="excel_to_pdf" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      EXCEL to PDF
                    </Link>
                    <Link href="pptx_to_pdf" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      <Pptxtopdf w={20} h={20} />
                      PPT to PDF
                    </Link>
                    <Link href="jpg_to_pdf" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      <Jpgtopdf w={20} h={20} />
                      JPG to PDF
                    </Link>
                  </ul>
                </li>
                <li className="py-2 px-4">
                  <h3 className="font-semibold text-md text-gray-500">
                    CONVERT FROM PDF
                  </h3>
                  <ul>
                    <Link href="pdf_to_word" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      <Pdftoword w={20} h={20} />
                      PDF to WORD
                    </Link>
                    <Link href="pdf_to_excel" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      <Pdftoexcel w={20} h={20} />
                      PDF to EXCEL
                    </Link>
                    <Link href="pdf_to_pptx" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      <Pdftopptx w={20} h={20} />
                      PDF to PPT
                    </Link>
                    <Link href="pdf_to_jpg" className="py-2 px-4 hover:bg-gray-100 cursor-pointer flex items-center gap-2 rounded">
                      <Pdftojpg w={20} h={20} />
                      PDF to JPG
                    </Link>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="items-center gap-4 hidden md:flex">
        <Link
          href="login"
          className="text-gray-800 tracking-wide hover:text-gray-500 text-sm font-medium"
        >
          Login
        </Link>
        <Link
          className="text-white bg-gray-800 text-sm font-medium tracking-wide hover:bg-gray-500 py-1.5 px-3 rounded-md"
          href="/signup"
        >
          Signup
        </Link>
      </div>
    </header>
  );
};

export default Header;
