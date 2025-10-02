'use client'
import React from "react";
import LinkButton from "./LinkButton";
import { useSelector } from "react-redux";
import { useParams } from "next/navigation";


const Download = () => {
  const toolLists = useSelector((state) => state.tools.tools)
  
  const params = useParams()
  const {downloadId,tool:toolName} = params;

  return (
    <div className="flex flex-col items-center justify-center overflow-hidden p-2 md:p-0">
      <h3 className="mt-4 p-4 text-3xl font-semibold text-gray-800 tracking-normal">{toolLists.find(tool => tool.route === toolName)?.download_header}</h3>
      <div className="flex gap-2 md:gap-4 items-center">
        <div className="bg-gray-800 hover:bg-gray-500 text-gray-50 font-bold w-10 h-10 flex items-center justify-center rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16">
            <title> back</title>
            <path
              d="M6.533 15.065L.438 8.968c-.116-.116-.208-.255-.27-.4a1.27 1.27 0 0 1 .009-.971c.066-.155.16-.296.277-.415l6.21-6.21A1.27 1.27 0 0 1 8.461.947c.49.49.485 1.295-.017 1.797l-4.02 4.02 10.47-.097a1.24 1.24 0 0 1 1.258 1.258 1.3 1.3 0 0 1-1.282 1.282L4.4 9.305l3.947 3.947c.49.492.485 1.295-.017 1.797s-1.306.508-1.797.017z"
              fill="#fff"
              fillRule="nonzero"
            ></path>
          </svg>
        </div>
        <button className="bg-gray-800 hover:bg-gray-500 text-gray-50 font-bold py-6 px-10 md:px-14 flex rounded-2xl">
          <svg
            aria-hidden="true"
            width="26"
            height="24"
            data-icon="download"
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            className="mr-4"
          >
            <path
              fill="currentColor"
              d="M216 0h80c13.3 0 24 10.7 24 24v168h87.7c17.8 0 26.7 21.5 14.1 34.1L269.7 378.3c-7.5 7.5-19.8 7.5-27.3 0L90.1 226.1c-12.6-12.6-3.7-34.1 14.1-34.1H192V24c0-13.3 10.7-24 24-24zm296 376v112c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V376c0-13.3 10.7-24 24-24h146.7l49 49c20.1 20.1 52.5 20.1 72.6 0l49-49H488c13.3 0 24 10.7 24 24zm-124 88c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20zm64 0c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20z"
            ></path>
          </svg>
          <p className="text-xl md:text-2xl text-nowrap  font-medium">Download {toolLists.find(tool => tool.route === toolName)?.name}</p>
        </button>
      </div>
      <div className="bg-gray-100 flex flex-col rounded-2xl p-6 mt-10 min-w-sm md:min-w-3xl">
            <h4>Continue to...</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {
                    toolLists.map((tool,idx) => 
                    tool.route === toolName ? null : <LinkButton key={idx} tool={tool}/>    
                  )
                }
            </div>
        </div>
    </div>
  );
};

export default Download;
