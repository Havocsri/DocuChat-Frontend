import Navbar from "./Components/Navbar"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./Pages/Home";
import { useEffect } from "react";

function App() {
     useEffect(() => {
          window.scrollTo(0, 0);
       }, []);
  return (
    <>
      <Navbar />
      <Home/>
      <ToastContainer position="top-right" />
    </>
  )
}

export default App
