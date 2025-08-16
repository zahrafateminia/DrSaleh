 
import massi from "../../public/thy/img/newnwe.png";
import { Link } from "react-router-dom";

const BBaner = () => {
  return (
    <div className="" >
      <div className="header-carousel owl-carousel ">
        <div className="header-carousel-item ">
          {/*  */}

          <img src={massi} className="img-fluid w-100" alt="Image" />
          <div className="carousel-caption">
            <div className="carousel-caption-content p-3">
              <h5 className="text-white text-uppercase fw-bold mb-4">
                {/* //  style="letter-spacing: 3px;" */}
                وبسایت آموزشی
              </h5>
              <p className="display-6 text-capitalize text-white mb-4">
                {" "}
                دکتر صالح ناصری{" "}
              </p>
              <p style={{ fontWeight: "500" }}>دکتری تخصصی فیزیوتراپی</p>
              <p className="mb-5 fs-5 animated slideInDown">
                امیدواریم این سایت گامی در جهت اطلاعات صحیح و درنتیجه تشخیص و
                درمان سریع تر و درمان ماندگار تر بیماران باشد
              </p>
              <Link
                className=" border border-white 
             transparent rounded-pill
              text-white py-3 px-5"
                to="/consulting-physiotherapy"
              >
                مشاوره فیزیوتراپی رایگان{" "}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BBaner;
