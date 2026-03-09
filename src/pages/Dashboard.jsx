import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
    return (
        <div className="container">
            <h1>Radiology AI Dashboard</h1>
            <p>Upload scans, view results, and track processing.</p>

            <Link to="/upload" className="btn">Upload Scan</Link>
        </div>
    );
}
