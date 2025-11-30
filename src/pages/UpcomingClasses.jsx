import React from "react";
import DashboardCard from "./DashboardCard";

const UpcomingClasses = () => (
  <DashboardCard
    title="Upcoming Classes"
    text="No classes scheduled yet."
    buttonText="View Calendar"
    onClick={() => console.log("View Calendar")}
  />
);

export default UpcomingClasses;
