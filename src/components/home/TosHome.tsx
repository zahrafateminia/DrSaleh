import React from 'react';
import { Link } from 'react-router-dom';

const TosHome = () => {
 return (
   <div>
         <div className=" appointment "
                    style={{marginTop:"25px", }}>
                     <div className="py-5">
                       <div className="row g-5 
                       align-items-center">

                         <div className="col-lg-6 wow  " 
                          data-wow-delay="0.2">
                           <div className="section-title text-end" style={{color:"#383333", fontSize:"22px"}}>
                             <p className="  mb-4">
                               {" "}
                               جامع‌ترین اطلاعات علمی پیرامون سندرم خروجی قفسه سینه 
                             </p>
                         
                             <div className="row g-4"style={{direction:"rtl"}}>
                               <div className="col-sm-6">
                                 <div className="d-flex flex-column ">
                                   <div className="text-start mb-4">
                                     <Link 
                                       className="btn btn-primary rounded-pill 
                                       text-white  px-5"
                                        to="/tos"                           >
                                       اطلاعات بیشتر
                                     </Link>
                                   </div>
                                 </div>                            
                               </div>
                             </div>
                           </div>                         
                         </div>                          

                         <div className="col-lg-6 wow text-center  " data-wow-delay="0.4s">
                           <div className="col-sm-6">
                             <div className="video h-100">
                                                                               
                             </div>
                             
                           </div>
                           {/* <Video/> */}

                         </div>

                       </div>
                            </div>
                   </div> 
     
   </div>
 );
};

export default TosHome;