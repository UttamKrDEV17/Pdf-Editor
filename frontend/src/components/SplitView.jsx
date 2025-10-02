"use client";
import React, { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "../../node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const SplitView = ({
  file,
  onRemove,
  setPage,
  splitOptions,
  extractData,
  setExtractData,
  rangeData,
}) => {
  const [fileURL, setFileURL] = useState(null);
  const [numPages, setNumPages] = useState(null);

  const range = Number(rangeData);

  const pageGroups = [];
  if (numPages > 1 && Number.isFinite(range) && range > 0) {
    for (let i = 1; i <= numPages; i += range) {
      const end = Math.min(i + range - 1, numPages);
      pageGroups.push([i, end]);
    }
  }

  if (extractData.mode == "all") {
    extractData.pages = String(`1-${numPages}`);
  }

  const parsePages = (input, maxPage) => {
    const result = [];
    input.split(",").forEach((part) => {
      if (part.includes("-")) {
        const [start, end] = part.split("-").map(Number);
        for (let i = start; i <= Math.min(end, maxPage); i++) {
          result.push(i);
        }
      } else {
        const num = Number(part);
        if (num >= 1 && num <= maxPage) result.push(num);
      }
    });
    return result;
  };

  const parsedPages = parsePages(extractData.pages, numPages);

  const togglePage = (pageNum) => {
    const pagesArr = extractData.pages
      ? extractData.pages.split(",").map(Number).filter(Boolean)
      : [];
    let newPagesArr;
    if (pagesArr.includes(pageNum)) {
      // Remove the page if already present
      newPagesArr = pagesArr.filter((p) => p !== pageNum);
    } else {
      // Add the page
      newPagesArr = [...pagesArr, pageNum];
    }
    setExtractData({ ...extractData, pages: newPagesArr.join(",") });
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPage && setPage(numPages); // If you want to pass numPages to parent
  };

  console.log("splitView", splitOptions, extractData);
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFileURL(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (!fileURL) return null;

  return (
    <div className="relative flex flex-col items-center justify-center my-10">
      <Document
        file={fileURL}
        onLoadSuccess={onDocumentLoadSuccess}
        className={"flex justify-center flex-wrap"}
      >
        {/* Range */}
        {splitOptions === "range" &&
          pageGroups.map((group, index) => (
            <div
              key={`group_${index}`}
              className="p-4 flex-col border border-dotted shadow-xl m-4 rounded-lg flex items-center justify-center content-center"
            >
              <div className="flex bg-gray-50">
                {group[0] != group[1] ? (
                  <>
                    <Page
                      key={`page_first_${group[0]}`}
                      pageNumber={group[0]}
                      width={140}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                      className="p-2 bg-gray-50  h-64 w-48"
                    />
                    <p className="text-2xl text-gray-700 flex items-center">
                      ...
                    </p>
                    <Page
                      key={`page_second_${group[1]}`}
                      pageNumber={group[1]}
                      width={140}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                      className="p-2 bg-gray-50  h-64 w-48"
                    />
                  </>
                ) : (
                  <Page
                    key={`page_single_${group[1]}`}
                    pageNumber={group[1]}
                    width={140}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    className="p-2 bg-gray-50  h-64 w-48"
                  />
                )}
              </div>
              {group[0] != group[1] ? (
                <span className="text-xs text-gray-700 mt-1">
                  {group[0]} - {group[1]} of {numPages}
                </span>
              ) : (
                <span className="text-xs text-gray-700 mt-1">
                  {group[0]} of {numPages}
                </span>
              )}
            </div>
          ))}

        {/* Pages */}
        {splitOptions === "pages" &&
          extractData.mode === "all" &&
          Array.from(new Array(numPages), (el, index) => (
            <div
              key={`page_wrap_${index + 1}`}
              className={`flex-col p-4 border border-dotted shadow-xl m-4 rounded-lg flex items-center justify-center content-center ${
                parsedPages.includes(index + 1) ? "bg-gray-50" : ""
              }`}
            >
              <Page
                key={`page_${index + 1}`}
                pageNumber={index + 1}
                width={140}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="p-2 bg-gray-50  h-64 w-48"
              />
              <span className="text-xs text-gray-700 mt-1">
                {index + 1} of {numPages}
              </span>
            </div>
          ))}

        {splitOptions === "pages" &&
          extractData.mode === "pages" &&
          Array.from(new Array(numPages), (el, index) => (
            <div
              key={`page_wrap_${index + 1}`}
              className={`flex-col p-4 border border-dotted shadow-xl m-4 rounded-lg flex items-center justify-center content-center ${
                parsedPages.includes(index + 1) ? "bg-gray-50" : ""
              }`}
              onClick={() => togglePage(index + 1)}
            >
              <Page
                key={`page_${index + 1}`}
                pageNumber={index + 1}
                width={140}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="p-2 bg-gray-50  h-64 w-48"
              />
              <span className="text-xs text-gray-700 mt-1">
                {index + 1} of {numPages}
              </span>
            </div>
          ))}

        {/*Array.from(new Array(numPages), (el, index) => (
          <div
            key={`page_wrap_${index + 1}`}
            className="flex-col p-4 border border-dotted shadow-xl m-4 rounded-lg flex items-center justify-center content-center"
          >
            <Page
              key={`page_${index + 1}`}
              pageNumber={index + 1}
              width={140}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              className="p-2 bg-gray-50  h-64 w-48"
            />
            <span className="text-xs text-gray-700 mt-1">
              {index + 1} of {numPages}
            </span>
          </div>
        ))*/}
      </Document>
    </div>
  );
};

export default SplitView;
