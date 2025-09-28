import React from 'react'
import { Link } from 'react-router-dom'
import classes from "./dashboardfooter.module.scss";
const DashboardFooter = () => {
  return (
    <div>
      <div className={classes.footer}>
               <p>© Designed by EITBiz</p>
               <ul>
                 <li><Link to=''>Privacy Policy</Link> </li>
                 <li><Link to=''>Terms & Condition</Link></li>
               </ul>
             </div>
    </div>
  )
}

export default DashboardFooter
