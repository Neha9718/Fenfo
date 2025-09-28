import React from 'react'
import classes from './pagination.module.scss'; 

const Pagination = () => {
  const options = [5, 4, 3]
  return (
    <div>
            <div className={`${classes.pagination}  text-black` }>
              <div className={classes.pagination_left}>
                <p className="mb-0"> page of 3</p>
                <div className={classes.pagination_left_customSelect}>
                  <select name="" id="" className="form-select">
                   {options.map((item , index) => (
                      <option key={index} value={item}> show {item}</option>
                    ))}
                </select>
                </div>
                          
              </div>
              <div className={classes.pagination_right}>
               <button className={classes.pagination_right_btn}><img src="/assets/images/left-angle-icon.svg" alt="" /></button>
               <button className={classes.pagination_right_btn}><img src="/assets/images/right-angle-icon.svg" alt="" /></button>
              </div>            
            </div> 
    </div>
  )
}

export default Pagination
