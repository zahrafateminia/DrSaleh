 import TOS from  "../../public/thy/img/Test-Tos.png";
 import React, { useRef } from 'react';

 
 const TosBlogVideo = () => {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const stopVideo = () => {
        // const iframe = ;
        if (iframeRef.current) {
            iframeRef.current.src = iframeRef.current.src; // Refresh iframe to stop video      
                }    
              };
    return (
        <div>
        <div className="    p-3  "
         style={{color:"#312e2e", direction:"rtl" }}>
       <div className="   ">
           <div className="row g-5 align-items-center">
               <div className=" wow fadeInRight" data-wow-delay="0.4s">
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
                                     w-100 h-100" style={{objectFit: "cover"}}
                                      alt="tos"/>
                                   <button type="button"
                                    className="btn btn-play" 
                                    data-bs-toggle="modal"
                                    data-src="https://www.youtube.com/embed/DWRcNpR6Kdc"
                                    data-bs-target="#videoModal">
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
     
   </div>


    );
 };
 
 export default TosBlogVideo;