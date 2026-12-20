## DocuChat FrontEnd

## Navbar

- Created a responsive navigation bar.
- Added DocuChat logo and navigation links.
- Added a theme toggle button.

## PDF Upload Section

- Created a PDF upload section.
- Supports selecting multiple PDF files.
- Displays selected and uploaded PDF file names.
- Allows removing individual files.
- Added an option to remove all selected files.
- Added PDF file type validation.
- Added a 5 MB file size limit.
- Connected PDF upload with the backend API.
- Added loading state and notifications using React Toastify.

## Chat Section

- Created a chat interface to ask questions about uploaded PDFs.
- Connected the chat section with the backend API.
- Passed document IDs from the upload section to the chat section.
- Displays answers based on uploaded documents.
- Added loading and error handling.
- Added Markdown rendering for chatbot responses.
- Added functionality to delete uploaded PDF documents.
- Updates the document list after successful deletion.
- Implemented light and dark mode support.

## Features Section

- Added a features section to highlight DocuChat functionalities.
- Created responsive feature cards.

## Home Page

- Integrated Navbar, PDF Upload, Chat, and Features sections.
- Added smooth scrolling for navigation links.

## API Setup

- Created a separate API service using Axios.
- Configured the backend API base URL.
- Used FormData to upload multiple PDF files.
- Sends PDF deletion requests.
- Sends user questions to the backend.
- Receives responses from backend APIs

## How It Works Section
- Created a How It Works section.
- Explained the DocuChat workflow in four simple steps.
- Added icons for each step.
- Created responsive step cards.

## Footer Section

- Created a clean and responsive footer.
- Added quick navigation links.
- Added copyright information.
- Added a Back to Top button.

## Component	                  Purpose
App.jsx	                        Main application
Navbar	                        Navigation and theme toggle
Home	                        Integrates homepage sections
UploadSection	                PDF selection, upload and deletion
ChatWindow	                    Question and answer interface
Features	                    Displays application features
HowItWorks	                    Explains application workflow
Footer	                        Navigation links and copyright
API.js	                        Connects frontend with backend APIs

### Install Dependencies
- npm install

### Start the Development Server
- npm run dev