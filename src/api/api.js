import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

// Upload file
export const uploadImage = (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return API.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};

// Get task result
export const getTaskStatus = (taskId) =>
    API.get(`/task/${taskId}`);
