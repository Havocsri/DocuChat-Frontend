import Navbar from "./Components/Navbar"
import UploadSection from "./Components/UploadSection"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  

  return (
    <>
      <Navbar />
      <UploadSection />
      <ToastContainer position="top-right" />
      </>
  )
}

export default App
