import React, { FormEvent, useState, useEffect } from "react";
import Swal from "sweetalert2";
import WhatsApp from "../components/home/WhatsApp";
import { BASE_URL } from "../config";
import { Link } from "react-router-dom";

interface FormData {
  name: string;
  email?: string;
  phone: string;
  telegram: string;
  gender: string;
  problem_description: string;
}

function PageTemplate() {
  useEffect(() => {
    document.title = "ارتباط با ما";
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    telegram: "",
    gender: "",
    problem_description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const requiredFields: { [key in keyof FormData]: string } = {
      name: "نام و نام خانوادگی",
      // email: "آدرس ایمیل",
      phone: "تلفن تماس",
      // email: "ایمیل",
      telegram: "آیدی تلگرام",
      gender: "جنسیت",
      problem_description: "شرح بیماری",
    };

    // Check for missing fields
    const missingFields = Object.keys(requiredFields).filter(
      (key) => !formData[key as keyof FormData]
    );

    if (missingFields.length > 0) {
      const missingFieldsInPersian = missingFields.map((key) => requiredFields[key as keyof FormData]);
      
      console.log(requiredFields);
      console.log(missingFieldsInPersian);

      Swal.fire({
        title: "هشدار",
        text: `لطفاً فیلدهای زیر را تکمیل کنید: ${missingFieldsInPersian.join("، ")}`,
        icon: "warning",
        confirmButtonText: "متوجه شدم",
      });
      return;
    }

    try {
      Swal.fire({
        title: "در حال ارسال...",
        text: "لطفا منتظر بمانید",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const response = await fetch(`${BASE_URL}/api/nobat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        Swal.fire({
          title: "درخواست نوبت دهی",
          text: "درخواست نوبت دهی شما با موفقیت ثبت شد.",
          icon: "success",
          confirmButtonText: "باشه",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          telegram: "",
          gender: "",
          problem_description: "",
        }); // Reset form
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      Swal.fire({
        title: "خطای سرور",
        text: "لطفا بعدا دوباره امتحان کنید.",
        icon: "error",
        confirmButtonText: "باشه",
      });
    }
  };

  return (
    <div>
      <div style={{ direction: "ltr", marginTop: "60px" }}>
        <div className="container text-312e2e appointment py-5" style={{ direction: "rtl" }}>
          <div className="py-5">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.2s">
                <div className="section-title text-end text-312e2e" style={{  textAlign:"justify"}}>
                  <h5 className="display-8 mb-4" style={{ fontFamily: "Vazirmatn" }}>
                    ارایه خدمات فیزیو تراپی بدون حضور در کلینیک
                  </h5>
                  <p  style={{  textAlign:"justify"}}>                  
                  {" "}
                  به منظور مشاوره فیزیوتراپی در مورد مشکل تان می‌توانید از
                   <Link to="/consulting-physiotherapy">  قسمت مشاوره رایگان فیزیوتراپی </Link>
                   با ما ارتباط مستقیم
                   
                   برقرار کنید. 
همچنین خوشحال می شویم چنانچه انتقادات و پیشنهادات خود را از طریق یکی از کانال‌های ارتباطی 
  با ما در میان بگذارید:
                 
                </p>
                  <p  style={{  textAlign:"justify"}}>برای ارتباط با دکتر صالح ناصری از اطلاعات تماس استفاده کنید.</p>
                  <p  style={{  textAlign:"justify"}}>
                  برای ویزیت حضوری و انجام خدمات فیزیوتراپی در شهر رشت و قم
                   لطفا فرم زیر
                  را پر کنید...
                  </p>
                </div>
              </div>
              <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.4s">
                <div className="appointment-form rounded p-5">
                  <form onSubmit={handleSubmit}>
                    <div className="row gy-3 gx-4">
                      <div className="col-xl-6">
                        <input
                          type="text"
                          className="form-control py-3 border-primary bg-transparent text-dark"
                          name="name"
                          placeholder="نام و نام خانوادگی"
                          value={formData.name}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-xl-6">
                        <input
                          type="phone"
                          className="form-control py-3 border-primary bg-transparent text-dark"
                          name="text"
                          placeholder="تلفن تماس"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-xl-12">
                        <input
                          type="text"
                          className="form-control py-3 border-primary bg-transparent text-dark"
                          name="email"
                          placeholder="ایمیل ( اختیاری )"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-xl-12">
                        <input
                          type="text"
                          className="form-control py-3 border-primary bg-transparent text-dark"
                          name="telegram"
                          placeholder="آیدی تلگرام"
                          value={formData.telegram}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-xl-6">
                        <select
                          className="form-select py-3 border-primary bg-transparent"
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                        >
                          <option value="">جنسیت</option>
                          <option value="male">مرد</option>
                          <option value="female">زن</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <textarea
                          className="form-control border-primary bg-transparent text-dark"
                          name="problem_description"
                          cols={30}
                          rows={5}
                          placeholder="شرح مختصری از بیماری"
                          value={formData.problem_description}
                          onChange={handleChange}
                        ></textarea>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-primary text-white w-100 py-3 px-5">
                          ارسال
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <WhatsApp />
        </div>
      </div>
    </div>
  );
}

export default PageTemplate;
