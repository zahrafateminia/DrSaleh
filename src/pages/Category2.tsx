import { useEffect } from "react"; 
import WhatsApp from "../components/home/WhatsApp";
import { Helmet } from "react-helmet";

 
 const Category2 = () => {
    
  useEffect(() => {
    document.title = " ابزارها و تجهیزات فیزیوتراپی  "
    window.scrollTo(0, 0);  
    }, [])

    return (      
        <>
          <Helmet>
        <link rel="canonical" href="https://drsalehnaseri.ir/category2" />
      </Helmet>
        <div style={{direction:"rtl" , color:"#273239"}} >  
          <div className="container-fluid feature py-5">
            <div className="container py-5">
                
                <div className="section-title mb-5 wow fadeInUp"
                 data-wow-delay="0.1s">
                    <div className="sub-style">
                        <p className="sub-title px-3 mt-1 mb-0 display-7">  دسته بندی </p>
                    </div>
                    <p className="display-6 mt-4 mb-4">  
                    ابزارها و تجهیزات فیزیوتراپی  </p>
                    <p className="mb-0">
                    فیزیوتراپیست ها برای توانبخشی و درمان، ابزارها و دستگاه هایی را در اختیار دارند که با توجه به نیاز هر بیمار، یک یا چند تا از این ابزارها را به کار می گیرند. در زیر می توانید لیستی از این ابزارها را مشاهده کنید. برای آشنایی بیشتر با هر کدام از این تجهیزات می توانید با کلیک بر روی آن، اطلاعات بیشتری را کسب کنید.                           </p>
                </div>

                <div className="row g-4 justify-content-center ">

                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" 
                      data-wow-delay="0.1s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-diagnoses fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4 " style={{fontSize:"20px"}}> تکارتراپی  </p>                  
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" 
                    data-wow-delay="0.3s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-briefcase-medical fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   استیمولاتور</p>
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
                                     </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   اولتراسوند</p>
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
                                    <p className="mb-4">گیت ترینر  </p>
                                 </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.1s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-spa fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   تجهیزات تمرین درمانی</p>
                                 </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.3s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-heart fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   سونوگرافی</p>
                                 </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.5s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fab fa-pied-piper fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   لیزر  </p>
                                 </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.7s">
                        <div className="row-cols-1 feature-item p-4">
                            <div className="col-12">
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-user-md fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   شاک ویو</p>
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
 
 export default Category2;