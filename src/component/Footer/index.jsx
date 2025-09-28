import React from 'react'
import { useLocation } from 'react-router-dom';
import classes from './footer.module.scss';
import { Link } from 'react-router-dom';
const Footer = () => {
const location = useLocation();
const path = location.pathname;

const FooterLinks = [
  { to: "/", name: "Home" },
  { to: "/", name: "ABOUT" },
  { to: "/", name: "GET STARTED" }
];
const loggedInFooter = [
  ...FooterLinks,
  { to: "/", name: "ESTIMATES" },
  { to: "/", name: "FENCES" }
];

  return (
  <>
  <div className={classes.footer}>
    <div className="container">
        <div className={classes.footer__wrapper}>
           <h2 className={classes.footer__wrapper_ttl}>FENFO </h2>
            <ul className={classes.footer__wrapper_list}>
               <ul className={classes.footer__wrapper_list}>
                 {(path === "/" ? FooterLinks : loggedInFooter).map((item, index) => (
                   <li key={index}>
                   <Link to={item.to}>{item.name}</Link>
                   </li>
                  ))}
                 </ul>
            </ul>
        </div>

     
    </div>
    <div className={classes.copyright}>
        <div className="container">
            <ul className={classes.copyright__list}>
                <li><Link to= '/'>©Designed by EITBiz</Link></li>
                <li><Link to= '/'>Privacy Policy</Link></li>
                <li><Link to= '/'>Terms & Condition</Link></li>
            </ul>
        </div>
        </div>
            
  
  </div>
   
  </>
  )
}

export default Footer
