import { Typography } from "@mui/material";
import { useEffect  } from "react";
import Intro from "../components/Intro";
import  scalten from "../../public/thy/img/scalten.png"
import WhatsApp from "../components/home/WhatsApp";
import Feauture from "../components/Feauture";
import { Helmet } from "react-helmet";



const Category1 = () => {

    useEffect(() => {
        document.title = "اختلالات اسکلتی عضلانی و بیماری‌ها"
        window.scrollTo(0, 0);   
      }, []);

      return (
        <>
         <Helmet>
        <link rel="canonical" href="https://drsalehnaseri.ir/category1" />
      </Helmet> 
          <div  style={{direction:"rtl" , color:"#273239"}} >  
          <div className="container-fluid feature py-5">
            <div className="container py-5">
                
                <div className="section-title mb-5 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="sub-style">
                        <p className="sub-title px-3 mt-1 mb-0 display-7">  دسته بندی   </p>
                    </div>
                    <p className="display-6 mt-4 mb-4">  
                    اختلالات اسکلتی عضلانی و بیماری‌ها 
                        </p>
                    <p className="mb-0">
                    فیزیوتراپی یکی از رشته های علوم پزشکی است که در زمینه های گوناگونی کاربرد دارد 
در این صفحه شاخه های علم فیزیوتراپی را مشاهده می کنید و با کلیک روی هر شاخه در صفحه ای جدید زیر شاخه ها و مقالات مرتبط به آن را مشاهده خواهید کرد.
                           </p>
                </div>

                <div className="row g-4 justify-content-center">
                    <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.1s">
                        <div className="row-cols-1 feature-item p-4"> 
                         <div className="col-12"> 
                                <div className="feature-icon mb-4">
                                    <div className="p-3 d-inline-flex bg-white rounded">
                                        <i className="fas fa-diagnoses fa-4x text-primary"></i>
                                    </div>
                                </div> 
                                 <div className="feature-content d-flex flex-column"> 
                                     <p className="mb-4 " style={{fontSize:"20px"}}> روماتولوژی  </p> 
                                     {/* <p className="mb-0">
                                        Dolor, sit amet consectetur
                                         adipisicing elit. Soluta inventore cum accus
                                         amus
                                         ,</p>  */}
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
                                    <p className="mb-4">   ارتوپدیک</p>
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
                                        <i className="fa-solid fa-volleyball"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">     ستون فقرات</p>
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
                                    <p className="mb-4">   نورورلوژی</p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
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
                                    <p className="mb-4">   ورزشی</p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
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
                                    <p className="mb-4">   قلب</p>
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
                                        <i className="fab fa-pied-piper fa-4x text-primary"></i>
                                    </div>
                                </div>
                                <div className="feature-content d-flex flex-column">
                                    <p className="mb-4">   زنان</p>
                                    {/* <p className="mb-0">Dolor/, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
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
                                    <h5 className="mb-4">   سالمندان</h5>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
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
                                    <p className="mb-4">        بیماری های نادر                           </p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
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
                                    <p className="mb-4">         کودکان</p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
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
                                    <p className="mb-4">    دیابت      </p>
                                    {/* <p className="mb-0">Dolor, sit amet consectetur adipisicing elit. Soluta inventore cum accusamus,</p> */}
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
                                    <p className="mb-4">         سوختگی
                                    </p>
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

export default Category1;