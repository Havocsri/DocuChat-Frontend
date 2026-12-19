import UploadSection from "../Components/UploadSection";
import { useState } from "react";
import ChatWindow from "../Components/ChatWindow";

function Home() {
    const [documentIds, setDocumentIds] = useState([]);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-6">
      <UploadSection setDocumentIds={setDocumentIds}/>
      <ChatWindow documentIds={documentIds} />
    </div>
  );
}

export default Home;