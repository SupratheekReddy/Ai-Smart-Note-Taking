import React, { useState } from "react";
import FileUploader from "../components/FileUploader";

export default function UploadPage() {
    const [taskId, setTaskId] = useState(null);

    return (
        <div className="container">
            <h1>Upload Radiology Image</h1>
            <FileUploader onUploadComplete={setTaskId} />

            {taskId && (
                <a href={`/task/${taskId}`} className="btn">
                    View Task Status
                </a>
            )}
        </div>
    );
}
