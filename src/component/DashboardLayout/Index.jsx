import React, { useState } from "react";
import classes from "./dashboard.module.scss";
import Sidebar from "../../component/Sidebar/Index";
import DashboardHeader from "../DashboardHeader/Index";
import DashboardFooter from "../DashboardFooter/Index";
const DashboardLayout = ({ children }) => {
     const [isSidebarOpen, setIsSidebarOpen] = useState(false);

 const toggleSidebar = () => {
    setIsSidebarOpen(! isSidebarOpen);
    console.log("hello"); 
  };
  return (
    <div className={classes.dashboard}>
      <Sidebar isOpen={isSidebarOpen} />
      <div className={classes.dashboard__wrapper}>
        <DashboardHeader toggleSidebar = {toggleSidebar} />
        {children}
      </div>
      <DashboardFooter />
    </div>
  );
};

export default DashboardLayout;
