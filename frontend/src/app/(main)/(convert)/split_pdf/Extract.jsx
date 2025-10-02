'use client'
import React, { useState } from "react";

const Extract = ({extractData,setExtractData}) => {

  console.log(extractData.mode==="pages")
  return (
    <div className="flex flex-col">
      <div className="p-2">
        <h3>Extract mode:</h3>
        <div className="m-2 flex items-center justify-around">
          <div
            className={`border-2 m-2 transition-all px-8 py-4 rounded-md  text-nowrap ${extractData.mode === 'all' ? 'border-gray-800' : 'border-transparent'}`}
            onClick={() => setExtractData({...extractData,mode: 'all'})}
          >
            Extract all Pages
          </div>
          <div
            className={`border-2 m-2 transition-all px-8 py-4 rounded-md text-nowrap ${extractData.mode === 'pages' ? 'border-gray-800' : 'border-transparent'}`}
            onClick={() => setExtractData({...extractData,mode: 'pages'})}
          >
            Select pages
          </div>
        </div>

        <div className={`flex-col gap-4 ${extractData.mode === 'pages' ? 'flex' : 'hidden'}`}>
          <div className="flex flex-col gap-2">
            <h3>Pages to extract:</h3>
            <input
              type="text"
              placeholder="example: 1, 3-5"
              className="border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-gray-800 transition  focus:ring-2 placeholder:text-gray-500"
              style={{
                MozAppearance: "textfield",
                WebkitAppearance: "none",
                appearance: "textfield",
              }}
              value={extractData.pages}
              onChange={e => {
    const filtered = e.target.value.replace(/[^0-9,-]/g, "");
    setExtractData({ ...extractData, pages: filtered });
  }}
            />
          </div>
          <div className="flex gap-4">
            <input type="checkbox" className="h-6 w-6" checked={extractData.merge} onChange={(e) => setExtractData({...extractData,merge: e.target.checked})}/>
            <p>Merge extracted pages into one PDF file.</p>
          </div>
          <div className="p-4 bg-sky-100 rounded-md mx-4">
            <p>
              Selected pages will be converted into separate PDF files. {9} PDF
              will be created.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Extract;
