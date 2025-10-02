'use client'

import { useRef, useState } from "react";


const DragAndDrop = ({text,acceptType="application/pdf", onFilesAdded}) => {
    const inputRef = useRef(null);    
    const [dragActive,setDragActive] = useState(false);

    const handleButtonClick = () => {
        inputRef.current.click();
    }

    const handleFiles = (files) => {
        console.log("Selected files:",files);
        if(onFilesAdded){
            onFilesAdded(files);
        }
    }    
    
    const handleChange = (e) => {
    handleFiles(e.target.files);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

    return (
    <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl min-w-sm md:min-w-md min-h-20 text-center cursor-pointer flex items-center justify-center transition ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-500" }`}
    >
        <input 
            type="file"
            ref={inputRef}
            onChange={handleChange}
            accept={acceptType}
            className="hidden"
            multiple
        />
        <button type="button" onClick={handleButtonClick} className="h-full w-full">{text}</button>
    </div>
  )
}

export default DragAndDrop