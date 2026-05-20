import { useState } from "react";

function ReportUpload({ addReport }) {
  const [reportName, setReportName] = useState("");
  const [reportType, setReportType] = useState("");
  const [reportDate, setReportDate] = useState("");
  const [error, setError] = useState("");

  const handleReport = (e) => {
    e.preventDefault();

    if (!reportName || !reportType || !reportDate) {
      setError("All report fields are required");
      return;
    }

    const newReport = {
      id: Date.now(),
      reportName,
      reportType,
      reportDate,
    };

    addReport(newReport);

    setReportName("");
    setReportType("");
    setReportDate("");
    setError("");
  };

  return (
    <section className="card">
      <h2>Upload Lab Report</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleReport}>
        <input
          type="text"
          placeholder="Report name"
          value={reportName}
          onChange={(e) => setReportName(e.target.value)}
        />

        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="">Select report type</option>
          <option value="Blood Test">Blood Test</option>
          <option value="X-Ray">X-Ray</option>
          <option value="ECG">ECG</option>
          <option value="Scan Report">Scan Report</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="date"
          value={reportDate}
          onChange={(e) => setReportDate(e.target.value)}
        />

        <button type="submit">Add Report</button>
      </form>
    </section>
  );
}

export default ReportUpload;