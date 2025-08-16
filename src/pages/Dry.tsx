import styles from "../pages/OverAll.module.css"
import trigerpoint from "../../public/thy/img/trigerpoint.png"
import sonographyandphisiothrrapy from "../../public/thy/img/sonographyinphisiothrrapy.jpg"
import holdinghands from "../../public/thy/img/mass.png"
import { Helmet } from "react-helmet";
import React, { useEffect } from "react";
import WhatIs from "./WhatIs"
import WhatsApp from "../components/home/WhatsApp"
   

const Dry = () => {

    useEffect(() => {
        document.title = "       تریگر پوینت و درای نیدلینگ در فیزیوتراپی   ";
        window.scrollTo(0, 0);    
      }, []);

    return (

        <>    
        <Helmet>
        <link rel="canonical" href="https://drsalehnaseri.ir/dryneedling" />
      </Helmet>  
      <img className={styles.nora}
       src={holdinghands}/>
        <section className={styles.section}>          
        <h1 style={{textAlign:"center", marginTop:"-10"}}>
      تریگر پوینت و درای نیدلینگ در فیزیوتراپی        
        </h1>
        <div className={styles.all}>      
 <p>
 تریگر پوینت (نقاط ماشه ای) یک نقطه خیلی حساس در یک ناحیه سفت عضله اسکلتی است که با فشار، کشش و انقباض دردناک است و درد آن معمولا به ناحیه ای دورتر از آن نقطه حساس کشیده می شود.درد عضلانی اغلب دردی عمقی، منتشر شونده، سوزشی، سفت و فشاری است.
 </p>
 <p>u
 تریگر پوینت اساس درد سندرم های مایوفاشیال (عضلانی) است و ممکن است بصورت اولیه و در غیاب هر گونه بیماری زمینه ای یا آسیب بافتی رخ دهد و یا با سایر دردها حتی دردهای احشایی همراه شود.
 </p>
 <p>
 درد تریگر پوینت اغلب ارجاعی است به این معنی که مثلا درد تریگر پوینت یک عضله در شانه ممکن است در آرنج نیز حس شود و خود فرد یا حتی پزشک را به اشتباه بیندازد و تصور کنند مشکلی در آرنج وجود دارد.
 </p>
 <img
 src={trigerpoint}
 alt="trigerpoint"
 />
 <p>
 خیلی اوقات که درد تریگر پوینت با سایر دردهای اسکلتی عضلانی یا دردهای داخلی همراه می شود، می توان با برطرف کردن این درد علائم بیمار را کاهش داد. مثلا بعضی از انواع سردرد، دردهای دوران پریود، دردهای عصب سیاتیک و دردهای لگن را می توان با برطرف کردن دردهای تریگر پوینت عضلات مربوطه کاهش داد.
 </p>
 <img 
 src={sonographyandphisiothrrapy}
 />
 <h2 style={{fontFamily:"Vazirmatn"}}>
 تریگر پوینت، دردی گمراه کننده
 </h2>
 <p>
 متاسفانه به دلیل ماهیت درد تریگر پوینت که شامل درد و علائمی عمقی و مبهم و منتشر شونده است، گاهی به اشتباه منشا درد اشتباه تشخیص داده می شود و ممکن است حتی منجر به جراحی اشتباه شود. مثلا درد تریگرپوینت عضلات سینه ای می تواند با درد قلبی اشتباه شود.
 </p>
 <h2>
 نقش درای نیدلینگ در یرطرف کردن درد تریگر پوینت
 </h2>
 <p>
 متاسفانه به دلیل ماهیت درد تریگر پوینت که شامل درد و علائمی عمقی و مبهم و منتشر شونده است، گاهی به اشتباه منشا درد اشتباه تشخیص داده می شود و ممکن است حتی منجر به جراحی اشتباه شود. مثلا درد تریگرپوینت عضلات سینه ای می تواند با درد قلبی اشتباه شود.
 </p>
 <h2>        آشنایی بیشتر و منابع:
</h2>
<ol style={{direction:"ltr"}}>
<li>
    <a href="https://www.amazon.com/Travell-Simons-Myofascial-Pain-Dysfunction/dp/0781755603">   
   Thoracic Outlet Syndrome | SpringerLink   
   </a>
   </li>
</ol>
      </div>
      </section>  
      <WhatsApp/>
             
        </ >
    );
};

export default Dry;