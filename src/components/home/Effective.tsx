import   { useEffect } from "react";
import {Link} from "react-router-dom"
import scalten from "../../../public/thy/img/blog-2.jpg"
import technichs from "../../../public/thy/img/technical.png"
import damage from "../../../public/thy/img/damage.png"

const Effective = () => {

 
    
return (
 
         <div>
             <div className="  blog ">
                <div className=" text-end"  >
                  <div
                    className="section-title py-3  wow fadeInUp"
                    data-wow-delay="0.1s"
                  >
                    <div className=" " style={{ }}>
                      <p className="  px-3 mb-0" style={{fontSize:"22px", color:"#111111"}}>هدف  </p>
                    </div>
               
                    <p className="  mb-5" style={{fontSize:"25px", color:"#383339"}}>درمان موثر فیزیوتراپی</p>
                  </div>
                  <div className="row g-4 justify-content-center">
 


                    <div style={{backgroundColor:"#1E438A", padding:"0px"}}
                      className="col-md-6 col-lg-6 col-xl-4 wow fadeInUp"
                      data-wow-delay="0.3s"
                    >
                      <div className=" m-0">
                        <div className="">
                          <img
                            alt="  اختلالات اسکلتی عضلانی و بیماری‌ها
                            "
                            className="img-fluid w-100 "
                            src={scalten}
                            // "/public/thy/img/blog-2.jpg"
                          />
                        </div>
                        <div className="blog-centent p-4 ">
                          <div  className="d-flex text-white 
                           justify-content-between mb-4"></div>
                          <Link 
                            style={{fontSize:"25px", color:"#2E3440"}}
                           className="p text-white" to="/category1">
                            اختلالات اسکلتی عضلانی و بیماری‌ها
                          </Link>
                          <p className="my-4 text-white"
                           style={{textAlign:"justify", 
                            direction:"rtl"}}>
                          فیزیوتراپی در زمینه های
                           متنوعی مثل قلب، نورولوژی،
                           ورزشی و ... کاربرد دارد فیزیوتراپی
                           یکی از رشته های علوم پزشکی است                          </p>
                          <Link
                            className=" border 
                            border-white
                            py-2 px-4 mb-2 text-white"
                            to="/category1"
                             >
                            برای آشنایی بیشتر کلیک کنید
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div style={{backgroundColor:"#15B1D0", padding:"0", color:"111111"}}
                      className="col-md-6 col-lg-6 col-xl-4 wow fadeInUp"
                      data-wow-delay="0.3s"
                    >
                      <div className="  m-0">
                        <div className="">
                          <img
                            alt="تکنیک های فیزیوتراپی                
                            "
                            className="img-fluid w-100 "
                            src={technichs}
                            // "/public/thy/img/technical.png"
                          />
                        </div>
                        <div className="blog-centent p-4">
                          <div  className="d-flex justify-content-between mb-4"></div>
                          <Link 
style={{fontSize:"25px", color:"#2E3440"}}
                       to="/category3" 
                           >
تکنیک های فیزیوتراپی                
          </Link>
                          <p className="my-4 text-dark"
                           style={{textAlign:"justify",   
                           direction:"rtl"}}>
                          فیزیوتراپیست‌ها مهارت  و تکنیک هایی را آموخته اند              
                                                      و بر حسب نیاز از ابزارها و دستگاه‌های گوناگونی برای تشخیص و درمان استفاده می‌کنند.  
                                 </p>
                          <Link
                            className="border-primary border 
                            border-dark
                              text-dark py-2 px-4 mb-1"
                            to="/category3"
                            
                          >
                            برای آشنایی بیشتر کلیک کنید
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div style={{backgroundColor:"#F3F4F6",   padding:"0"}}
                      className="col-md-6 col-lg-6 col-xl-4 wow 
                      fadeInUp"
                      data-wow-delay="0.3s"
                    >
                      <div className="  m-0">
                        <div className="">
                          <img
                            alt="                            فیزیوتراپی و پیشگیری ازآسیب
                            "
                            className="img-fluid w-100 "
                            src={damage}
                            // "./public/thy/img/damage.png"
                          />
                        </div>
                        <div className="blog-centent p-4">
                          <div  className="d-flex justify-content-between mb-4"></div>
                          <div  >
                          <Link  
                        style={{fontSize:"25px", color:"#2E3440"}}
                           className="p" to="/category4" 
                           >
                            فیزیوتراپی و پیشگیری از آسیب
                          </Link>
                          </div>
                          <p className="my-4 text-dark" 
                          style={{textAlign:"justify",   direction:"rtl"}}>
                            ارزیابی اسکلتی عضلانی در افراد سالم توسط
                            فیزیوتراپیست می‌تواند در پیشگیری از آسیب‌های شغلی،
                            ورزشی و ... موثر باشد
                          </p>
                          <Link 
                            className="text-dark border border-dark
                          
                              text-#15B9D9 py-2 px-4 mb-1
                              "
                            to="/category4"
                            
                          >
                            برای آشنایی بیشتر کلیک کنید
                          </Link>
                        </div>
                      </div>
                    </div>   
                        </div>
                      </div>                   
                    </div>

            
        </div>
    );
};

export default Effective;