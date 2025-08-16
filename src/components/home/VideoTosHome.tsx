import cover from "../../../public/thy/img/toswoman.jpg"
import TOS from  "../../../public/thy/img/Test-Tos.png"
import React, { useRef } from 'react';

 
 const VideoTosHome = () => {

    const iframeRef = useRef<HTMLIFrameElement>(null);

    const stopVideo = () => {
        // const iframe = ;
        if (iframeRef.current) {
            iframeRef.current.src = iframeRef.current.src; // Refresh iframe to stop video      
                }    
           };


    return (
        < >
             <div className="    p-3 appointment"
              style={{color:"#312e2e", direction:"rtl",marginTop:"10px", textAlign:"start"}}>
            <div className="  py-5">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-6 wow fadeInLeft " data-wow-delay="0.2"
                  >
                        <div className="section-title  " >
                             <p className="  mb-4" style={{fontSize:"25px" }}>
                            جامع‌ترین اطلاعات علمی پیرامون سندرم خروجی قفسه سینه 
                             </p>
                            <p className="mb-4" style={{textAlign:"justify"}}>
                            سندرم خروجی قفسه سینه (TOS) شرایطی است که در آن عروق یا اعصابی که از گردن وارد شانه می‌شود تحت فشار قرار می‌گیرد و طیفی از علائم شامل درد ناتوان کننده در گردن و شانه و همچنین درد، بی‌حسی، گزگز و مور مور یا ضعف در دست و انگشتان (عمدتا در دو انگشت کوچک و حلقه) را می‌تواند ایجاد کند. سندروم توراسیک اوتلت سندرمی است که در بسیاری از موارد به سادگی تشخیص داده نمی‌شود و متاسفانه بسیاری از پزشکان نیز نسبت به آن اطلاعات کافی ندارند و فرد مبتلا ممکن است به دلیل تشخیص دیرهنگام و یا اشتباه سال‌ها از آن رنج ببرد. 
                                </p> 
                            <div className="text-start mb-4"  > 
                                 <a href="/tos" 
                                 className="btn btn-primary 
                                 rounded-pill text-white 
                                 py-3 
                                 px-5">
                                     اطلاعات بیشتر  
                                  </a>                    
                            </div>                           
                        </div>
                    </div>


                    <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.4s">
                        <div className=" rounded ">
                          
                             <div className="row g-4">
                                <div className="col-sm-6">
                                    <div className="d-flex flex-column ">
                                     
                                    </div>
                                </div>                            
                                     <div className="video ">
                                        <img 
                                        src={TOS}
                                         className="img-fluid rounded
                                          w-100 h-100" 
                                          style={{objectFit: "cover"}}
                                           alt="tos"/>
                                        <button type="button" 
                                         className="btn btn-play" 
                                         data-bs-toggle="modal"
                                         data-src="https://www.youtube.com/embed/DWRcNpR6Kdc"
                                         data-bs-target="#videoModal"
                                         >
                                        <span></span>
                                        </button>
                                    </div>
                             </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
        {/* <!-- Modal Video --> */}

        
        <div className="modal fade" id="videoModal"  aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content rounded-0">
                    <div className="modal-header">  
                        <button onClick={stopVideo} type="button" 
                        className="btn-close" data-bs-dismiss="modal" 
                        aria-label="Close"></button>
                    </div>
                    <div className="modal-body"  >
                        {/* <!-- 16:9 aspect ratio --> */}
                        <div className="ratio ratio-16x9">      
                    <iframe  
                      ref={iframeRef}
                    src="https://www.aparat.com/video/video/embed/videohash/q49m44u/vt/frame">
                    </iframe>  
                    </div>
                    </div>
                </div>
            </div>
        </div>           
    </ >
    );
 };
 
 export default VideoTosHome;