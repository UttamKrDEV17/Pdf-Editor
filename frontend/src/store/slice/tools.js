import {createSlice}  from "@reduxjs/toolkit";
import Compress from '@/Icons/Compress'
import SplitIcon from '@/Icons/SplitIcon'
import Pdftoword from '@/Icons/Pdftoword'
import Wordtopdf from '@/Icons/Wordtopdf'
import Pdftopptx from '@/Icons/Pdftopptx'
import Pptxtopdf from '@/Icons/Pptxtopdf'
import Pdftojpg from '@/Icons/Pdftojpg'
import Jpgtopdf from '@/Icons/Jpgtopdf'
import MergeIcon from '@/Icons/MergeIcon'

const initialState = {
    tools: [
  {
    name: "Merge PDF",
    description: "Combine PDFs in the order you want with the easiest PDF merger available.",
    download_header: "PDFs have been merged!",
    icon: <MergeIcon />,
    route: "merge_pdf",
    tag: "Organize"
  },
  {
    name: "Compress PDF",
    description: "Reduce the size of your PDF files while maintaining quality.",
    download_header: "PDFs have been compressed!",
    icon: <Compress />,
    route: "compress_pdf",
    tag: "Compress"
  },
  {
    name: "Split PDF",
    description: "Separate one page or a whole set for easy conversion into independent PDF files.",
    download_header: "PDFs have been split!",
    icon: <SplitIcon />,
    route: "split_pdf",
    tag: "Organize"
  },
  {
    name: "PDF to Word",
    description: "Easily convert your PDF files into easy to edit DOC and DOCX documents. The converted WORD document is almost 100% accurate.",
    download_header: "PDFs have been converted to Word!",
    icon: <Pdftoword />,
    route: "pdf_to_word",
    tag: "Convert"
  },
  {
    name: "Word to PDF",
    description: "Make DOC and DOCX files easy to read by converting them to PDF.",
    download_header: "Word files have been converted to PDF!",
    icon: <Wordtopdf />,
    route: "word_to_pdf",
    tag: "Convert"
  },
  {
    name: "PDF to PowerPoint",
    description: "Turn your PDF files into easy to edit PPT and PPTX slideshows.",
    download_header: "PDFs have been converted to PowerPoint!",
    icon: <Pdftopptx />,
    route: "pdf_to_powerpoint",
    tag: "Convert"
  },
  {
    name: "PowerPoint to PDF",
    description: "Convert PPT and PPTX files to PDF format for easy sharing and viewing.",
    download_header: "PowerPoint files have been converted to PDF!",
    icon: <Pptxtopdf />,
    route: "powerpoint_to_pdf",
    tag: "Convert"
  },
  {
    name: "PDF to JPG",
    description: "Extract high-quality images from your PDF files with ease.",
    download_header: "PDFs have been converted to JPG!",
    icon: <Pdftojpg />,
    route: "pdf_to_jpg",
    tag: "Convert"
  },
  {
    name: "JPG to PDF",
    description: "Convert your images to PDF format quickly and easily.",
    download_header: "JPGs have been converted to PDF!",
    icon: <Jpgtopdf />,
    route: "jpg_to_pdf",
    tag: "Convert"
  },
]
}

const toolsSlice = createSlice({
  name: "tools",
  initialState,
  reducers: {},
})

export const {} = toolsSlice.actions;

export default toolsSlice.reducer;