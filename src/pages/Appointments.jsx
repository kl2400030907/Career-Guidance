import React from "react";
import DashboardCard from "./DashboardCard";

const Appointments = () => (
  <DashboardCard
    title="Appointments"
    text="Check appointments with counselors."
    buttonText="View Appointments"
    onClick={() => console.log("View Appointments")}
  />
);

export default Appointments;
