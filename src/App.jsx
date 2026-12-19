import Navbar from "./Components/Navbar"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./Pages/Home";


function App() {
 
  return (
    <>
      <Navbar />
      <Home/>
      <ToastContainer position="top-right" />
    </>
  )
}

export default App
