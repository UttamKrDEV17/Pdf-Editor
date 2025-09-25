import "../globals.css";
import Header from "../../components/header";

export default function RootLayout({ children }) {
  return (
      <div>
        <Header />
        {children}
      </div>
  );
}
