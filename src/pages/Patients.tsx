 import gilan from"../assets/thy/img/atach.png"
import stroke from"../assets/thy/img/atach.png"
 import { useEffect } from 'react';
import WhatsApp from '../components/home/WhatsApp';
import {Link } from 'react-router-dom';
import { Helmet } from "react-helmet";


const Patients = () => {
    useEffect(() => {
        document.title = "   گزارش درمان برخی بیماران " ;
        window.scrollTo(0, 0);
    
      }, []);
    return (
        <div>
        <Helmet>
        <link rel="canonical" href="https://drsalehnaseri.ir/patients" />
      </Helmet> 
<div className="container-fluid testimonial py-5 wow zoomInDown" data-wow-delay="0.1s">
            <div className=" py-5">
                <div className="section-title mb-5">
                    <div className="sub-style">         
                        <p className=" text-white px-3 mb-5" style={{marginTop:"150px"}} >
                            گزارش درمان برخی بیماران خاص</p>
                    </div>
                    <p className=" mb-4" style={{ fontSize: "20px", textAlign:"justify",direction:"rtl", color:"#312E2E"   }}> در این صفحه گزارشی از روند تشخیص و درمان برخی بیماران فیزیوتراپی خاص مراجعه کننده به ما را با هدف به اشتراک گذاری
                      تجارب درمانی مشاهده می کنید که 
                      می توانید با کلیک بر روی هر مورد توضیح مفصل آن را ملاحظه کنید
بیماری مبتلا به گیلن باره و آسیب نخاعی
بیماری مبتلا به سکته مغزی و اختلال بلع</p>                     
                </div>               
                <div className="testimonial-carousel owl-carousel">
                    <div className="testimonial-item">
                        <div className="testimonial-inner p-5">
                            <div className="testimonial-inner-img mb-4">
                                <img src={gilan} className="img-fluid rounded-circle" alt="گزارش درمان بیمار مبتلا به گیلن باره"/>
                            </div>
                            <p className="text-white fs-7">
                            بیماری مبتلا به گیلن باره و آسیب نخاعی  </p>
                            <div className="text-center">
                                <p className="mb-2" style={{color:"#312E2E"}}>
                                سکته از نوع خونریزی وسیع، با درگیری Brain Stem بود که بلع را
                                 هم مختل کرده و از طریق لوله NG به مدت بیشتر از ۶ ماه گاواژ انجام می شد 
                                 (تغذیه از طریق لوله ای که در بینی قرار دارد).بیمار آقای ۷۰ ساله ای هستند که دو سال پیش برای مرتبه ی 
                                 دوم به سکته مغزی مبتلا شدند </p>

                                <p className="mb-2 text-white">
                                    <Link to='/patient1'      className='text-white'                     style={{cursor:"pointer"}}>
                                ادامه مطلب

                                </Link>
                                    </p>
                                <div className="d-flex justify-content-center">
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="testimonial-item">
                        <div className="testimonial-inner p-5">
                            <div className="testimonial-inner-img mb-4">
                                <img src= {stroke} className="img-fluid 
                                rounded-circle" alt=" گزارش درمان بیمار مبتلا به سکته مغزی  "/>
                            </div>
                            <p className="text-white fs-7">
                            بیماری مبتلا به سکته مغزی و اختلال بلع 
                             </p>
                            <div className="text-center">
                                <p className="mb-2 display-7" style={{color:"#312E2E"}}> سکته
                                بیمار آقای ۷۰ ساله ای هستند که دو سال پیش برای مرتبه ی دوم به سکته مغزی مبتلا شدند. اندام های سمت چپ فلسید (بی حس و حرکت) و اندام های سمت راست اسپاستیک (به دلیل سکته اول) بود </p>
                                <p className="mb-2n text-white"> 
                                <Link className='text-white'
                                 
                                style={{cursor:"pointer"}}
                                 to='/patient1'>
                                    ادامه  مطلب
                                    </Link>  
                                    </p>
                                <div className="d-flex justify-content-center">
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                    <i className="fas fa-star text-secondary"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <a
           href="https://wa.me/+989368848083"
          className="btn btn-primary border-white btn-lg-square back-to-top">
          <i className="fab      
          fa-whatsapp " />
        </a> 
                    
                </div>
            </div>
        </div>  
        </div>
    );
};

export default Patients;
