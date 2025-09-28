import React, { useState } from "react";
import classes from "./gates.module.scss";
import Input from "../../component/Input";
import Button from "../../component/Buttons/Button";
import Modal from "../../component/Modal/Index";
import Pagination from "../../component/Pagination/Index";
import EditDeleteActions from "../../component/EditDeleteActions/Index";
import DashboardLayout from '../../component/DashboardLayout/Index';
const GatesDetail = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
   const handleClose = () => setIsModalOpen(false);
  const [gatesData, setGatesData] = useState([
    {
      id: 1,
      image: "/assets/images/gatesIcon1.png",
      name: "Aluminum Gate",
      size: "350 inches",
    },
    {
      id: 2,
      image: "/assets/images/gatesIcon2.png",
      name: "Privacy Gate",
      size: "350 inches",
    },

    {
      id: 3,
      image: "/assets/images/gatesIcon1.png",
      name: "Garden Gate",
      size: "350 inches",
    },

    {
      id: 4,
      image: "/assets/images/gatesIcon2.png",
      name: "Aluminum Gate",
      size: "350 inches",
    },
  ]);

     const handleDelete = (id) => {
        alert("Delete");
        const newData = gatesData.filter((item) => item.id !== id);
        setGatesData(newData);
      };
    const handleEdit = (id) => {
         alert("Edit Clicked");
         console.log("Edit clicked for id:", id);
      };

  return (
    <>
      <div>
        <DashboardLayout>
       
          <div className={classes.gatesDetail}>
            <div  className={`${classes.gatesDetail_head} d-flex justify-content-between`} >
              <div className={classes.gatesDetail_head_searchInput  } >
                  <label htmlFor="">Manage Fence</label>
                  <Input type="search" icon="./assets/images/search.png" placeholder="search" />
              </div>
              <div className={classes.gatesDetail_head_addModal } >
                <Button name="New Gate" variant="primary" onClick={() => setIsModalOpen(true)} icon={<img src="./assets/images/add-icon.png" />}  />
              </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={handleClose} title="Add New Gate">
               <form className={classes.form}>
                 <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenName.svg" alt=""/> <span>Gate Name*</span></label>
                    <Input type="text" placeholder="Enter name" name="GateName" />
                  </div>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenceImg.svg" alt="" /><span>Gate Image*</span></label>
                    <div className={classes.form__formgroup_textArea}>
                       <Input type="file" accept="image/*"  />  
                       <div className={classes.form__formgroup_textArea_uploadIcon}><img src="./assets/images/uploadIcon.png" alt="" /></div>                     
                    </div>
                 </div>
                 <div className={classes.form__formgroup}>
                  <label><img src="./assets/images/fenSize.svg" alt="" /> <span>Gate Size*</span></label>
                  <div className={classes.form__formgroup__grpWrap}>
                       <Input type="text" placeholder="$ 0.00" name="Inch" />
                       <label>Inch</label>
                    </div>     
                  </div>
                  <div className={classes.form__formgroup}>
                       <label><img src="./assets/images/fenName.svg" alt=""/> <span>Gate Assembly*</span></label>
                       <Input type="text" placeholder="Enter name" name="GateName" />
                  </div>
                  <div className="col-12 d-flex justify-content-center aligin-items-center mt-2 "> 
                     <div className={classes.form__formgroup__btnGroup}>
                        <Button name="Cancel" variant="primary" />
                        <Button name="Submit" variant="secondary" />
                     </div>
                  </div>
              </form>
           </Modal>
            <div className={classes.gatesDetail_tableWrapper} >
              <table className={  classes.gatesDetail_tableWrapper_table  }  >
                <thead>
                  <tr>
                    <th>Gates Name</th>
                    <th>Size</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {gatesData.map((item, index) => (
                    <tr key={item.id || index}>
                      <td><div className={classes.nameWrapper}>
                          <span>
                            {item.image && ( <img src={item.image} alt="icon" />   )}
                          </span>
                          <p>{item.name}</p>
                        </div>
                      </td>
                      <td>{item.size}</td>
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

export default GatesDetail;
