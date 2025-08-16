 import { Typography } from "@mui/material";
import Intro from "../components/Intro";
import { useEffect } from "react";
import Injury from "../../public/thy/img/Sports-Injury-Prevention-Rehabilitation-and-Treatment_.png";
import WhatsApp from "../components/home/WhatsApp";
import { Helmet } from "react-helmet";

 
const Category4 = () => {

  useEffect(() => {
    document.title = " فیزیوتراپی و پیشگیری از آسیب "
    window.scrollTo(0, 0);  
  }, [])

    return (
        <>
          <Helmet>
                <link rel="canonical" href="https://drsalehnaseri.ir/category4" />
              </Helmet>
          <div    style={{direction:"rtl" , color:"#273239"}} >  
          <div className="container-fluid feature py-5">
            <div className="container py-5">
                
                <div className="section-title mb-5 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="sub-style">
                        <p className="sub-title px-3 mt-1 mb-0 display-7">  دسته بندی   </p>
                    </div>
                    <p className=" mt-4 mb-4">  
                    فیزیوتراپی و پیشگیری از آسیب                        </p>
                    <p className="mb-0">
                    فیزیوتراپی تنها برای درمان بیماران کاربرد ندارد بلکه فیزیوتراپیست ها با علم حرکت خود می توانند با ارزیابی سلامت اسکلتی عضلانی و شناسایی اختلالات ساختاری و سندرم های حرکتی احتمالی در پیشگیری از درد و آسیب نیز نقش به سزایی داشته باشند. بنابراین افراد سالم نیز می توانند برای مطمئن شدن از وضعیت اسکلتی عضلانی خود به فیزیوتراپیست ها مراجعه کنند.

این پیشگیری از آسیب می تواند در زمینه های گوناگونی باشد که شامل موارد زیر می شود که می توانید با کلیک روی هر کدام از موارد توضیحات بیشتری را مشاهده کنید.                           </p>
                </div>

                <div className="row g-4 justify-content-center">
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.1s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-spa fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4 " style={{fontSize:"20px"}}> پیشگیری از آسیب های ورزشی  </p>
                                    {/* <p className="mb-0">
                                        Dolor, sit amet consectetur
                                         adipisicing elit. Soluta inventore cum accus
                                         amus
                                         ,</p> */}
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.3s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-briefcase-medical fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   ارزیابی اسکلتی عضلانی کودکان</p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.5s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-hospital-user fa-4x text-primary"></i>
                                        {/* <i class="fa-solid fa-volleyball"></i> */}
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   ارزیابی اسکلتی عضلانی بزرگسالان</p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.7s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-users fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   پیشگیری از آسیب های شغلی</p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    

                

                     
                    
                  
                </div>
            </div>
        </div>
                      

 

            
          </div>  
      <WhatsApp/>    
             
        </>
    );
};

export default Category4;