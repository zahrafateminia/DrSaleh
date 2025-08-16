import { useState } from "react";
import Footer from "../components/Footer";
import SingleImageHeader from "../components/SingleImageHeader";
import TopBar from "../components/TopBar";
import { BASE_URL } from "../config";
import {Link} from "react-router-dom"
import Swal from "sweetalert2";
import authBg from './panorama.png';
import { useEffect } from "react";
import WhatsApp from "../components/home/WhatsApp";

interface FormData {
  name: string;
  email: string;
  phone: string;
  disease: string;
  problem_description: string;
}
function ContactUs() {
  
   
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    disease: "",
    problem_description: "",
  });

  // Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    try {
      Swal.fire({
        title: "در حال ارسال...",
        text: "لطفا منتظر بمانید",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading(); // Show loading while processing the form
        },
      }); 
      const data = new FormData();

    // Append formData to FormData object

    for (const key in formData) {
      if (Object.prototype.hasOwnProperty.call(formData, key)) {
        const value = formData[key as keyof FormData];
          data.append(key, value.toString());
      }
    }

     await fetch(`${BASE_URL}/api/nobat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",  // Set content type to JSON
        },
        body: data,        // Convert formData to JSON
        mode: "no-cors", // Add this line
      });
  
  
      Swal.close(); // Close the loading modal once the response is received
  

        Swal.fire({
          title: "درخواست نوبت دهی",
          text: "درخواست نوبت دهی شما با موفقیت ثبت شد.",
          icon: "success",
          confirmButtonText: "باشه",
        });
     
    } catch (error) {
      Swal.close(); // Close the loading modal in case of an error
      Swal.fire({
        title: "خطای سرور",
        text: "لطفا بعدا دوباره امتحان کنید.",
        icon: "error",
        confirmButtonText: "باشه",
      });
    }
  }; 
  
  return (
    <>
      <div>        
        <div
          className="container-fluid position-relative p-0 "
          style={{
            direction: "ltr"}}
        >          
          <div className="container-fluid  contact  " >
            <div className="   py-5" style={{ direction: "rtl",  }}>
              
              <div style={{marginTop:"60px" }}
                className="section-title mb-5 wow fadeInUp"
                data-wow-delay="0.1s"      
              >                
                <div className="sub-style mb-4">
                  <h4 className="sub-title text-white px-3 mb-0 fs-2" >نوبت دهی </h4>
                </div>                          
                <p className="mb-0 text-white fs-5 " style={{fontSize:"1.5rem"}}>                  
                  {" "}
                  به منظور مشاوره فیزیوتراپی در مورد مشکل تان می‌توانید از
                   <a href="/consulting-physiotherapy">                   قسمت مشاوره رایگان فیزیوتراپی                    </a>
                   با ما ارتباط مستقیم
                   
                   برقرار کنید. 
همچنین خوشحال می شویم چنانچه انتقادات و پیشنهادات خود را از طریق یکی از کانال‌های ارتباطی 
  با ما در میان بگذارید:
                  برای ویزیت حضوری و انجام خدمات فیزیوتراپی در شهر رشت وق
                   لطفا فرم زیر
                  را پر کنید...
                </p>
              </div>
              
              <div className="row g-4 align-items-center "  >
                <div className="col-lg-5 col-xl-5  contact-form wow fadeRight" data-wow-delay="0.1s">
                 <div> <h4 className="display-6 text-white mb-4" style={{textAlign:'right'}}>فرم نوبت دهی</h4></div>

                  <form onSubmit={handleSubmit} className="fs-5">
                    
                    {/* <div className="row g-3 text-white "> */}

                      <div className="col-lg-12 col-xl-6 ">
                        <input
                          type="text"
                          className="form-control bg-transparent border text-end border-white"
                          style={{ height: 55 }}
                          name="name"
                          placeholder="نام و نام خانوادگی"
                          value={formData.name}
                          onChange={handleChange}   
                        />
                        
                      </div>

                      <div className="col-lg-12 col-xl-6">
                        <input
                          type="email"
                          className="form-control bg-transparent border border-white text-start"
                          style={{ height: 55,   }}
                          name="email"
                          placeholder="Email"
                          value={formData.email}
                          onChange={handleChange}               
                        />
                      </div>

                      <div className="col-lg-12 col-xl-12">
                        <input
                          type="tel"
                          className="form-control bg-transparent border text-end border-white"
                          style={{ height: 55 }}
                          name="phone"
                          placeholder="تلفن تماس"
                          value={formData.phone}
                          onChange={handleChange} 
                        />
                      </div>

                      <div className="col-12">
                        <input
                          type="text"
                          className="form-control bg-transparent border border-white"
                          style={{ height: 60 }}
                          name="disease"
                          placeholder="بیماری"
                          value={formData.disease}
                          onChange={handleChange}
                           
                        />
                      </div>
                      <div className="col-12">
                        <textarea
                          className="form-control bg-transparent border border-white"
                          style={{ height: 155 }}
                          name="problem_description"
                          placeholder="شرح مختصری از مشکل"
                          value={formData.problem_description}
                          onChange={handleChange}                         
                        />
                      </div>
                      <div className="col-12">
                        <button className="btn btn-light text-primary w-100 py-3" type="submit">
                          ارسال
                        </button>
                      </div>
                    {/* </div> */}
                  </form>
{/* 
                  
                  <div className="col-lg-2 col-xl-2 wow fadeInUp" data-wow-delay="0.5s">
                        <div className="bg-transparent rounded">
                            <div className="d-flex flex-column align-items-center text-center mb-4">
                                <div className="bg-white d-flex align-items-center justify-content-center mb-3" style={{width:"90px", height:"90px", borderRadius:"50px"}}><i className="fa fa-map-marker-alt fa-2x text-primary"></i></div>
                                <h4 className="text-dark">آدرس</h4>
                                <p className="mb-0 text-white">   رشت </p>
                            </div>
                            <div className="d-flex flex-column align-items-center text-center mb-4">
                                <div className="bg-white d-flex align-items-center justify-content-center mb-3" style={{width:"90px", height:"90px", borderRadius:"50px"}}><i className="fa fa-phone-alt fa-2x text-primary"></i></div>
                                <h4 className="text-dark">تلفن تماس</h4>
                                <p className="mb-0 text-white">09368848083 </p>
                                <p className="mb-0 text-white">09368848083 </p>
                            </div>
                           
                            <div className="d-flex flex-column align-items-center text-center">
                                <div className="bg-white d-flex align-items-center justify-content-center mb-3" style={{width:"90px", height:"90px", borderRadius:"50px"}}><i className="fa fa-envelope-open fa-2x text-primary"></i></div>
                                <h4 className="text-dark">Email</h4>
                                <p className="mb-0 text-white">saleh.naseri@yahoo.com</p>
                                <p className="mb-0 text-white">saleh.naseri@gmail.com</p>
                            </div>
                        </div>
                    </div> */}                 
                </div>
                <div style={{ display:"flex", flexDirection:"column"}} >
                {/* <div className="col-lg-5 col-xl-5 fadeInRight" data-wow-delay="0.3s" style={{backgroundColor:"red"}}>
                        <div className="d-flex justify-content-center mb-4">
                            <a className="btn btn-lg-square btn-light rounded-circle mx-2" href="#"></a> 
                            <a className="btn btn-lg-square btn-light rounded-circle mx-2"    href="https://wa.me/09368848083 "><i class="fab fa-whatsapp"></i></a>

                            <a className="btn btn-lg-square btn-light rounded-circle mx-2"   href="hhttps://t.me/@NaseriSaleh"><i class="fab fa-telegram"></i></a>
                            <a className="btn btn-lg-square btn-light rounded-circle mx-2"  href="https://www.instagram.com/drsalehnaseri/"><i class="fab fa-instagram"></i></a>
                            <a className="btn btn-lg-square btn-light rounded-circle mx-2" href=""><i className="fab fa-linkedin-in"></i></a>
                        </div>  
                        <div style={{backgroundColor:"blue"}}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2990.274257380938!2d-70.56068388481569!3d41.45496659976631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e52963ac45bbcb%3A0xf05e8d125e82af10!2sDos%20Mas!5e0!3m2!1sen!2sus!4v1671220374408!5m2!1sen!2sus"
          width="250"
          height="350"
          loading="lazy"
        ></iframe>
        </div>
                    </div> */}
                <WhatsApp/>
            </div>
                 
                {/* Add other sections */}
              </div>
              {/* <div className="col-lg-2 col-xl-2 wow fadeInUp" data-wow-delay="0.5s">
                        <div className="bg-transparent rounded">
                            <div className="d-flex flex-column align-items-center text-center mb-4">
                                <div className="bg-white d-flex align-items-center justify-content-center mb-3" style={{width:"90px", height:"90px", borderRadius:"50px"}}><i className="fa fa-map-marker-alt fa-2x text-primary"></i></div>
                                <h4 className="text-dark">آدرس</h4>
                                <p className="mb-0 text-white">   رشت </p>
                            </div>
                            <div className="d-flex flex-column align-items-center text-center mb-4">
                                <div className="bg-white d-flex align-items-center justify-content-center mb-3" style={{width:"90px", height:"90px", borderRadius:"50px"}}><i className="fa fa-phone-alt fa-2x text-primary"></i></div>
                                <h4 className="text-dark">تلفن تماس</h4>
                                <p className="mb-0 text-white">09368848083 </p>
                                <p className="mb-0 text-white">09368848083 </p>
                            </div>
                           
                            <div className="d-flex flex-column align-items-center text-center">
                                <div className="bg-white d-flex align-items-center justify-content-center mb-3" style={{width:"90px", height:"90px", borderRadius:"50px"}}><i className="fa fa-envelope-open fa-2x text-primary"></i></div>
                                <h4 className="text-dark">Email</h4>
                                <p className="mb-0 text-white">saleh.naseri@yahoo.com</p>
                                <p className="mb-0 text-white">saleh.naseri@gmail.com</p>
                            </div>
                        </div>
                    </div> */}
              
            </div>
            <a
           href="https://wa.me/09368848083"
          className="btn btn-primary border-white btn-lg-square back-to-top">
          <i className="fab fa-whatsapp " />
        </a>
          </div>               
        </div>      
      </div>  


      
    </>
  );
}

export default ContactUs;
