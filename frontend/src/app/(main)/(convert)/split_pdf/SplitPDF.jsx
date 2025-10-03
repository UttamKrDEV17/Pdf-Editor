"use client";
import DragAndDrop from "@/components/DragAndDrop";
import SplitPages from "@/Icons/Split/SplitPages";
import SplitRange from "@/Icons/Split/SplitRange";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Extract from "./Extract";


const SplitView = dynamic(() => import("@/components/SplitView"), {
  ssr: false,
});


const SplitPDF = () => {
  const [extractData,setExtractData] = useState({
    mode: 'all',
    pages: '1',
    merge: false,
  });
  const [pageCount,setPageCount] = useState(1);
  const [pdfFiles, setPdfFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [splitOptions, setSplitOptions] = useState("range");
  const [rangeValue, setRangeValue] = useState(1);
  const router = useRouter();

  const setHash = (newHash) => {
    router.push(`split_pdf#${newHash}`);
  };

  const handleFilesAdded = (files) => {
    
    setPdfFiles((prev) => [...prev, ...Array.from(files)]);
    setHash(splitOptions)
  };

  const test = pdfFiles.length > 0;

  const handleRemoveFile = (index) => {
    setPdfFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMerge = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push(`/download/${1}/split_pdf`);
    }, 2000);
  };

  return (
    <div
      className={`min-h-[calc(100vh-4rem)] h-[calc(100vh-4rem)] overflow-y-hidden`}
    >
      {/* visual only for empty state */}
      <div
        className={`${
          test ? "hidden" : "flex"
        } flex-col items-center justify-center `}
      >
        <h3 className="mt-8 text-5xl font-bold text-gray-600 tracking-normal p-2">
          Split PDF file
        </h3>
        <p className="tracking-wide text-xl text-gray-600 p-6">
          Separate one page or a whole set for easy conversion into independent
          PDF files.
        </p>
        <DragAndDrop
          text={"Select PDFs or Drop PDFs here"}
          onFilesAdded={handleFilesAdded}
        />
        <p className="text-sm tracking-wide text-gray-600 mt-2">
          or drop PDFs here
        </p>
      </div>

      {/* visible for selected files */}
      <div
        className={`${
          test ? `flex` : "hidden"
        } h-full w-full relative`}
      >
        {/* Left section */}
        <div className="relative h-full flex-1 overflow-y-auto overflow-x-hidden p-6 text-center">
          {pdfFiles.length > 0 ? (
            <SplitView file={pdfFiles[0]} onRemove={handleRemoveFile} setPage={setPageCount}  splitOptions={splitOptions} rangeData={rangeValue} extractData={extractData} setExtractData={setExtractData}/>
          ) : (
            <p className="text-gray-600">No PDF files selected</p>
          )}
          <div
            className={`fixed md:right-[464px] top-28 flex flex-col z-10 gap-4 ${
              sidebarOpen ? "right-80" : "right-3"
            } transition-all duration-300`}
          >
            <div
              className="md:hidden shadow-gray-500 shadow-md rounded-full flex items-center justify-center p-3"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
                <path d="M24 14.187V9.813c-2.148-.766-2.726-.802-3.027-1.53s.083-1.17 1.06-3.223L18.94 1.968c-2.026.963-2.488 1.364-3.224 1.06-.727-.302-.768-.89-1.527-3.027H9.813c-.764 2.144-.8 2.725-1.53 3.027-.752.313-1.203-.1-3.223-1.06L1.968 5.06c.977 2.055 1.362 2.493 1.06 3.224S2.146 9.05 0 9.813v4.375c2.14.76 2.725.8 3.027 1.528.304.734-.08 1.167-1.06 3.223l3.093 3.093c2-.95 2.47-1.373 3.223-1.06.728.302.764.88 1.53 3.027h4.374c.758-2.13.8-2.723 1.537-3.03.745-.308 1.186.1 3.215 1.062l3.093-3.093c-.975-2.05-1.362-2.492-1.06-3.223.3-.726.88-.763 3.027-1.528zm-4.875.764c-.577 1.394-.068 2.458.488 3.578l-1.084 1.084c-1.093-.543-2.16-1.076-3.573-.5-1.396.58-1.8 1.693-2.188 2.877h-1.534c-.398-1.185-.79-2.297-2.183-2.875-1.42-.588-2.507-.045-3.58.488L4.39 18.53c.557-1.118 1.066-2.18.487-3.58-.58-1.39-1.69-1.784-2.876-2.182v-1.533c1.185-.398 2.297-.79 2.875-2.184s.068-2.46-.488-3.58L5.47 4.387c1.082.538 2.162 1.077 3.58.488 1.392-.577 1.785-1.7 2.183-2.875h1.534c.398 1.185.792 2.297 2.184 2.875 1.42.588 2.506.045 3.58-.488l1.084 1.084c-.556 1.12-1.065 2.187-.488 3.58s1.69 1.784 2.875 2.183v1.534c-1.188.398-2.302.79-2.877 2.183zM12 9c1.654 0 3 1.346 3 3s-1.346 3-3 3-3-1.346-3-3 1.346-3 3-3zm0-2a5 5 0 1 0 0 10 5 5 0 1 0 0-10z"></path>
              </svg>
            </div>
          </div>
        </div>
        {/* Right section */}
        <div
          className={`absolute md:relative h-full border-l border-gray-300 bg-gray-50 overflow-y-scroll w-[300px] md:basis-md right-0 top-0 ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          } transition-all duration-300`}
        >
          <h3 className="border-b flex items-center justify-center py-4 text-3xl font-semibold text-gray-700 border-gray-300 w-full">
            Split PDF
          </h3>

          <div className="flex items-center justify-center">
            <div
              className={`border-r border-gray-300 flex items-center border-b justify-center py-4 w-full flex-col text-gray-400 ${
                splitOptions === "range" ? "text-gray-800 border-b-0" : ""
              }`}
              onClick={() => {
                setSplitOptions("range");
                setHash("range");
              }}
            >
              <SplitRange
                color={`${splitOptions === "range" ? "#1e2939" : "#99a1af"}`}
              />
              <p className="text-md font-normal">Range</p>
            </div>

            <div
              className={`border-r border-gray-300 flex border-b items-center justify-center py-4 w-full flex-col text-gray-400 ${
                splitOptions === "pages" ? "text-gray-800 border-b-0" : ""
              }`}
              onClick={() => {
                setSplitOptions("pages");
                setHash("pages");
              }}
            >
              <SplitPages
                color={`${splitOptions === "pages" ? "#1e2939" : "#99a1af"}`}
              />
              <p className="text-sm font-normal">Pages</p>
            </div>
          </div>

          <div className="p-4">
            {/*Range*/}
            <div className={`${splitOptions === "range" ? "block" : "hidden"}`}>
              <div className="flex items-center justify-around p-4">
                <p>Split into page ranges of:</p>
                <input
                  type="number"
                  className="border border-gray-300 rounded-lg px-4 py-2 w-24 focus:outline-none focus:ring-gray-800 transition  focus:ring-2 text-right"
                  min={1}
                  style={{
                    MozAppearance: "textfield",
                    WebkitAppearance: "none",
                    appearance: "textfield",
                  }}
                  value={rangeValue}
                  onChange={(e) => setRangeValue(e.target.value)}
                />
              </div>
              <div className="p-4 bg-sky-100 rounded-md">
                    <p>This PDF will be split into files of {rangeValue} pages.
{pageCount} PDFs will be created.</p>
                </div>
            </div>
            {/*Pages*/}
            <div className={`${splitOptions === "pages" ? "block" : "hidden"}`}>
                  <Extract extractData={extractData} setExtractData={setExtractData}/>
            </div>
          </div>

          <div className="p-4">
            <button
              className="absolute bottom-18 left-1/2 -translate-x-1/2 px-20 text-nowrap items-center py-6 justify-center rounded  bg-gray-800 text-white font-semibold text-2xl"
              onClick={handleMerge}
            >
              Split PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplitPDF;
