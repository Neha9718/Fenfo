import React from "react";
import classes from "./estiCard.module.scss";
const EstimateCard = ({ image, estimateNumber, name, address, date }) => {
  return (
    <div>
 <div className={classes.card}>
          <img src={image} className={classes.card__cardWrap__image} />
           <div className={classes.card__textWrap}>
          <h3 className={classes.card__textWrap_number}>Estimate #{estimateNumber}</h3>
          <p className={classes.card__textWrap_title}> <strong>{name}</strong></p>
          <p className={classes.card__textWrap_address}>{address}</p>
          <p className={classes.card__textWrap_date}>{date}</p>
        </div>
      </div>
        </div>
  );
};

export default EstimateCard;
