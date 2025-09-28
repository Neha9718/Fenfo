import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../component/Header";
import Input from "../../component/Input";
import Button from "../../component/Buttons/Button";
import classes from "./signup.module.scss";
const Signup = () => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.firstname.trim())
      newErrors.firstname = "First name is required";
    if (!formData.lastname.trim()) newErrors.lastname = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (Object.keys(newErrors).length > 0) {
      console.log("Validation Errors:", newErrors); // helpful for debugging
      setErrors(newErrors);
      return;
    }

    console.log("Form submitted:", formData);
  };
  return (
    <>
      <Header />
      <div className={classes.signupForm}>
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-lg-7">
              <div className={classes.signup_left}>
                <img src="./assets/images/signupImg.png" alt="" />
              </div>
            </div>
            <div className="col-md-6 col-lg-5">
              <div className={classes.signup_right}>
                <h2 className={classes.signup_right_ttl}>Let’s Get Started</h2>
                <form
                  className={classes.signup_right_form}
                  onSubmit={handleSubmit}
                >
                  <div className="row">
                    <div className="col-lg-6">
                      <Input
                        type="text"
                        name="firstname"
                        placeholder="Enter first name"
                        icon="./assets/images/user.png"
                        value={formData.firstname}
                        onChange={handleChange}
                        error={errors.firstname}
                      />
                    </div>
                    <div className="col-lg-6">
                      <Input
                        type="text"
                        name="lastname"
                        placeholder="Enter last name"
                        icon="./assets/images/user.png"
                        value={formData.lastname}
                        onChange={handleChange}
                        error={errors.lastname}
                      />
                    </div>
                    <div className="col-12">
                      <Input
                        type="email"
                        name="email"
                        placeholder="Enter email address"
                        icon="./assets/images/mail.png"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                      />
                    </div>
                    <div className="col-12">
                      <Input
                        type="number"
                        name="phone"
                        placeholder="Enter your number"
                        icon="./assets/images/call.png"
                        value={formData.phone}
                        onChange={handleChange}
                        error={errors.phone}
                      />
                    </div>
                    <div className="col-12">
                      <Input
                        type="text"
                        name="address"
                        placeholder="Enter your address"
                        icon="./assets/images/location.png"
                        value={formData.address}
                        onChange={handleChange}
                        error={errors.address}
                      />
                    </div>
                    <div className="col-12">
                      <Input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        icon="./assets/images/password.png"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                      />
                    </div>
                    <div className={classes.signup_right_form_label}>
                      <Input type="checkbox" />
                      <label htmlFor="">
                        By signing up, you agree to our <b>Terms of Service</b>{" "}
                        and <b>Privacy Policy.</b>{" "}
                      </label>
                    </div>
                    <div className={classes.signup_right_form_btn}>
                      {" "}
                      <Button name="Sign Up" variant="secondary" />
                    </div>
                    <p className={classes.signup_right_form_divider}>
                      {" "}
                      Or sign up with
                    </p>
                    <div className={classes.signup_right_form_btnGroup}>
                      <Button
                        type="submit"
                        name="Sign up with Google"
                        variant="primary"
                        icon={
                          <img
                            src="./assets/images/google.png"
                            alt="IOS"
                            style={{ width: "20px", marginRight: "8px" }}
                          />
                        }
                      />
                      <Button
                        type="submit"
                        name="Sign up with Facebook"
                        variant="primary"
                        icon={
                          <img
                            src="./assets/images/facebook.png"
                            alt="IOS"
                            style={{ width: "20px", marginRight: "8px" }}
                          />
                        }
                      />
                    </div>
                    <div className={classes.signup_right_form_switchToLogin}>
                      Already have an account?{" "}
                      <Link to="/login">
                        {" "}
                        <b>Login</b>
                      </Link>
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

export default Signup;
