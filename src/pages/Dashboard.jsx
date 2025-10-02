import React, { useState } from "react";
import UserReportForm from "../components/UserReportForm";
import UserReportMap from "../components/UserReportMap";

const Dashboard = ({ darkMode }) => {
  const [reports, setReports] = useState([]);

  return (
    <div className="p-6">
      <UserReportForm darkMode={darkMode} setReports={setReports} />
      <div className="mt-8">
        <UserReportMap reports={reports} darkMode={darkMode} />
      </div>
    </div>
  );
};

export default Dashboard;
