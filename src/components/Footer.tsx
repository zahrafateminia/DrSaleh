

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <div
          className=" footer  wow fadeIn"
          data-wow-delay="0.2s"
          dir="rtl" style={{textAlign:'right'}}
        >
          <div className="container py-5 text-white">
            <div className="row g-5">
              <div className="col-md-12 col-lg-6 col-xl-3">
                <div className="footer-item d-flex flex-column">
                  <p className="text-white mb-4">
                    دکتر صالح ناصری، فیزیوتراپیست
                  </p>
                  <p>
                    دکتر صالح ناصری، دکتری تخصصی فیزیوترا پیست سابق تیم
                    های ملی وزنه برداری و تکواندو
                  </p>
                  <div className="d-flex align-items-center">
                    <a
                      className="btn-square btn btn-primary text-white rounded-circle mx-1"
                      href="https://www.facebook.com/profile.php?id=100008316828697"
                    >
                      <i className="fab fa-facebook-f" />
                    </a>
                    <a
                      className="btn-square btn btn-primary text-white rounded-circle mx-1"
                      href="https://www.instagram.com/drsalehnaseri/"
                    >
                      <i className="fab fa-instagram" />
                    </a>
                    
                    <a
                      className="btn-square btn btn-primary text-white rounded-circle mx-1"
                      href="https://t.me/drsalehnaseri"
                    >
                      <i className="fab fa-telegram" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-6 col-xl-3">
                <div className="footer-item d-flex flex-column">
                  <p className="mb-4  text-white"> لینک های مفید</p>
                  <Link to="https://t.me/Televisit_bot" target="_blank">
                    <i className="fas fa-angle-left me-2" />
                    برای دریافت مشاوره رایگان از طریق ربات تله ویزیت در تلگرام
                    کلیک کنید​
                  </Link>
                  <Link to="http://iran-pta.ir" target="_blank">
                    <i className="fas fa-angle-left me-2" /> سایت انجمن
                    فیزیوتراپی ایران
                  </Link>
                  <a href="https://membersearch.irimc.org/member/profile?id=ab6d2684-fc49-4a0e-8655-ba1f9d876145">
                    <i className="fas fa-angle-left me-2" />
                     احراز هویت پزشک و
                    اعضای نظام پزشکی
                  </a>
                  
                  <a href="/contact">
                    <i className="fas fa-angle-left me-2" /> ارتباط با ما
                  </a>
                </div>
              </div>
              <div className="col-md-6 col-lg-6 col-xl-3">
                <div className="footer-item d-flex flex-column">
                  <p className="mb-4 text-white">راه‌های ارتباطی</p>
                  <a>
                    <i className="fa fa-map-marker-alt me-2" />
                    رشت، ایران
                  </a>
                  {/* <a href="mailto:saleh.naseri@yahoo.com">
                    <i className="fas fa-envelope me-2" />{" "}
                    saleh.naseri@yahoo.com
                  </a> */}
                  {/* <a href="mailto:saleh.naseri@yahoo.com">
                    <i className="fas fa-envelope me-2" />{" "}
                    saleh.naseri@yahoo.com
                  </a> */}
                  {/* <a href="tel:+09368848083 ">
                    <i className="fas fa-phone me-2" /> 09368848083
                  </a> */}
                  {/* <a className="mb-3" href="tel:+09368848083 ">
                    <i className="fas fa-print me-2" /> 09368848083{" "}
                  </a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid py-2" style={{backgroundColor:"#15B1D0", fontSize:"smaller"}}>
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-md-12 text-center text-md-end mb-md-0">
                <span className="text-white me-2" >
                    وبسایت شخصی فیزیوتراپیست دکتر صالح ناصری             
                  تمامی حقوق متعلق است به دکتر صالح ناصری، استفاده از مطالب با
                  ذکر منبع بلامانع است   
                </span> 
              </div>
            </div>
          </div>
        </div>
    </>
  );
};

export default Footer;
