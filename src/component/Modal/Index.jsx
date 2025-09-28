// CustomerModal.jsx
import React from 'react';
import classes from './modal.module.scss'; 


const Modal = ({ isOpen, onClose, title = "Modal Title", children }) => {
  if (!isOpen) return null;

  return (
    <div className={classes.modalWrapper}>
      <div className={classes.modalWrapper__modalContent}>
        <div className={classes.modalWrapper__modalContent_modalHead}>
          <h2>{title}</h2>
          <button onClick={onClose} className={classes.modalContent_modalHead_closebtn}>
            <img src="./assets/images/close-btn.svg" alt="close" />
          </button>
        </div>

        <div className={classes.modalWrapper__modalContent__modalBody}>
          {children}
        </div>
      </div>
    </div>
  );
};
export default Modal;
