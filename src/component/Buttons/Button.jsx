import React from 'react'
import classes from './button.module.scss';

const Button = ({name, variant, icon, type = "submit", onClick,}) => {
  return (
    <>
        <button className={`${classes.wrapper} ${classes[variant]}`} type={type} onClick={onClick}>  {icon && <span>{icon}</span>}{name}</button>
    </>
  )
}

export default Button
