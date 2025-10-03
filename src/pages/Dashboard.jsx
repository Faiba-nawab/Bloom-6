import React, { useState } from "react";
import UserReportForm from "../components/UserReportForm";
import UserReportMap from "../components/UserReportMap";

const Dashboard = () => {
  const [reports, setReports] = useState([]);


  return (
<div className="p-6">
        {/* Form */}
        <div className="mt-16">
          <UserReportForm setReports={setReports} />
        </div>

        {/* Map */}
        <div className="mt-8">
          <UserReportMap reports={reports} />
        </div>
      </div>
  );
};

export default Dashboard;
