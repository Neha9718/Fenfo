import React, { useState } from "react";
import classes from "./fence.module.scss";
import Input from "../../component/Input";
import Select from "../../component/Select/Index";
import Button from "../../component/Buttons/Button";
import Modal from "../../component/Modal/Index";
import Pagination from "../../component/Pagination/Index";
import EditDeleteActions from "../../component/EditDeleteActions/Index";
import DashboardLayout from '../../component/DashboardLayout/Index';

const FenceDetail = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
   const handleClose = () => setIsModalOpen(false); 
  const [selectedColor, setSelectedColor] = useState("");
  const [fenceData, setFenceData] = useState([
    {
      id: 1,
      image: "/assets/images/fenceImg.png",
      name: "Chain Link",
      brand: "Aluminum",
      size: "350mm x 100mm",
    },
    {
      id: 2,
      image: "/assets/images/fenceImg.png",
      name: "Featherboard Fencing",
      brand: "Cedar",
      size: "350mm x 100mm",
    },

    {
      id: 3,
      image: "/assets/images/fenceImg.png",
      name: "Picket Fence",
      brand: "Simtek",
      size: "350mm x 100mm",
    },

    {
      id: 4,
      image: "/assets/images/fenceImg.png",
      name: "Chain Link",
      brand: "Aluminum",
      size: "350mm x 100mm",
    },
    {
      id: 5,
      image: "/assets/images/fenceImg.png",
      name: "Chain Link",
      brand: "Aluminum",
      size: "350mm x 100mm",
    },
    {
      id: 6,
      image: "/assets/images/fenceImg.png",
      name: "Chain Link",
      brand: "Aluminum",
      size: "350mm x 100mm",
    },
    {
      id: 7 ,
      image: "/assets/images/fenceImg.png",
      name: "Chain Link",
      brand: "Aluminum",
      size: "350mm x 100mm",
    },
  ]);
const colorOptions = [
  {
     value: "red" 
  },
  { 
    value: "blue" 
  },
  {
     value: "green" 
  },
  {
     value: "black" 
  },
  {
    value: "white" 
  }
];
 const handleDelete = (id) => {
    alert("Delete");
 const newData = fenceData.filter((item) => item.id !== id);
    setFenceData(newData);
};
const handleEdit = (id) => {
    alert("Edit Clicked");
  console.log("Edit clicked for id:", id);
};

  return (
    <>
      <div>
     <DashboardLayout>
          <div className={classes.fenceDetail}>
            <div  className={`${classes.fenceDetail_head} d-flex justify-content-between`} >
              <div className={classes.fenceDetail_head_searchInput  } >
                <label htmlFor="">Manage Fence</label>
                <Input type="search" icon="./assets/images/search.png" placeholder="search" />
              </div>
              <div className={classes.fenceDetail_head_addModal } >
                <Button name="New Fence" variant="primary" onClick={() => setIsModalOpen(true)} icon={<img src="./assets/images/add-icon.png" />}  />
              </div>
            </div>
            <div className="modalOverlay">

            <Modal isOpen={isModalOpen} onClose={handleClose} title="New Fence">
            <form className={classes.form}>
              <div className="row">
                <div className="col-md-6">
                 <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenName.svg" alt="" /> <span>Fence Name*</span></label>
                    <Input type="text" placeholder="Enter name" name="FenceName" />
                  </div>
                </div>
                <div className="col-md-6">
                 <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenSize.svg" alt="" /> <span>Fence Size*</span></label>
                    <div className={classes.form__formgroup__fenceSizeWrapper}>
                    <Input type="text" placeholder="Width" name="Width" />
                    <span className={classes.form__formgroup__fenceSizeWrapper__multiplyIcon}>X</span>
                    <Input type="text" placeholder="Height" name="Height" />
                    </div>
                   
                  </div>
                </div>
                <div className="col-md-6">
                   <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenceBrand.svg" alt="" /><span>Fence Brand Name</span></label>
                    <Input type="text" placeholder="Enter brand name" name="brandName" />
                  </div>
                </div>
                <div className="col-md-6">
                   <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenceColor.svg" alt="" /><span>Fence Color*</span></label>
                   <Select name="color" value={selectedColor} options={colorOptions} placeholder="Select Color" icon="/assets/images/selectIon.png"   />
                  </div>
                </div>
                <div className="col-md-6">  
                   <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/fenceImg.svg" alt="" /><span>Fence Image*</span></label>
                    <div className={classes.form__formgroup_textArea}>
                       <Input type="file" accept="image/*"  />  
                       <div className={classes.form__formgroup_textArea_uploadIcon}><img src="./assets/images/uploadIcon.png" alt="" /></div>                     
                    </div>
                 </div>
                </div>
                <div className="col-md-6">  
                   <div className={classes.form__formgroup}>
                    <div className={classes.form__formgroup__grpWrap}>
                      <Input type="text" placeholder="$ 0.00" name="Piece" />
                       <label>Per Piece*</label>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-12">
                    <div className={classes.form__formgroup}>
                    <label>Number of Caps*</label>
                    <Input type="text" placeholder="Enter number" name="NumberofCaps" />
                  </div>
                    </div>
                    <div className="col-12">
                    <div className={classes.form__formgroup}>
                    <label>Number of Cement*</label>
                    <Input type="text" placeholder="Enter number" name="NumberOfCement" />
                  </div>
                    </div>
                  </div>
                </div>
                  <div className="col-12 d-flex justify-content-center aligin-items-center mt-2 "> 
                     <div className={classes.form__formgroup__btnGroup}>
                    <Button name="Cancel" variant="primary" />
                    <Button name="Submit" variant="secondary" />
                  </div></div>
           
              </div>
              </form>
           </Modal>
            </div>
            <div className={classes.fenceDetail_tableWrapper}   >
              <table className={  classes.fenceDetail_tableWrapper_table  }  >
                <thead>
                  <tr>
                    <th>Fence Name</th>
                    <th>Brand</th>
                    <th>Size</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {fenceData.map((item, index) => (
                    <tr key={item.id || index}>
                      <td><div className={classes.nameWrapper}>
                          <span>
                            {item.image && ( <img src={item.image} alt="icon" />   )}
                          </span>
                          <p>{item.name}</p>
                        </div>
                      </td>
                      <td>{item.brand}</td>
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

export default FenceDetail;
