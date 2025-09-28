import React, { useState } from "react";
import classes from "./brand.module.scss";
import Input from "../../component/Input";
import Select from "../../component/Select/Index";
import Button from "../../component/Buttons/Button";
import Modal from "../../component/Modal/Index";
import Pagination from "../../component/Pagination/Index";
import EditDeleteActions from "../../component/EditDeleteActions/Index";
import DashboardLayout from '../../component/DashboardLayout/Index';
const BrandDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
   const handleClose = () => setIsModalOpen(false);
  const [brandData, setBrandData] = useState([
    {
      id: 1,
      name: "Cedar",
    },
    {
      id: 2,
      name: "Aluminum",
    },

    {
      id: 3,
      name: "Simtek",
    },

    {
      id: 4,
      name: "Cedar",
    },
    {
      id: 5,
      name: "Aluminum",
    },
  ]);

     const handleDelete = (id) => {
        alert("Delete");
        const newData = brandData.filter((item) => item.id !== id);
        setBrandData(newData);
      };
    const handleEdit = (id) => {
         alert("Edit Clicked");
         console.log("Edit clicked for id:", id);
      };

  return (
    <>
      <div>
          <DashboardLayout>
       
          <div className={classes.brandDetails}>
            <div  className={`${classes.brandDetails_head} d-flex justify-content-between`} >
              <div className={classes.brandDetails_head_searchInput  } >
                  <label htmlFor="">Manage Brand</label>
                  <Input type="search" icon="./assets/images/search.png" placeholder="search" />
              </div>
              <div className={classes.brandDetails_head_addModal } >
                <Button name="Brand" variant="primary" onClick={() => setIsModalOpen(true)} icon={<img src="./assets/images/add-icon.png" />}  />
              </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={handleClose} title="Add New Brand">
               <form className={classes.form}>
                 <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenName.svg" alt=""/> <span>Brand Name</span></label>
                    <Input type="text" placeholder="Enter name" name="BrandName" />
                  </div>
                  <div className="col-12 d-flex justify-content-center aligin-items-center mt-2 "> 
                     <div className={classes.form__formgroup__btnGroup}>
                        <Button name="Cancel" variant="primary" />
                        <Button name="Submit" variant="secondary" />
                     </div>
                  </div>
              </form>
           </Modal>
            <div className={classes.brandDetails_tableWrapper} >
              <table className={classes.brandDetails_tableWrapper_table  }  >
                <thead>
                  <tr>
                    <th>Brand Name</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {brandData.map((item, index) => (
                    <tr key={item.id || index}>
                      <td><div className={classes.nameWrapper}>
                          <span>
                            {item.image && ( <img src={item.image} alt="icon" />   )}
                          </span>
                          <p>{item.name}</p>
                        </div>
                      </td>
                      <td> <EditDeleteActions key={item.id} id={item.id} onEdit={handleEdit} onDelete={handleDelete}  className={classes.editIcon}  />  </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
              <Pagination />
          </div>
        
          </DashboardLayout>
      </div>
    </>
  );
};

export default BrandDetails;
