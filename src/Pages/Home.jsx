import UploadSection from "../Components/UploadSection";
import { useState } from "react";
import ChatWindow from "../Components/ChatWindow";
import Features from "../Components/Features";
import HowItWorks from "../Components/HowItWorks";
import Footer from "../Components/Footer";
function Home() {
    const [documentIds, setDocumentIds] = useState([]);
    return (
        <>
            <div id="home" className="grid grid-cols-1 md:grid-cols-2 gap-5 p-6 dark:bg-black">
                <UploadSection setDocumentIds={setDocumentIds} />
                <ChatWindow documentIds={documentIds} />

            </div>
            <Features />
            <HowItWorks />
            <Footer />
        </>
    );
}

export default Home;