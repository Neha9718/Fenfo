import React, { useState } from 'react'
import classes from "./dashboardheader.module.scss";
import { useLocation } from 'react-router-dom';
const DashboardHeader = ({ toggleSidebar }) => {
  
      const location = useLocation();
     const isPathDashboard = location.pathname === '/dashboard' 

  return (
    <div>
        <div className={classes.heading}>
         { isPathDashboard  ? <h2 className={classes.heading_ttl}>Dashboard </h2> :   <button className={classes.heading_menuIcon}  onClick={toggleSidebar}> <img src="./assets/images/menu-icon.svg" alt="Menu" /></button>}         
          <img src="/assets/images/orion-logo.svg" alt="logo" className={classes.heading_heading_logo} />
        </div>
       
    </div>
  )
}

export default DashboardHeader
