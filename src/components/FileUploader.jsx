import React, { useState } from "react";
import { uploadImage } from "../api/api";

export default function FileUploader({ onUploadComplete }) {
    const [file, setFile] = useState(null);

    const handleUpload = async () => {
        if (!file) return alert("Please select an image!");

        const res = await uploadImage(file);
        onUploadComplete(res.data.task_id);
    };

    return (
        <div>
            <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
            />
            <button className="btn" onClick={handleUpload}>Upload</button>
        </div>
    );
}
