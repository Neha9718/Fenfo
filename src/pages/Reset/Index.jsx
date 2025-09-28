
import React from "react";
import Header from "../../component/Header";
import Input from "../../component/Input";
import Button from "../../component/Buttons/Button";
import classes from "./reset.module.scss";

const Reset = () => {
  return (
    <div>
       <Header />
      <div className={classes.resetpage}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-md-6 col-lg-7">
              <div className={classes.resetpage_left}>
                <img src="./assets/images/loginImg.png" alt="Img" />
              </div>
            </div>
            <div className="col-md-6 col-lg-5">
              <div className={classes.resetpage_right}>
                <h2 className={classes.resetpage_right_ttl}>Reset Password</h2>
                <p className={classes.resetpage_right_desc}> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.  </p>
                <form className={classes.resetpage_right_form}>
                  <div className="row">
                    <div className="col-12">
                      <Input name="password" type="password" placeholder="Enter New Password" icon="./assets/images/password.png" />
                    </div>
                    <div className="col-12">
                      <Input name="password"  type="password"  placeholder="Confirm Password"  icon="./assets/images/password.png" />
                    </div>
                    <div className={classes.resetpage_right_form_btn}>
                      <Button name="Submit" variant="secondary" />
                    </div>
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

export default Reset
