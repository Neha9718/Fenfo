import React from "react";
import Header from "../../component/Header";
import Input from "../../component/Input";
import Button from "../../component/Buttons/Button";
import classes from "./forget.module.scss";

const Forget = () => {
  return (
    <div>
     <Header />
      <div className={classes.forgetPage}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-md-6 col-lg-7">
              <div className={classes.forgetPage_left}> <img src="./assets/images/forgetImg.png" alt="Img" />   </div>
            </div>
            <div className="col-md-6 col-lg-5">
              <div className={classes.forgetPage_right}>
                <h2 className={classes.forgetPage_right_ttl}>Forgot Password</h2>
                <p className={classes.forgetPage_right_desc}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et. </p>
                <form className={classes.forgetPage_right_form}>
                  <div className="row">
                    <div className="col-12"><Input type="email" name="email" placeholder="Enter email address" icon="./assets/images/mail.png" /> </div>
                    <div className={classes.forgetPage_right_form_btn}><Button name="Send" variant="secondary" /> </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Forget
