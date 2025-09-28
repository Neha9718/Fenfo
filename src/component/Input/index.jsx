import React from "react";
import classes from "./input.module.scss";

const Input = ({ type, name, value,  placeholder, onChange, icon, error }) => {
  return (
    <div className={classes.wrap}>
      { icon && <img src={icon} alt="" className={classes.wrap__inputIcon}/> }
      <input  className={classes.wrap__input}  value={value}  type={type} name={name} placeholder={placeholder}  onChange={onChange} />
      {error && <span className={classes.wrap__inputError} >{error}</span>}
    </div>
  );
};

export default Input;
