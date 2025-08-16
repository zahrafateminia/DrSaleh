import "../../../public/lib/animate/animate.css"
import crpsfire from"../../../public/thy/img/hand-on-fire-crps.png"
import service from"../../../public/thy/img/toss-syndrom.png"

import nerv from"../../../public/thy/img/back-pain-in-physiotherapy.png"
import wphysio from"../../../public/thy/img/what-is-physiotherapy.png"



import { Link } from 'react-router-dom';

const GateHome = () => {
    return (
        <>
            <div className="row 
                text-center
                g-3                             
              justify-content-center"
              
              >

                <div  
                  className="col-md-6  col-lg-4 col-xl-3    wow fadeInUp
                 "
                  data-wow-delay="0.1s"  
                  >

                  <div className="service-item">
                    <div className="service-img" >
                      <img  
                         alt="CRPS"
                        className="img-fluid w-100 "                      
                        src={crpsfire}
                         />
                    </div>

                    <div 
                    className="service-content
                      bg-light p-4 ">
                      <div
                       className="service-content-inner"  >
                        <a className="pe-auto" href="/crps">
                          <p style={{fontSize:"15px"}} className="mb-4 fw-bold">  (CRPS)
سندرم درد منطقه‌ ای پیچیده 
</p>
                        </a>
                        <div style={{fontSize:"16px", color:"#273239" }}>                      
                       <p>
                       حساسیت به لمس و علائمی شبیه حس سوختگی در دست یا پا
                        </p>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>               

                <div id="img-container"
                  className="col-md-6 col-lg-4 col-xl-3 wow  fadeInUp"
                  data-wow-delay="0.3s"
                >
                  <div className="service-item  ">
                    <div className="service-img ">
                      <img
                        alt=" TOS "
                        className="img-fluid w-100"
                        src={service}
                       />
                    </div>
                    <div className="service-content bg-light p-4">
                      <div className="service-content-inner">
                        <Link className="pe-auto" to="/tos">
                          <p className="mb-4 display-6 " style={{fontSize:"17px"}}>   (TOS)     سندرم خروجی قفسه سینه  </p>
                        </Link>
                        <div style={{fontSize:"16px", color:"#273239", }}>
                       
                       <p>
                       شانه درد به دلیل درگیری عروق و اعصاب دست </p>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp"
                  data-wow-delay="0.5s"
                >               
                  <div className="service-item ">               
                    <div className="service-img  ">                    
                      <img 
                        alt="back-pain"
                        className="img-fluid w-100 "  
                        src={nerv}
                       />
                    
                  </div>
                    <div className="service-content rounded-bottom bg-light p-4">
                      <div className="service-content-inner">
                        <Link className="pe-auto" to="/back-pain">
                          <p className="mb-4 display-6 " 
                          style={{fontSize:"19px"}}>   
                           همه چیز در مورد کمردرد​   </p>
                        </Link>

                        <div style={{fontSize:"16px", color:"#273239"}}>                      
                       <p>
                       از پیشگیری تا تشخیص و درمان مبتنی بر دانش روز                         </p>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div
                  className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp"
                  data-wow-delay="0.7s"
                >
                  <div className="service-item rounded">
                    <div className="service-img  ">
                      <img
                        alt="فیزیوتراپی چیست؟"
                        className="img-fluid   w-100"
                        src={wphysio}
                       />
                    </div>

                    <div className="service-content bg-light p-4">
                      <div className="service-content-inner">
                        <Link className="pe-auto" 
                        to="/what-is-physiotherapy"
                        >
                          <p className="mb-4  display-6 " 
                          style={{fontSize:"20px"}}>  فیزیوتراپی چیست؟ </p>                          
                        </Link>
                        <div style={{fontSize:"16px", color:"#273239"}}>                       
                        <p>
                          ارتقاء سطح زندگی، از طریق بهینه سازی سیستم حرکتی
                          </p>
                          </div>    
                      </div>                     
                    </div>
                  </div>
                </div> 
            </div>           
        </>
    );
};

export default GateHome;