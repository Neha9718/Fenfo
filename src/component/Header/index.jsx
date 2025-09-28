import React, { useState } from 'react';
import classes from './header.module.scss';
import Button from "../Buttons/Button";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiPhoneCall } from "react-icons/fi";
import { IoMailOutline } from "react-icons/io5";
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedInPage = location.pathname === '/home' 
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = false ;
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <header className={classes.header}>
      <div className={classes.header__top}>
        <div className="container">
        <ul>
          <li>
            <a href="tel:+1-234-569-8712">
              <FiPhoneCall size={20} />
              <span>+1-234-569-8712</span>
            </a>
          </li>
          <span className={classes.border}></span>
          <li>
            <a href="mailto:name123@mail.com">
              <IoMailOutline size={25} />
              <span>name123@mail.com</span>
            </a>
          </li>
        </ul>
        </div> 
      </div>
      <nav className={classes.navbar}>
        <div className= "container">
          <div className={classes.navbar_wrapper}>
            <a href="./"> <img src="/assets/images/logo.png" alt="Site Logo" className={classes.navbar_wrapper_logo}/></a>
            <div
              className={`${classes.navbar_wrapper_right} ${
                menuOpen ? classes.showMenu : ''
              }`}
            >
              <ul className={classes.navbar_wrapper_right_navLinks}>
               
                <li className={classes.active}><Link to="/">Home</Link> 
                {menu === "Home" ? <hr /> :<></>}</li>
                <li><Link to="/about">About</Link></li>
                {isLoggedInPage && (
                  <>
                  <li><Link to="/">My Estimate</Link></li>
                   <li className={classes.navbar_wrapper_right_navLinks__dropdown}>
                 <a className="dropdown-toggle" role="button" data-bs-toggle="dropdown"> 
                 <span> <img src="/assets/images/icon.png" alt=""/></span></a>
                <ul className="dropdown-menu">
                   <li><a className="dropdown-item" href="#" onClick={()=>navigate('/dashboard')}><img src="/assets/images/profile.svg" alt=""/>My Account</a></li>
                   <li><a className="dropdown-item" href="#"><img src="/assets/images/logout.svg" alt=""/>Logout</a></li>
                </ul>
                </li> 
                  </>
                )}
                          
              </ul>
              {
                !isLoggedInPage && (
                  <>
                <div className={classes.navbar_wrapper_right_btnGroup}>
                <Button name="Login" variant="primary" onClick={()=>navigate('/login')}  />
                <Button name="Get Started" variant="secondary" onClick={()=>navigate('/signup')} />
              </div>
                  </>
                )
              }
            
            </div>
           <div className={classes.hamburger} onClick={toggleMenu}>
             <RxHamburgerMenu  size={40}  />
            </div>      
          </div>           
        </div>
      </nav>
    </header>
  );
};

export default Header;
