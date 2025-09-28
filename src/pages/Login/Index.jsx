import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../component/Header";
import Input from "../../component/Input";
import Button from "../../component/Buttons/Button";
import classes from "./login.module.scss";
const loginPage = () => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange=() =>{
    setFormData({ ...formData, [e.target.name]: e.target.value })
      setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };
   const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (Object.keys(newErrors).length > 0) {
      console.log("Validation Errors:", newErrors); 
      setErrors(newErrors);
      return;
    }

    console.log("Form submitted:", formData);
  };
  return (
    <>
      <Header />
      <div className={classes.loginPage}>
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-lg-7">
              <div className={classes.loginPage_left}>
                <img src="./assets/images/loginImg.png" alt="" />
              </div>
            </div>
            <div className="col-md-6 col-lg-5">
              <div className={classes.loginPage_right}>
                <h2 className={classes.loginPage_right_ttl}>Welcome Back</h2>
                <p  className={classes.loginPage_right_desc}> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et. </p>
                <form className={classes.loginPage_right_form} onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-12">
                      <Input name="email" type="email" value={formData.email} error={errors.email} placeholder="Enter email address" icon="./assets/images/mail.png" onChange={handleChange}  />
                    </div>
                    <div className="col-12">
                      <Input name="password" type="password" value={formData.password} error={errors.password} placeholder="Enter Password" icon="./assets/images/password.png" onChange={handleChange}  />
                    </div>
                    <div className={classes.loginPage_right_form_wrap}>
                      <div  className={classes.loginPage_right_form_wrap_checkbox}  >
                        <Input type="checkbox" />
                        <label htmlFor="">Remember Me</label>
                      </div>
                      <Link to="/forget" className={classes.loginPage_right_form_wrap_link} > Forgot Password? </Link>
                    </div>
                    <div className={classes.loginPage_right_form_btn}><Button name="Login" variant="secondary" />   </div>
                    <p className={classes.loginPage_right_form_divider}> Or login with</p>
                    <div className={classes.loginPage_right_form_btnGroup}>
                      <Button type="submit" name="Sign up with Google" variant="primary" icon={ <img src="./assets/images/google.png" alt="IOS" style={{ width: "20px", marginRight: "8px" }}   />  }/>
                      <Button  type="submit" name="Sign up with Facebook"  variant="primary"  icon={ <img src="./assets/images/facebook.png" alt="IOS" style={{ width: "20px", marginRight: "8px" }}  />  }  />
                    </div>
                    <div className={classes.loginPage_right_form_switchToLogin}>  Don’t have an account?
                      <Link to="/signup"> <b>Create an account</b>  </Link>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default loginPage;
