import ReportUpload from "../components/ReportUpload";

function ReportPage({ reports, addReport, deleteReport }) {
  return (
    <main className="container">
      <ReportUpload addReport={addReport} />

      <section className="card">
        <h2>Lab Report List</h2>

        {reports.length === 0 ? (
          <p>No reports added.</p>
        ) : (
          reports.map((report) => (
            <div className="list-item" key={report.id}>
              <div>
                <h3>{report.reportName}</h3>
                <p>Type: {report.reportType}</p>
                <p>Date: {report.reportDate}</p>
              </div>

              <button onClick={() => deleteReport(report.id)}>Delete</button>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default ReportPage;