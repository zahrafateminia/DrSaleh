import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const SliderComponent = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 80000); // Change slide every second

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  };

  const images = [
    "/images/sliders/carousel-1.jpg",
    "/images/sliders/holdinghands.png",

    // Add more images as needed
  ];

  return (
    <div className="slider" >
      <button className="arrow prev" onClick={prevSlide}>
        &#10094;
      </button>
      <div className="slider-wrapper">
        {images.map((image, index) => (
          <div
          
            // key={index}
            // className={`slide ${index === currentIndex ? "slide-active" : ""}`}
            // style={{ backgroundImage: `url(${image})` }}
          >
            <div className="overlay"></div>
            {index === currentIndex && (
              <div className="content" style={{}}>
                <div className="p-3 text-center text-white">
                  <h5 className="text-uppercase fw-bold mb-4">وبسایت آموزشی</h5>
                  <h1 className="display-1 text-capitalize mb-4">
                    دکتر صالح ناصری
                  </h1>
                  <p className="mb-5 fs-5">
                    امیدواریم این سایت گامی در جهت اطلاعات صحیح و درنتیجه تشخیص
                    و درمان سریع تر و درمان ماندگار تر بیماران باشد
                  </p>
                  <Link to="/visit"  className="btn btn-primary rounded-pill text-white py-3 px-5">
                 
                    نوبت دهی
                  </Link>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <button className="arrow next" onClick={nextSlide}>
        &#10095;
      </button>
    </div>
  );
};

export default SliderComponent;
