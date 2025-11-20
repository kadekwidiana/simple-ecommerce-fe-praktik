import { Toaster } from "react-hot-toast";
import FrontpageFooter from "../ui/footer/FrontpageFooter";
import FrontpageNavbar from "../ui/navbar/FrontpageNavbar";

export default function FrontpageLayout({ children }) {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <FrontpageNavbar />
      <div className="min-h-[60vh] mt-24 mb-16 max-w-screen-xl mx-auto">
        {children}
      </div>
      <FrontpageFooter />
    </>
  );
}
