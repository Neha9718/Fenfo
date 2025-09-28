import React, { useState } from "react";
import Header from "../../component/Header";
import Button from "../../component/Buttons/Button";
import classes from "./home.module.scss";
import { useNavigate, Link } from 'react-router-dom';

const Home = () => {
   const navigate = useNavigate();
  

  return (
    <>
    <Header/>
      <div className={classes.banner}>
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className={classes.banner_ttl}>  Welcome to <br /> <span className={classes.highlighted}> FENFO</span>    </h1>
              <p className={classes.banner_desc}> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
               <div className={classes.btnGroup}>
              <Button name="Download App" variant="primary" />
              <Button name="Get Started" variant="secondary" onClick={()=>navigate('/signup')} />
            </div>
            </div>
            <div className="col-md-5">
               <img src="./assets/images/hero-banner.png" alt="" className={classes.banner_leftImg}/>        
            </div>
          </div>
        </div>
      </div>
      <div className={classes.about}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-md-5">            
                <img src="./assets/images/about.png" alt=""  className={classes.about__Img}/>
            </div>
            <div className="col-md-7">
              <div className={classes.about__textWrap}>
                <h2 className={classes.about__textWrap_ttl}><span className={classes.underline}>About</span> <span className={classes.highlighted}> FENFO</span> </h2>
                <p className={classes.about__textWrap_desc}>  Ut enim ad minim veniam, quis nostrud exercitation ullamco  laboris nisi ut aliquip ex ea commodo consequat. Duis aute  irure dolor in reprehenderit in voluptate velit esse cillum  dolore eu fugiat nulla pariatur.   </p>
                <div className={classes.btnGroup}>
                <Button name="Download App" variant="primary" />
                <Button name="Get Started" variant="secondary" onClick={()=>navigate('/signup')} />
                </div>              
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={classes.feature}>
        <h2 className={classes.feature__ttl}>
          {" "}
          <span className={classes.highlighted}> FENFO</span> Offers A Wide Range <span className={classes.underline}>Of Fea</span> 
         tures That Built For Contractors
        </h2>
        <p className={classes.feature__desc}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod
          tempor incididunt ut <br /> labore et dolore magna aliqua.
        </p>
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className={classes.feature__left}>
                <div className={classes.feature__left_textWrapper}>
                  <h4>Estimates</h4>
                  <p> Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                    <div className={classes.feature__left_featureImg}>
                  <img src="./assets/images/feature-img1.png" alt="" />
                </div>
              </div>
              <div className={classes.feature__left}>
                <div className={classes.feature__left_textWrapper}>
                  <h4>Estimates</h4>
                  <p> Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                    <div className={classes.feature__left_featureImg}>
                  <img src="./assets/images/feature-img2.png" alt="" />
                </div>
              </div>
              <div className={classes.feature__left}>
                <div className={classes.feature__left_textWrapper}>
                  <h4>Estimates</h4>
                  <p> Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                    <div className={classes.feature__left_featureImg}>
                  <img src="./assets/images/feature-img3.png" alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-4 d-none d-lg-block">
              <div className={classes.feature__mobileImg}>
              <img  src="./assets/images/feature-phone.png"  alt=""  />
              </div>
             
            </div>
            <div className="col-md-6 col-lg-4">
             <div className={classes.feature__right}>
               <div className={classes.feature__right_featureImg}>
                  <img src="./assets/images/feature-img4.png" alt="" />
                </div>
                <div className={classes.feature__right_textWrapper}>
                  <h4>Estimates</h4>
                  <p> Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                 
              </div>  
             <div className={classes.feature__right}>
               <div className={classes.feature__right_featureImg}>
                  <img src="./assets/images/feature-img5.png" alt="" />
                </div>
                <div className={classes.feature__right_textWrapper}>
                  <h4>Estimates</h4>
                  <p> Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                 
              </div>  
             <div className={classes.feature__right}>
               <div className={classes.feature__right_featureImg}>
                  <img src="./assets/images/feature-img6.png" alt="" />
                </div>
                <div className={classes.feature__right_textWrapper}>
                  <h4>Estimates</h4>
                  <p> Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
                 
              </div>  
            </div>
          </div>
        </div>
      </div>
      <div className={classes.vendor}>
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-sm-6">
               <h2 className={classes.vendor_ttl}> <span className={classes.underline}>Manage</span>  or Add/Edit Your Vendors </h2>
               <p className={classes.vendor_desc}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi  ut aliquip ex ea commodo consequat. Duis aute irure dolor in  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla  pariatur.</p>
            </div>
            <div className="col-sm-5">
              <img src="./assets/images/vender_img.png" alt=""  className={classes.vendor_rightImg} />
            </div>
          </div>
        </div>
      </div>
    <div className={classes.vendorTwo}>  
      <div className={classes.vendorTwo__vendorsWrapper}>
        <div className="container">
          <div className="row justify-content-end align-items-center">
            <div className="col-md-5">
                 <img src="./assets/images/vender_img.png" alt=""  className={classes.vendorTwo_leftImg} />
            </div>
            <div className="col-md-7">
               <h2 className={classes.vendorTwo_ttl}> <span className={classes.underline}>Manage</span> or Add/Edit Your Vendors </h2>
               <p className={classes.vendorTwo_desc}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi  ut aliquip ex ea commodo consequat. Duis aute irure dolor in  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla  pariatur.</p>
            </div>
            
          </div>
        </div>
        </div>  
        
      </div>
      <div className={classes.bottomBanner}>
        <div className={classes.bottomBanner__overlay}></div>
        <div className={classes.bottomBanner__container}>
          <div className={classes.bottomBanner__wrapper}></div>
          <h2 className={classes.bottomBanner__wrapper_heading}>Download Your  <span className={classes.highlighted}> FENFO</span> App Today!</h2>
          <div className={classes.bottomBanner__btnGroup}>
                <Button name="Download on the App Store" variant="transparent"   icon={<img src="./assets/images/apple.svg" alt="IOS" style={{ width: '50px', marginRight: '8px' }} />}/>
                <Button name="Get IT ON Google Play" variant="transparent" icon={<img src="./assets/images/googleplay.svg" alt="Google Play Button" style={{ width: '50px', marginRight: '8px' }} />} />
          </div>


        </div>
      </div> 
    </>
  );
};

export default Home;
