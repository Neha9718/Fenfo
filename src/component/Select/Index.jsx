import React from "react";
import classes from "./select.module.scss";

const Select = ({  name, value, onChange, options, icon, placeholder}) => {
  return (
    <div className={classes.selectWrap}>
      { icon && <img src={icon} alt="" /> }
      <select  name={name} value={value} onChange={onChange}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((item, index)=>(
         <option key={index} value={item.value}>
            {item.value}
         </option>
      ))}
       </select>
    </div>
  );
};

export default Select;
