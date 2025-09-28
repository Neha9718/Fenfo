import React from 'react'
import classes from "./icon.module.scss";

const EditDeleteActions = ({ id, onDelete, onEdit}) => {
    const handleEdit = () => {
    onEdit?.(id);
  }; 
  const handleDelete = () => {
    onDelete(id);
  };
  return (
    <div>
       <div className={ classes.editIcon } >
         <span onClick={handleEdit}> <img src="/assets/images/edit.svg" alt="edit" /></span>
         <span onClick={handleDelete} ><img src="/assets/images/bin.svg" alt="Delete" /></span>
      </div>
    </div>
  )
}

export default EditDeleteActions
