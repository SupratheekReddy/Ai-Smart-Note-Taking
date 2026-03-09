import React, { useState, useEffect } from "react";
import { getTaskStatus } from "../api/api";
import { useParams } from "react-router-dom";
import TaskProgress from "../components/TaskProgress";
import ResultsViewer from "../components/ResultsViewer";

export default function TaskStatusPage() {
    const { id } = useParams();
    const [task, setTask] = useState(null);

    useEffect(() => {
        const fetchTask = async () => {
            const res = await getTaskStatus(id);
            setTask(res.data);
        };

        const interval = setInterval(fetchTask, 2000);
        return () => clearInterval(interval);
    }, [id]);

    if (!task) return <h2>Loading...</h2>;

    return (
        <div className="container">
            <h1>Task Status</h1>

            <TaskProgress status={task.status} />

            {task.result && <ResultsViewer result={task.result} />}
        </div>
    );
}
