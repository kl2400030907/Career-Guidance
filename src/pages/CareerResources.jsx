import React from "react";
import DashboardCard from "./DashboardCard";

const CareerResources = () => (
  <DashboardCard
    title="Career Resources"
    text="Explore resources for career guidance."
    buttonText="View Resources"
    onClick={() => console.log("View Resources")}
  />
);

export default CareerResources;
