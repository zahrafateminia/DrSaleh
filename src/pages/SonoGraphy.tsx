import styles from "../pages/OverAll.module.css"
import rusi from "../../public/thy/img/۲۰۲۲۱۰۱۰_۰۲۵۸۵۱.jpg"
import { useEffect } from "react";
import holdinghands from "../../public/thy/img/mass.png"
import sonography from "../../public/thy/img/sonography-in-physiotherapy.jpg"
import back from "../../public/thy/img/back.jpg"

import WhatsApp from "../components/home/WhatsApp";
import { Helmet } from "react-helmet";


const SonoGraphy = () => {

    useEffect(() => {
        document.title = "سونوگرافی  ";
        window.scrollTo(0, 0);  
      }, [])
      
    return (
        <>
       <Helmet>
        <link rel="canonical" href="https://drsalehnaseri.ir/rusi" />
      </Helmet>
       <img className={styles.nora} src={holdinghands}
                
                />
             
         <section className={styles.section}> 
         <h1 style={{textAlign:"center"}}>
         به کارگیری سونوگرافی اسکلتی عضلانی در فیزیوتراپی        </h1>
        

         <div className={styles.all}>    
<p>
سونوگرافی یک ابزار بی خطر و معتبر است. تاکنون از سونوگرافی برای تحقیقات در حیطه ی علم فیزیوتراپی مکررا استفاده شده است ولی استفاده از سونوگرافی ماسکولواسکلتال (MSK) بصورت بالینی در فیزیوتراپی اخیرا در دنیا مورد توجه قرار گرفته است و توصیه هایی به ورود این ابزار در بالین فیزیوتراپی وجود دارد (1,2).
</p>
<img
src={rusi}
alt="rusi"
/>
<p>
سونوگرافی اسکلتی عضلانی اعتبار نسبتا زیادی دارد و حتی می تواند در بسیاری از موارد جایگزین ام ار ای شده و بعضا نسبت به آن ارجحیت نیز داشته باشد.
</p>
 {/* <img
src={sonography}
alt="rusi"
/>  */}
<p>
ابزار سونوگرافی می تواند در بررسی های مورفولوژی و کیفیت عضلات و بافت نرم و حتی عملکرد عضلانی از ارزیابی های اولیه و پیگیری روند درمان تا ارزیابی خروجی درمان به فیزیوتراپیست ها در بالین کمک کند و در کمی تر کردن و افزایش دقت ارزیابی های فیزیوتراپی جایگاهی مهم داشته باشد. همچنین این ابزار می تواند در یافتن تریگر پوینت ها و هدایت نیدل در درای نیدلینگ عضلات بخصوص عضلات عمقی دقت را به نحو چشمگیری افزایش دهد و می تواند در فیدبک به بیماران نیز موثر باشد.
</p>
<img
src={back}
alt="rusi"
/>
<p>
بنابراین از مزایای سونوگرافی در فیزیوتراپی می توان به موارد زیر اشاره کرد:
</p>
     
    <ol>
        <li>
        ارزیابی بسیاری از آسیب های عضلانی، تاندون ها، فاشیا و حتی استخوان و مفاصل
        </li>
        <li>
        بررسی میزان بهبود آسیب های اسکلتی عضلانی در طول جلسات درمان
        </li>
        <li>
        ارزیابی کیفی و کمی عضلات بصورت استاتیک و داینامیک به منظور بررسی های موتور کنترلی و همچین فیدبک دادن جهت انقباض صحیح عضلانی و بررسی میزان تغییرات عضلانی در طول تمرین درمانی
        </li>
        <li>
         یافتن تریگر پوینت ها و درای نیدلینگ با گاید سونو به منظور وارد کردن سوزن های طب سوزنی با دقت زیاد به عضلات هدف و تریگرپوینت ها
        </li>
    </ol>

    <h2>       
         آشنایی بیشتر و منابع:

    </h2>
    <ol style={{direction:"ltr"}}>
        <li>
            <a
             href= "https://bjsm.bmj.com/content/53/23/1447">
Imaging with ultrasound in physical therapy: What is the PT’s scope of practice? A competency-based educational model and training recommendations | British Journal of Sports Medicine (bmj.com)            </a>
        </li>
        <li>
            <a href="https://www.apta.org/article/2020/10/01/ultrasound-proficiency">
            Opportunities for PTs to Advance Proficiency in MSK Ultrasound | APTA
            </a>
        </li>
    </ol>

</div>
</section>
<WhatsApp/>
       
        </>
    );
};

export default SonoGraphy;