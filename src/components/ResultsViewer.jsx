export default function ResultsViewer({ result }) {
    return (
        <div className="results-box">
            <h2>AI Findings</h2>
            <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
    );
}
