import { useEffect } from "react"
import styles from "../pages/About.module.css"
import WhatsApp from "../components/home/WhatsApp";
import { Helmet } from "react-helmet";


const About = () => {

  useEffect(() => {
    document.title = " درباره ما";
    window.scrollTo(0, 0);
  }, []);

  return (
   <>
   <Helmet>
           <link rel="canonical" href="https://drsalehnaseri.ir/about-us" />
         </Helmet>
   <div  className="academi" style={{marginTop:"115px",  color:"#312E2E",width:"100%"}}>
        <div 
          className="section-title"      
           data-wow-delay="0.1s">
          <h1 className="display-6 " style={{fontFamily:"Vazirmatn"}}> رزومه دکتر صالح ناصری</h1>
          <h3 className="mb-0 mb-3"style={{fontFamily:"Vazirmatn"}}>
            دکتر صالح ناصری
            <br />
            متولد 1367
          </h3>
        </div>


        <div className=" about bg-light mt-5 " style={{backgroundColor:"red" , paddingRight:"20px"}} >
          <div  
           className="container " 
           >

<div className="row  align-items-center justify-content-between " >
                <div className="col-lg-2 wow fadeInLeft " style={{textAlign:"center"}} 
                data-wow-delay="0.2s">
                <div className="about-img "  >
                  <img
                    src="images/saleh.png"
                    className="img-fluid rounded rounded-circle"
                    style={{ objectFit: "cover",
                     width: "250px", }}
                    alt="dr.naseri"/>
                </div>
              </div>



              <div
                className="col-lg-9 wow"
                data-wow-delay="0.4s"
                style={{ direction: "rtl",marginTop:"35px ", fontSize:"12px",  }}
              >
                <div   
                className="section-title text-end mb-5    ">
                  <h4 className=" mb-0"style={{fontFamily:"Vazirmatn"}}> تحصیلات:</h4>
                  <div 
                   className={styles.ul}
                   >

                  <ul
                    className="mb-4"
                    style={{
                      listStyleType: "disc !important",
                                          
                    }}
                  >
                    <li>دکتری تخصصی فیزیوتراپی- دانشگاه تربیت مدرس، تهران</li>
                    <li>کارشناسی ارشد فیزیوتراپی- دانشگاه تربیت مدرس، تهران</li>
                    <li>کارشناسی فیزیوتراپی- دانشگاه جندی شاپور، اهواز</li>
                  </ul>

                </div>
              </div>
            </div>
            
          </div>
          
        </div>
        </div>

        

        <div className=" about bg-light" >
          <div
           className="container" 
          style=
          {{
              backgroundColor: "#F7F7F7" 
             }}>

<div className="row  align-items-center justify-content-between" >
                <div className="col-lg-2 wow fadeInLeft " style={{textAlign:"center"}} 
                data-wow-delay="0.2s">
                <div className="about-img "  >
                  <img
                    src="images/trophyAboutUs.png"
                    className="img-fluid rounded rounded-circle"
                    style={{ objectFit: "cover",
                     width: "250px", }}
                    alt="dr.naseri"/>
                </div>
              </div>




              <div
                className="col-lg-9 wow"
                data-wow-delay="0.4s"
                style={{ direction: "rtl",marginTop:"30px "
                 }}
              >
                <div   
                className="section-title text-end mb-4">
                  <h4 className="  mb-0"style={{fontFamily:"Vazirmatn"}}>  تقدیرنامه و گواهی نامه ها:</h4>
                  <div className="mb-4" >

                   
                  <div 
                   className={styles.ul}
                   >

                  <ul
                    className="mb-4 ul"
                    style={{
                      listStyleType: "disc !important",
                                          
                    }}
                  >
                    <li>مدرک معتبر بین المللی درای نیدلینگ از David G. Simons Academy، یکی از معتبرترین آکادمی های آموزش درای نیدلینگ- سوئیس </li>
                    <li>دریافت لوح تقدیر به عنوان فیزیوتراپیست نمونه کشوری </li>
                    <li> گواهی شرکت در کارگاه پزشکی ورزشی </li>
                    <li> گواهی شرکت در کارگاه فیزیوتراپی و منیپولیشن در ستون فقرات و لگن</li>
                  </ul>
                  </div>

                </div>
              </div>
            </div>
            
          </div>
       
        

 

        <div className=" about bg-light ">
          <div className=" about bg-light">
            <div   className="container"  
            style={{ backgroundColor: "#F7F7F7" }}>

              <div className="row  align-items-center justify-content-between" >
                <div className="col-lg-2 wow fadeInLeft " style={{textAlign:"center"}} 
                data-wow-delay="0.2s">
                  <div className="about-img ">
                    <img
                      src="images/naseri.png"
                      className="img-fluid rounded rounded-circle text-center"
                      style={{ objectFit: "cover", height:"250",width: "250px" }}
                      alt="Dr.Naseri"
                    />
                  </div>
                </div>

                <div
                  className="col-lg-9 wow  
                    justify-content-between "
                  data-wow-delay="0.4s"
                  style={{ direction: "rtl",marginTop:"30px "
                     }}
                >
                  <div className="section-title   text-end mb-4 ">
                    <h4 className=" b-0"style={{fontFamily:"Vazirmatn"}}>    مسئولیت ها و تجربیات کاری:</h4>
                    <div   
                   className={styles.ul}>
                    <ul
                      className="mb-4  "
                      style={{
                        listStyleType: "disc !important",
                        textAlign:"justify",
                   
                      }}
                    >
                      <li>
                      مسئول فنی و موسسه فیزیوتراپی صبا، قم (اکنون تعطیل است)                      </li>
                      <li>
                      فیزیوتراپیست سابق تیم های ملی وزنه برداری و تکواندو
                      </li>
                      <li>
                      فیزیوتراپیست سابق بیمارستان شهید بهشتی، قم
                      </li>

                      <a href="https://farsnews.ir/Provinces/1381304700000403663/%D9%86%D8%A7%D8%B5%D8%B1%DB%8C-%D9%85%D8%B3%D8%A6%D9%88%D9%84-%DA%A9%D9%85%DB%8C%D8%AA%D9%87-%D8%AA%D9%88%D8%A7%D9%86%D8%A8%D8%AE%D8%B4%DB%8C-%D9%87%DB%8C%D8%A6%D8%AA-%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C-%D8%A7%D8%B3%D8%AA%D8%A7%D9%86-%D9%82%D9%85-%D8%B4%D8%AF">
                      <li>
                      فیزیوتراپیست سابق درمانگاه امام حسین، میبد 
                      </li>
                      </a>                     
                    </ul>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
          
          <div className=" about bg-light">
            <div   className="container"  
            style={{ backgroundColor: "#F7F7F7" }}>

              <div className="row  align-items-center justify-content-between">
                <div className="col-lg-2 wow fadeInLeft" data-wow-delay="0.2s" style={{textAlign:"center"}}>
                  <div className="about-img ">
                    <img
                      src="images/salehAboutUs.png"
                      className="img-fluid rounded rounded-circle text-center"
                      style={{ objectFit: "cover", height:"250",width: "250px" }}
                      alt="Image"
                    />
                  </div>
                </div>

                <div
                  className="col-lg-9 wow
                    justify-content-between "
                  data-wow-delay="0.4s"
                  style={{ direction: "rtl", marginTop:"30px ", 
                     }}
                >
                  <div className="section-title text-end mb-4 ">
                    <h4 style={{fontFamily:"Vazirmatn"}} className="  b-0"> سوابق تدریس:</h4>
                    <div 
                   className={styles.ul}
                   >
                    <ul
                      className="mb-4  "
                      style={{
                        listStyleType: "disc !important",
                        textAlign:"justify",
                      }}>
                      <li>
                        مدرس وبینار آشنایی با سندرم خروجی قفسه سینه_ جامعه هدف
                        فیزیوتراپیست های کشور_ انجمن فیزیوتراپی ایران
                      </li>
                      <li>
                        <a href="https://kr.ifsm.ir/news/27315/%DA%A9%D8%A7%D8%B1%DA%AF%D8%A7%D9%87-%D8%AA%D8%AE%D8%B5%D8%B5%DB%8C-%D8%B1%D8%A7%D9%87-%D9%87%D8%A7%DB%8C-%D9%BE%DB%8C%D8%B4%DA%AF%DB%8C%D8%B1%DB%8C-%D8%A7%D8%B2-%D8%A2%D8%B3%DB%8C%D8%A8%D9%87%D8%A7%DB%8C-%D9%88%D8%B1%D8%B2%D8%B4%DB%8C-%D8%A8%D8%B1%D8%A7%DB%8C-%D8%B1%D8%B4%D8%AA%D9%87-%D8%B1%D8%B2%D9%85%DB%8C">
                          مدرس دو دوره کارگاه حضوری پیشگیری از آسیب های ورزشی_
                          جامعه هدف مربیان ورزشی استان قم
                        </a>
                      </li>
                      <li>
                        <a href="https://www.ifsm.ir/news/45702/%DA%A9%D8%A7%D8%B1%DA%AF%D8%A7%D9%87-%DA%A9%D9%86%DB%8C%D8%B2%DB%8C%D9%88%D8%AA%DB%8C%D9%BE-%D8%AF%D8%B1-%D8%A7%D8%B3%D8%AA%D8%A7%D9%86-%D8%A7%D9%84%D8%A8%D8%B1%D8%B2-%D8%A8%D8%B1%DA%AF%D8%B2%D8%A7%D8%B1-%D8%B4%D8%AF">
                          مدرس کارگاه حضوری آشنایی با کینزیوتیپینگ_ جامعه هدف
                          مربیان و ورزشکاران_ استان البرز
                        </a>
                      </li>
                      <li>
                        مدرس آشنایی با ابزار سونوگرافی در کاربردهای تحقیقاتی و
                        بالینی فیزیوتراپی
                      </li>
                    </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

 
          <div className="  bg-light px-lg-5 px-sm-2">
            <div className="container"
            >
              <div data-wow-delay="0.4s">
                <div className=" mb-4">
                  <h4  
                    className=" pe-4  mb-0"
                    style={{ textAlign: "end", fontFamily:"Vazirmatn"  }}
                  >
                    {" "}
                    مقالات{" "}
                  </h4>
                  <div className="mb-4 ">
                    <div className="mb-6 " style={{ direction: "ltr",  }} />
                    <h6>
                      <li style={{textAlign:"justify"}}>
                        <a href="https://journals.sbmu.ac.ir/physiotherapy/article/view/17483">
                          Plantar flexor muscles asymmetry and their lower
                          strength is maybe related to development of low back
                          pain during prolonged standing
                        </a>
                      </li>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container-fluid">
            <div className="container flex flex-wrap row justify-content-center align-items-center ">
              <div
                className="section-title  wow fadeInUp"
                data-wow-delay="0.1s"
              >
                <h4 className="display-7 " style={{fontFamily:"Vazirmatn"}}>لوح تقدیر و مدارک</h4>
              </div>
              <div
                className=" wow col-md-6 col-lg-6 col-xl-3 py-3"
                data-wow-delay="0.5s"
              >
                <div className="team-item rounded">
                  <div className="team-img rounded-top h-100">
                    <img
                      src="images/certificateneedeling.jpg"
                      className="img-fluid rounded-top "
                      alt=""
                    />
                  </div>
                  <div className="team-content text-center  border-top-0 rounded-bottom p-4">
                    <p>مدرک معتبر بین المللی درای نیدلینگ</p>
                  </div>
                </div>
              </div>
              <div
                className="col-md-6 col-lg-6 col-xl-3 wow py-3  "
                data-wow-delay="0.7s"style={{textAlign:"center"}}
              >
                <div className=" rounded">
                  <div className="team-img rounded-top h-100">
                    <img
                      src="images/certification.jpg"
                      className="img-fluid rounded-top w-100"
                      alt=""
                    />
                  </div>
                  <div className="team-content text-center   border-top-0 rounded-bottom p-4">
                    <p className="mb-0">
                      دریافت لوح تقدیر به عنوان فیزیوتراپیست نمونه کشوری
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="col-md-6 col-lg-6 col-xl-3 wow py-3"
                data-wow-delay="0.7s"
              >
                <div className="  ">
                  <div className="team-img  h-50">
                    <img
                      src="images/certificateAcademy.png"
                      className="img-fluid  w-100"
                      alt=""
                    />
                  </div>
                  <div className="team-content text-center border-top-0 rounded-bottom p-4">
                    <p className="mb-0  mt-5">
                      مدرک معتبر بین المللی درای نیدلینگ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <WhatsApp/>
      </div>
      </div>
      </div> 
      </>
 
  );
};

export default About;
