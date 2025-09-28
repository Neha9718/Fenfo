import React, { useState } from "react";
// import { Link } from "react-router-dom";
import classes from "./vendors.module.scss";
import Input from "../../component/Input";
import Button from "../../component/Buttons/Button";
import Modal from "../../component/Modal/Index";
import Pagination from "../../component/Pagination/Index";
import EditDeleteActions from "../../component/EditDeleteActions/Index";
import DashboardLayout from '../../component/DashboardLayout/Index';
const VendorsDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
    const handleClose = () => setIsModalOpen(false);
  const  [customerData, setCustomerData] = useState( [
    {
     id: 1,
     name: 'Tom Hendric' ,
     email: 'tomhendric@mail.com',
     contact: '+1-987-652-1435' ,
     address: '305, Ave. Street, South Hall',
    },
    {
     id: 2,
     name: 'Thomas Benjamin' ,
     email: 'thomasben@mail.com' ,
     contact: '+1-987-652-1435' ,
     address: '305, Ave. Street, South Hall',
    },
    {
     id: 3,
     name: 'Samuel' ,
     email: 'samuel@mail.com' ,
     contact: '+1-987-652-1435' ,
     address: '305, Ave. Street, South Hall',
    },
    {
     id: 4,
     name: 'Sarah Williams' ,
     email: 'sarahwilliams@mail.com' ,
     contact: '+1-987-652-1435' ,
     address: '305, Ave. Street, South Hall',
    },
    {
     id: 4,
     name: 'Sarah Williams' ,
     email: 'sarahwilliams@mail.com' ,
     contact: '+1-987-652-1435' ,
     address: '305, Ave. Street, South Hall',
    },

  ]);

  const handleDelete = (id) => {
      alert("Delete Clicked");
 const newData = customerData.filter((item) => item.id !== id);
    setCustomerData(newData);
};
const handleEdit = (id) => {
    alert("Edit Clicked");
  console.log("Edit clicked for id:", id);
};

  return (
    <>
      <div>  
        <DashboardLayout>
          <div className={classes.vendorDetails}>
            <div className={`${classes.vendorDetails_head} d-flex justify-content-between`}  >
              <div className={classes.vendorDetails_head_searchInput } >
                <label htmlFor="">Manage Vendors</label>
                <Input type="search" icon="./assets/images/search.png" placeholder="search" />
              </div>
              <div className={classes.vendorDetails_head_addModal}>
                <Button name="New Vendor" variant="primary" onClick={() => setIsModalOpen(true)} icon={<img src="./assets/images/add-icon.png" />}  />
              </div>
            </div>
             <Modal isOpen={isModalOpen} onClose={handleClose} title="Add New Vendor">
            <form className={classes.form}>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/user.png" alt="" /> <span>Vendor Name*</span></label>
                    <Input type="text" placeholder="Enter name" name="name" />
                  </div>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/mail.png" alt="" /><span>Vendor Email Address*</span></label>
                    <Input type="email" placeholder="Enter email address" name="email"/>
                  </div>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/call.png" alt="" /><span>Vendor Number*</span></label>
                    <Input type="text" placeholder="Enter number" name="phone" />
                  </div>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/location.png" alt="" /><span>Vendor Address*</span></label>
                    <Input type="text" placeholder="Enter address" name="location" />
                  </div>
                  <div className={classes.form__formgroup__btnGroup}>
                    <Button name="Cancel" variant="primary" />
                    <Button name="Submit" variant="secondary" />
                  </div>
                  </form>
           </Modal>
             <div className={classes.vendorDetails_tableWrapper} >
              <table className={ classes.vendorDetails_tableWrapper_table }>
                <thead>
                  <tr>
                    <th>Customer’s Name  <br/> </th>
                    <th>Contact Number</th>
                    <th>Address</th>
                    <th>Action</th>
                  </tr>        
                </thead>
                <tbody>
                    {customerData.map((customer) => (
                    <tr key={customer.id}>
                    <td> <div className={classes.nameWrapper}>
                      <span>TH</span> <p><b>{customer.name} </b>  <br /> {customer.email}</p></div> </td>
                    <td>{customer.contact}</td>
                    <td>{customer.address}</td>
                    <td>   <EditDeleteActions key={customer.id} id={customer.id} onEdit={handleEdit} onDelete={handleDelete}  className={classes.editIcon} />  </td>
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

export default VendorsDetails;
