import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import UploadPage from "./pages/UploadPage.jsx";
import TaskStatusPage from "./pages/TaskStatusPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/upload" element={<UploadPage />} />
                <Route path="/task/:id" element={<TaskStatusPage />} />
            </Routes>
        </BrowserRouter>
    );
}
