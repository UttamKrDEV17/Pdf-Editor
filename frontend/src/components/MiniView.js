"use client";
import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "../../node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const MiniView = ({ file, onRemove }) => {
  const [fileURL, setFileURL] = useState(null);

  const truncateString = (str, maxLength = 20) => {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength) + "...";
  };

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFileURL(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!fileURL) return null;

  return (
    <div className="w-48 relative h-64 border-none shadow-md m-1 bg-gray-50 rounded-lg flex flex-col items-center justify-center content-center">
      <Document file={fileURL}>
        <Page
          pageNumber={1}
          width={120}
          renderTextLayer={false}
          renderAnnotationLayer={false}

        />
      </Document>
      <p className="text-xs font-normal text-gray-600 py-2">{truncateString(file.name)}</p>
    </div>
  );
};

export default MiniView;
