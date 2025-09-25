import Link from "next/link";
import { useSelector } from "react-redux";

const Sidebar = ({ isOpen, onClose }) => {
  const user = useSelector((state) => state.auth)

  return (
    <aside
      className={`fixed top-0 left-0 h-full w-full bg-white shadow-lg z-50 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      aria-hidden={!isOpen}
    >
      <div className="flex justify-between items-center px-6 py-4 border-b">
        <span className="text-xl font-bold text-gray-800">PDF-Editor</span>
        <button onClick={onClose} aria-label="Close sidebar" className="text-gray-500 hover:text-gray-800 text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><path fill="black" d="M3.64 2.27L7.5 6.13l3.84-3.84A.92.92 0 0 1 12 2a1 1 0 0 1 1 1a.9.9 0 0 1-.27.66L8.84 7.5l3.89 3.89A.9.9 0 0 1 13 12a1 1 0 0 1-1 1a.92.92 0 0 1-.69-.27L7.5 8.87l-3.85 3.85A.92.92 0 0 1 3 13a1 1 0 0 1-1-1a.9.9 0 0 1 .27-.66L6.16 7.5L2.27 3.61A.9.9 0 0 1 2 3a1 1 0 0 1 1-1c.24.003.47.1.64.27"/></svg></button>
      </div>
      <nav className="mt-6 px-6">
        <ul className="flex flex-col gap-6">
          <li>
            <Link href="/merge_pdf" className="text-gray-700 hover:text-red-500 font-medium">MERGE PDF</Link>
          </li>
          <li>
            <Link href="/split_pdf" className="text-gray-700 hover:text-red-500 font-medium">SPLIT PDF</Link>
          </li>
          <li>
            <Link href="/compress_pdf" className="text-gray-700 hover:text-red-500 font-medium">COMPRESS PDF</Link>
          </li>
          
        </ul>
        {!user.isAuthenticated ? (
          <div className="mt-8 flex flex-col gap-3">
          <Link href="/login" className="text-gray-800 hover:text-gray-500 font-medium tracking-wide flex items-center justify-center border py-2 px-4 rounded ">Login</Link>
          <Link href="/register" className="bg-gray-800 hover:bg-gray-500 text-white font-medium tracking-wide py-2 px-4 rounded flex items-center justify-center">Signup</Link>
        </div>
        ): "" }
        
      </nav>
    </aside>
  );
};

export default Sidebar;
