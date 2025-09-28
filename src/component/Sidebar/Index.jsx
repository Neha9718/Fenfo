import React, { useState } from 'react';
import { useNavigate , NavLink} from 'react-router-dom';
import classes from './sidebar.module.scss';
import Button from '../../component/Buttons/Button';
import { Link } from 'react-router-dom';

const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();
const menuListOne = [
{
  to: "/dashboard" ,
  icon: "/assets/images/icon1.svg" ,
  name: "Dashboard" ,
  alt: "dashboard"
},
{
  to: "/estimate" ,
  icon: "/assets/images/icon2.svg" ,
  name: "My Estimate" ,
  alt: "estimate"
}

]
const menuList = [
{
  to: "/VendorsDetails" ,
  icon: "/assets/images/icon3.svg" ,
  name: "Manage Vendors" ,
  alt: "vendors"
},
{
  to: "/CustomerDetails" ,
  icon: "/assets/images/icon4.svg" ,
  name: "Manage Customers" ,
  alt: "customers"
},
{
  to: "/fenceDetail" ,
  icon: "/assets/images/icon5.svg" ,
  name: "Manage Fence" ,
  alt: "fence"
},
{
  to: "/gatesDetail" ,
  icon: "/assets/images/icon6.svg" ,
  name: "Manage Gates" ,
  alt: "gates"
},
{
  to: "/BrandDetails" ,
  icon: "/assets/images/icon7.svg" ,
  name: "Manage Brands" ,
  alt: "brands"
}

]
  return (
    <div>
       
         <div className={`${classes.sidebar}  ${isOpen ? classes.open : classes.closed}`}> 
   
           <Link to='/'> <img src="/assets/images/logo-white.svg" alt="Logo" className={classes.sidebar__logo}/></Link>
            <ul className={classes.sidebar__menus}>
              {menuListOne.map((items , index) => (
               <li key={index}><NavLink to={items.to}  className={({ isActive }) => isActive ? classes.active : undefined}><img src={items.icon} alt={items.alt} />{items.name}</NavLink></li>
              ))}
            
            </ul>
             <h4  className={classes.sidebar__ttl}> Management</h4>
                <ul className={classes.sidebar__menus}>
                  {menuList.map((items , index) => (
                   <li key={index}><NavLink to={items.to}  className={({ isActive }) => isActive ? classes.active : undefined}><img src={items.icon} alt={items.alt} />{items.name}</NavLink></li>
                  ))}
              </ul>
        
            <div className={classes.sidebar__btnGroup}>
                <Button name="Setting" variant="transparent" onClick={()=>navigate('/login')} icon={<img src="./assets/images/settings.svg"  style={{ width: '20px', marginRight: '8px' }} />} />
                <Button name="Logout" variant="primary" onClick={()=>navigate('/')} />
            </div>
          </div>
             
          
    </div>
 
  )
}

export default Sidebar
