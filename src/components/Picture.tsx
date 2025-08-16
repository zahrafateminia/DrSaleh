import back from "../../public/thy/img/gate.jpg"
import front from "../../public/thy/img/sono-divar.jpg"

const Picture = () => {
    return (
        <div>
            <div className="  about  bg-light py-5">
            <div className="  py-5">
                <div className="row g-5 align-items-center">

                    <div className="col-lg-5 wow " 
                    data-wow-delay="0.2s">
                        <div className="about-img pb-5 ps-5">
                            <img src= {back}
                             className="img-fluid rounded w-100" 
                             style={{objectFit:"cover" }}                        
                             alt="Image"/>
                            <div className="about-img-inner">
                               
                            </div>
                            
                        </div>
                    </div>
                    
                    <div className="col-lg-7 wow fadeInRight" data-wow-delay="0.4s">
                        <div className="section-title   mb-5"
                         style={{color:"#312e2e",direction:"rtl" }} >
                            <p className="  pe-3 mb-0" style={{fontSize:"21px"}} > 
                            کاربرد سونوگرافی در فیزیوتراپی
                              </p>
                            <p className="display-7 mb-4">
                            تحولی در درمان، همگام با کشورهای پیشرفته    
                             </p>
                             <p className="display-6 mb-4">
                             به کاری گیری سونوگرافی اسکلتی عضلانی در فیزیوتراپی
                             </p>
                            <p style={{ textAlign:"justify"}}>
                            یکی از ابزارهایی که در سال‌های اخیر جایگاه مهم و رو به رشدی در فیزیوتراپی پیدا کرده است، ابزار سونوگرافی است.
سونوگرافی اسکلتی عضلانی اعتبار زیادی دارد و به کارگیری آن می‌تواند تحولی در نتایج درمان فیزیوتراپی ایجاد کند.
در این راستا در تلاشیم همگام با کشورهای پیشرفته، جز پیشگامان به کارگیری و معرفی این ابزار مهم در فیزیوتراپی در کشور عزیزمان ایران باشیم.
                                 </p>                            
                            <a href="/rusi" className="btn btn-primary rounded-pill text-white py-3 px-5">   اطلاعات بیشتر</a>
                        </div>
                    </div>


                    </div>
                </div>
            </div>            
        </div>
    );
};

export default Picture;