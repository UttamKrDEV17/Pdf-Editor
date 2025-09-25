import "./globals.css";
import ReduxProvider from "@/components/ReduxProvider";
import { Roboto } from "next/font/google";

const roboto = Roboto({ subsets: ["latin"],weight: ["300", "400", "500", "600", "700", "800", "900"] });

export const metadata = {
  title: "PDF-Editor",
  description: "Create and edit PDFs with ease.",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
