import React, { useState } from "react";
import classes from "./estimate.module.scss";
import Sidebar from "../../component/Sidebar/Index";
import Input from "../../component/Input";
import Button from "../../component/Buttons/Button";
import Modal from "../../component/Modal/Index";
import Slider from "react-slick";
import EstimateCard from "../../component/EstimateCard/Index";
import DashboardLayout from '../../component/DashboardLayout/Index';

const Estimate = () => {


    const estimateData = [
        {
         estimateNumber: 1,
         name: "Tom Hendric",
         address: "305, Ave. Street, South Hall",
         date: "04 March",
         image: "/assets/images/estimate-img1.png"
        },
        {
         estimateNumber: 2,
         name: "Tom Hendric",
         address: "305, Ave. Street, South Hall",
         date: "04 March",
         image: "/assets/images/estimate-img1.png"
        },
        {
         estimateNumber: 3,
         name: "Tom Hendric",
         address: "305, Ave. Street, South Hall",
         date: "04 March",
         image: "/assets/images/estimate-img1.png"
        }
    ];
    
    var slideOne = {
    dots: false,
    infinite: true,
    autoplay:true,
    autoplaySpeed: 2000, 
    // slidesToShow: 3,
    // slidesToScroll: 1,
     responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 1008,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
        slidesToShow: 1,
        slidesToScroll: 1,
    },
  ],
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleClose = () => setIsModalOpen(false);
  return (
    <>
      <div>
       
        <DashboardLayout>
          <div className={classes.estimateData}>
            <div className={`${classes.estimateData_head} d-flex justify-content-between`}  >
              <div className={classes.estimateData_head_searchInput } >
                <label htmlFor="">Manage Vendors</label>
                <Input type="search" icon="./assets/images/search.png" placeholder="search" />
              </div>
              <div className={classes.estimateData_head_addModal}>
                <Button name="New Vendor" variant="primary" onClick={() => setIsModalOpen(true)} icon={<img src="./assets/images/add-icon.png" />}  />
              </div>
       </div>
      <Modal isOpen={isModalOpen} onClose={handleClose} title="Add New Customer">
            <form className={classes.form}>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/user.png" alt="" /> <span>Customer Name*</span></label>
                    <Input type="text" placeholder="Enter name" name="name" />
                  </div>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/mail.png" alt="" /><span>Customer Email Address*</span></label>
                    <Input type="email" placeholder="Enter email address" name="email"/>
                  </div>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/call.png" alt="" /><span>Customer Number*</span></label>
                    <Input type="text" placeholder="Enter number" name="phone" />
                  </div>
                  <div className={classes.form__formgroup}>
                    <label><img src="./assets/images/location.png" alt="" /><span>Customer Address*</span></label>
                    <Input type="text" placeholder="Enter address" name="location" />
                  </div>
                  <div className={classes.form__formgroup__btnGroup}>
                    <Button name="Cancel" variant="primary" />
                    <Button name="Submit" variant="secondary" />
                  </div>
                  </form>
        </Modal>
            <div className="estimateWrapper">
          <div className="row">
             <Slider {...slideOne}>
                <div className={classes.imgWrapper}>
                    <EstimateCard  
                    estimateNumber={1}
                    name="Tom Hendric"
                    address="305, Ave. Street, South Hall"
                    date="04 March"
                    image="/assets/images/estimate-img1.png" />
                </div>
                <div className={classes.imgWrapper}>
                    <EstimateCard  
                    estimateNumber={1}
                    name="Tom Hendric"
                    address="305, Ave. Street, South Hall"
                    date="04 March"
                    image="/assets/images/estimate-img1.png" />
                </div>
                <div className={classes.imgWrapper}>
                    <EstimateCard  
                    estimateNumber={1}
                    name="Tom Hendric"
                    address="305, Ave. Street, South Hall"
                    date="04 March"
                    image="/assets/images/estimate-img1.png" />
                </div>
                <div className={classes.imgWrapper}>
                    <EstimateCard  
                    estimateNumber={1}
                    name="Tom Hendric"
                    address="305, Ave. Street, South Hall"
                    date="04 March"
                    image="/assets/images/estimate-img1.png" />
                </div>
              
      
             </Slider>
        </div>
       <div className={classes.estimateData__cardWrapper}>
            {estimateData.map((item, index) => (
              <EstimateCard
                key={index}
                estimateNumber={item.estimateNumber}
                name={item.name}
                address={item.address}
                date={item.date}
                image={item.image}
               />
         ))}
         </div>

      </div>
  
          </div>
       </DashboardLayout>
      </div>
   
    </>
  );
};

export default Estimate;
