import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { BASE_URL } from "../config";
import styles from "./Consulting.module.css";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";


interface FormData {
  name: string;
  email: string;
  phone: string;
  age: string;
  job: string;
  gender: "male" | "female";
  problem_start_details: string;
  symptoms_better_or_worse: string;
  symptoms_worsen_factors: string;
  other_illnesses_or_pains: string;
  medications_taken: string;
  numbness_or_incontinence: string;
  symptoms_better_factors: string;
  tel_username: string;
  unwanted_weight_change: boolean;
  fever_chills_night_sweats: boolean;
  unexplained_nausea: boolean;
  swallowing_difficulties: boolean;
  shortness_of_breath_chest_pain: boolean;
  balance_dizziness_headaches: boolean;
  cough_sneeze_pain: boolean;
  non_healing_wound: boolean;
  abnormal_skin_pallor: boolean;
  allergies_sensitivities: boolean;
  vision_issues: boolean;
  pregnancy: boolean;
  gradual_pain_increase: boolean;
  tingling_numbness: boolean;
  bowel_bladder_dysfunction: boolean;
  pain_start_unnoticed: boolean;
  mental_health_issues: boolean;
  infectious_diseases: boolean;
  digestive_kidney_liver_issues: boolean;
  respiratory_problems: boolean;
  tremors: boolean;
  unusual_fatigue: boolean;
  serious_illness_history: boolean;
  night_pain: boolean;
  pacemaker_or_implants: boolean;
  other_issues: string;
  images: File[];
}

const Consulting: React.FC = () => {

  const navigate = useNavigate();

  useEffect(() => {
    document.title = "مشاوره رایگان فیزیوتراپی";
    window.scrollTo(0, 0);
  }, []);

  const initialFormData: FormData = {
    name: "",
    email: "",
    phone: "",
    age: "",
    job: "",
    gender: "male",
    problem_start_details: "",
    symptoms_better_or_worse: "",
    symptoms_worsen_factors: "",
    other_illnesses_or_pains: "",
    medications_taken: "",
    numbness_or_incontinence: "",
    symptoms_better_factors: "",
    tel_username: "",
    unwanted_weight_change: false,
    fever_chills_night_sweats: false,
    unexplained_nausea: false,
    swallowing_difficulties: false,
    shortness_of_breath_chest_pain: false,
    balance_dizziness_headaches: false,
    cough_sneeze_pain: false,
    non_healing_wound: false,
    abnormal_skin_pallor: false,
    allergies_sensitivities: false,
    vision_issues: false,
    pregnancy: false,
    gradual_pain_increase: false,
    tingling_numbness: false,
    bowel_bladder_dysfunction: false,
    pain_start_unnoticed: false,
    mental_health_issues: false,
    infectious_diseases: false,
    digestive_kidney_liver_issues: false,
    respiratory_problems: false,
    tremors: false,
    unusual_fatigue: false,
    serious_illness_history: false,
    night_pain: false,
    pacemaker_or_implants: false,
    other_issues: "",
    images: [],
  };

  
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const [images, setImages] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList) {
      // Convert FileList to an array
      const fileArray = Array.from(fileList);
      setImages(fileArray);
    }
  };
  // HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  const handleChange = (e: ChangeEvent<any>) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setFormData((prevData) => ({
        ...prevData,
        [name]: checked as boolean,
      }));
    } else if (type === "file" && files) {
      setFormData((prevData) => ({
        ...prevData,
        images: Array.from(files),
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  // const showLoading = async() => {
  //   // Show loading alert and store the instance
  //  await Swal.fire({
  //     title: 'ثبت درخواست',
  //     text: 'لطفا منتظر بمانید.',
  //     icon: 'info',
  //     allowOutsideClick: false,
  //     showConfirmButton: false,
  //     didOpen: () => {
  //       Swal.showLoading();
  //     }
  //   });
  // };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    Swal.showLoading();

    // اعتبارسنجی فیلدهای ضروری
    const fieldNamesInPersian: { [key: string]: string } = {
      name: "نام و نام خانوادگی",
      phone: "شماره تماس",
      age: "سن",
    };

    const requiredFields = ["name", "phone", "age"]; // فیلدهای الزامی
    const missingFields = requiredFields.filter(
      (field) => !formData[field as keyof FormData]
    );

    if (missingFields.length > 0) {
      const missingFieldsInPersian = missingFields.map(
        (field) => fieldNamesInPersian[field]
      );
      Swal.fire({
        title: "هشدار",
        text: `لطفاً فیلدهای زیر را تکمیل کنید: ${missingFieldsInPersian.join(
          "، "
        )}`,
        icon: "warning",
        confirmButtonText: "متوجه شدم",
      });
      return;
    }

    const data = new FormData();
    // Append formData to FormData object
    for (const key in formData) {
      if (Object.prototype.hasOwnProperty.call(formData, key)) {
        const value = formData[key as keyof FormData];
        if (
          typeof value === "string" ||
          value instanceof Blob ||
          value instanceof File
        ) {
          data.append(key, value);
        } else if (Array.isArray(value)) {
          // Handle arrays, e.g., appending each file separately if needed
          images.forEach((file, index) => {
            if (file instanceof File) {
              data.append(`${key}[${index}]`, file);
            }
          });
        } else {
          // Convert boolean or other types to a string if needed
          data.append(key, value.toString());
        }
      }
    }

    // interface MedicalHistoryResponse {
    //   status: boolean;
    //   message: string;
    //   data: {
    //     images: any[]; // Adjust the type of images according to your data structure
    //   };
    // }
    try {
      // showLoading();
      const response = await fetch(`${BASE_URL}/api/medicalhistory`, {
        method: "POST",
        body: data,
        mode: "no-cors", // Add this line
      });

      setFormData(initialFormData)
      Swal.hideLoading();
      Swal.close();

      Swal.fire({
        title: "درخواست مشاوره",
        text: "درخواست مشاوره شما با موفقیت ثبت شد.",
        icon: "success",
        confirmButtonText: "متوجه شدم",
      })
      
      // window.location.reload();
    } catch (error) {
    } finally {
    }
  };

  const checkboxItems = [
    { label: "تغییر وزن ناخواسته", name: "unwanted_weight_change" },
    { label: "تب، احساس سرما، عرق شبانه", name: "fever_chills_night_sweats" },
    { label: "حالت تهوع بدون علت", name: "unexplained_nausea" },
    { label: "مشکلات بلع", name: "swallowing_difficulties" },
    {
      label: "تنگی نفس، درد قفسه سینه",
      name: "shortness_of_breath_chest_pain",
    },
    {
      label: "اختلال تعادل یا سرگیجه یا سردرد",
      name: "balance_dizziness_headaches",
    },
    { label: "درد همراه با سرفه یا عطسه", name: "cough_sneeze_pain" },
    { label: "زخمی که بهبود نمی‌یابد", name: "non_healing_wound" },
    { label: "رنگ‌پریدگی غیرعادی پوست", name: "abnormal_skin_pallor" },
    { label: "آلرژی یا حساسیت‌ها", name: "allergies_sensitivities" },
    { label: "شروع اختلال غیرعادی بینایی", name: "vision_issues" },
    { label: "بارداری", name: "pregnancy" },
    {
      label: "افزایش تدریجی در شدت درد (بخصوص در زمان استراحت)",
      name: "gradual_pain_increase",
    },
    {
      label: "حس سوزن سوزن شدن در قسمتی یا همه اندام‌ها یا بی‌حسی در آن",
      name: "tingling_numbness",
    },
    {
      label: "اختلال در عملکرد روده یا مثانه (مثل بی اختیاری ادرار یا مدفوع)",
      name: "bowel_bladder_dysfunction",
    },
    {
      label: "درد شدید با شروع نامحسوس و بدون آسیب خاصی",
      name: "pain_start_unnoticed",
    },
    // { label: "حس سوزن سوزن شدن در قسمتی یا همه اندام‌ها یا بی‌حسی در آن", name: "mental_health_issues" }, // تکراری
    {
      label: "بیماری‌های روانی (مانند افسردگی)",
      name: "mental_health_issues",
    },
    {
      label: "بیماری‌های عفونی (مانند هپاتیت، سل، ایدز)",
      name: "infectious_diseases",
    },
    {
      label: "بیماری‌های گوارشی یا کلیوی یا کبدی، فتق و ..",
      name: "digestive_kidney_liver_issues",
    },
    {
      label: "مشکلات تنفسی (مانند تنگی نفس، آسم)",
      name: "respiratory_problems",
    },
    { label: "لرزش در اندام یا قسمتی از آن", name: "tremors" },
    { label: "بی حالی یا احساس خستگی غیر عادی", name: "unusual_fatigue" },
    {
      label:
        " داشتن بیماری خاص مانند: سرطان – دیابت – بیماری روماتیسمی – پوکی استخوان - جراحی های قبلی بیماری های قلبی و عروقی (مانند فشار خون، واریس)",
      name: "serious_illness_history",
    },
    {
      label:
        " درد شبانه که شما را از خواب عمیق بیدار می‌کند و معمولا هر شب اتفاق بیفتد و به حرکت مربوط نباشد. ( یعنی با حرکت تشدید یا خفیف نشود )",
      name: "night_pain",
    },
    { label: "وجود پیس میکر در قلب یا پلاتین", name: "pacemaker_or_implants" },
  ];

  const isFormDataKey = (key: string): key is keyof FormData => {
    return key in formData;
  };

  const [Alert, setAlert] = useState(false);

  return (
    <>
     <Helmet>
        <link rel="canonical" href="https://drsalehnaseri.ir/consulting-physiotherapy" />
      </Helmet> 
    <div className=" consulting-container m-0 ">
      <div
        className="  container-fluid position-relative p-0"
        style={{ direction: "ltr" }}
      >
        <div className=" container-fluid contact py-5">
          <div className={styles.over} style={{ direction: "rtl" }}>
            <div
              className="section-title mb-5 wow fadeInUp"
              data-wow-delay="0.5s"
            >
              <div className="sub-style mb-4 p-0 ">
                <h4 className="sub-title text-white mb-0 mt-5">
                  مشاوره رایگان فیزیوتراپی
                </h4>
              </div>
              <p className="mb-0 text-white  ">
                در این صفحه امکان  مشاوره رایگان فیزیوتراپی 
برای شما فراهم شده است
                برای راهنمایی بهتر نیاز است تاریخچه دقیقی از خودتان ارائه بدهید .
                لطفا به هرکدام از سوالات زیر چنانچه به مشکل‌تان مرتبط است، پاسخ
                کامل دهید. سعی خواهد شد در اسرع وقت به شما از طریق تلگرام یا
                پیامک پاسخ داده شود.
              </p>
            </div>
            <div className="row g-4  align-items-center text-white">
              <div
                className="col-lg-5  col-xl-12 contact-form "
                data-wow-delay="0.1s"
              ></div>
              <form
                onSubmit={handleSubmit}
                style={{ textAlign: "right" }}
                className=" massi"
              >
                <div className="row g-3 text-white   ">
                  <div className="col-lg-6 col-xl-6 text-white ">
                    <p style={{ fontWeight: "500" }}>نام و نام خانوادگی</p>
                    <input
                      type="text"
                      className="form-control bg-transparent border text-dark text-end border-white"
                      placeholder="نام و نام خانوادگی"
                      style={{ height: "55px" }}
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-lg-6 col-xl-6">
                    <p>ایمیل</p>
                    <input
                      type="text"
                      className="form-control bg-transparent border text-dark text-end border-white"
                      style={{ height: "55px" }}
                      name="email"
                      placeholder="Email (اختیاری)"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-lg-6 col-xl-6">
                    <p>تلفن تماس</p>
                    <input
                      type="text"
                      className="form-control bg-transparent text-dark border text-end border-white"
                      style={{ height: "55px" }}
                      name="phone"
                      placeholder="شماره تماس"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-lg-6 col-xl-6">
                    <p>سن</p>
                    <input
                      type="text"
                      className="form-control bg-transparent text-dark border border-white"
                      style={{ height: "55px" }}
                      name="age"
                      placeholder="سن"
                      value={formData.age}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-lg-6 col-xl-6  fs-6 ">
                    <p>نام کاربری تلگرام</p>
                    <input
                      type="text"
                      className="form-control text-dark bg-transparent border border-white text-end "
                      style={{ height: "55px" }}
                      name="tel_username"
                      placeholder="دکتر ناصری ازاین طریق با شما درارتباط خواهد بود"
                      value={formData.tel_username}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-lg-6 col-xl-6">
                    <p>شغل</p>
                    <input
                      type="text"
                      className="form-control text-dark bg-transparent border border-white"
                      style={{ height: "55px" }}
                      name="job"
                      placeholder="شغل"
                      value={formData.job}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-lg-6 col-xl-6 color-dark">
                    <p>جنسیت</p>
                    <select
                      className="form-control text-dark bg-transparent border border-white "
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      style={{ height: "55px" }}
                    >
                      <option style={{ color: "black" }} value="male">
                        آقا
                      </option>
                      <option style={{ color: "black" }} value="female">
                        خانم
                      </option>
                    </select>
                  </div>
                  <div className="col-12">
                    <p>مشکل خود را به صورت کامل شرح دهید</p>
                    <textarea
                      className="form-control bg-transparent text-dark border border-white"
                      name="problem_start_details"
                      placeholder="شرح دقیق و کامل مشکل"
                      rows={8}
                      value={formData.problem_start_details}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <p>     مشکل شما از چه زمانی شروع شد؟</p>
                    <textarea
                      className="form-control bg-transparent text-dark border border-white"
                      name="symptoms_better_or_worse"
                      placeholder="مشکل شما از چه زمانی شروع شد"
                      rows={3}
                      value={formData.symptoms_better_or_worse}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <p>علایم شما تحت چه عواملی بدتر می‌شود؟</p>
                    <textarea
                      className="form-control bg-transparent text-dark border border-white"
                      name="symptoms_worsen_factors"
                      placeholder="علایم شما تحت چه عواملی بدتر می‌شود؟"
                      rows={3}
                      value={formData.symptoms_worsen_factors}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <p>  بیماری یا درد دیگری دارید؟</p>
                    <textarea
                      className="form-control bg-transparent border text-dark border-white"
                      name="other_illnesses_or_pains"
                      placeholder="  بیماری یا درد دیگری دارید؟"
                      rows={3}
                      value={formData.other_illnesses_or_pains}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <p>آیا دارویی مصرف می‌کنید؟</p>
                    <textarea
                      className="form-control bg-transparent border text-dark border-white"
                      name="medications_taken"
                      placeholder="آیا دارویی مصرف می‌کنید؟"
                      rows={3}
                      value={formData.medications_taken}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <p>  در حال حاضر دچار بی‌حسی یا بی‌اختیاری هستید؟</p>
                    <textarea
                      className="form-control bg-transparent border text-dark border-white"
                      name="numbness_or_incontinence"
                      placeholder="  در حال حاضر دچار بی‌حسی یا بی‌اختیاری هستید؟"
                      rows={3}
                      value={formData.numbness_or_incontinence}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="col-12 mb-5">
                    <p className="mr-3">
                        علایم شما تحت چه عواملی بهتر می‌شود؟
                    </p>
                    <textarea
                      className="form-control bg-transparent border text-dark border-white"
                      name="symptoms_better_factors"
                      placeholder="  علایم شما تحت چه عواملی بهتر می‌شود؟"
                      rows={3}
                      value={formData.symptoms_better_factors}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  {checkboxItems.map((item, index) => (
                    <div
                      key={index}
                      className="col-12 col-lg-6 g-0     "
                      style={{ display: "flex", justifyItems: "center" }}
                    >
                      {/* <div  > */}
                      <input
                        type="checkbox"
                        className="form-check-input"
                        name={item.name}
                        checked={
                          isFormDataKey(item.name)
                            ? (formData[item.name] as boolean)
                            : false
                        }
                        onChange={handleChange}
                      />
                      {/* </div>  */}
                      {/* <div style={{   paddingRight:"10px",  marginBottom:"8px"}}>     */}
                      <p style={{ paddingRight: "10px" }}>{item.label}</p>
                      {/* </div> */}
                    </div>
                  ))}
                  <div className="col-12">
                    <p className="mr-3">آیا مشکلات دیگر دارید؟</p>
                    <textarea
                      className="form-control bg-transparent border text-dark border-white"
                      name="other_issues"
                      placeholder="آیا مشکلات دیگر دارید؟"
                      rows={3}
                      value={formData.other_issues}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <label>
                      آپلود مدارک پزشکی(اختیاری)
                      <br />
                    </label>
                    <input
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      accept="image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    />
                  </div>
                  <div className="col-12 text-center mt-3">
                    <button
                      onClick={() => setAlert(!Alert)}
                      type="submit"
                      className="btn btn-primary px-5 py-3"
                      style={{ backgroundColor: "white", color: " #0096FF" }}
                    >
                      ارسال
                    </button>
                  </div>
                  <div className="col-12 text-center mt-3">
                    <Link to="/" style={{color:'white',marginTop:'1rem'}}>بازگشت به صفحه اصلی</Link>
                  </div>
                </div>
                <div style={{ zIndex: "10" }}>
                  {/* {Alert && <AlertSuccess />} */}
                </div>
              </form>
            </div>
          </div>
        </div>
        <a
          href="https://wa.me/+989368848083"
          className="btn btn-primary border-white btn-lg-square back-to-top"
        >
          <i
            className="fab      
          fa-whatsapp "
          />
        </a>
      </div>
    </div>
    </>
  );
};

export default Consulting;
