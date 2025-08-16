import styles from "../pages/OverAll.module.css"
import gatetrainer from "../../public/thy/img/gatetrainer.png"
import  { useEffect } from "react";
import holdinghands from "../../public/thy/img/mass.png"
import WhatsApp from "../components/home/WhatsApp";
import { Helmet } from "react-helmet";



const GateTrainer = () => {
    
    useEffect(() => {
        document.title = "گیت ترینر";
        window.scrollTo(0, 0);   
      }, []);

    return (
        <>
         <Helmet>
        <link rel="canonical" href="https://drsalehnaseri.ir/gait-trainer-in-physiotherapy" />
      </Helmet> 
         <img className={styles.nora} src={holdinghands}/>

            <section className={styles.section}> 
            <h1 style={{textAlign:"center",  marginBottom: "120px", fontFamily:"Vazirmatn"}}>
            استفاده از گیت ترینر در پروسه فیزیوتراپی   </h1>
            <div className={styles.all}>     
            <p>
            ایستادن و راه رفتن برای سلامتی ما و زندگی هرچه مستقل تر حیاتی است ولی متاسفانه بیماران و افراد زیادی در جامعه هستند که به دلایل گوناگون قادر به ایستادن و راه رفتن بصورت مستقل نیستند. ایستاندن و راه بردن هرچه سریع تر این افراد (در صورت امکان) می تواند بسیار ضروری باشد. برای مثال در افراد مسن اگر به هردلیلی مثل جراحی، کسالت یا … افتاده شوند و هرچه سریع تر راه نروند، راه رفتن آن ها در آینده بسیار دشوارتر و حتی ممکن است غیر ممکن شود.
            </p>
            <p>
            یکی از ابزارهای بسیار کلیدی در توانبخشی و راه اندازی هرچه سریع تر سالمندان، بیماران نوروژنیک مثل سکته مغزی، گیلن باره، ضایعه نخاعی و پس از بعضی جراحی ها و حتی کمردرد، دستگاه گیت ترینر هست.
            </p>
            <p>
            ابزار گیت ترینر انواع مختلفی دارد ولی به صورت کلی اسلینگی دارد که آن را به فرد متصل می کنیم و سپس با استفاده از سیستم موتوری و یا دستی آن، فرد را بالا می کشیم و می ایستانیم سپس می توانیم او را راه ببریم و یا به تمرین درمانی در وضعیت ایستاده بپردازیم.
            </p>
            <p>
            گیت ترینر را می توان در منزل، بیمارستان، خانه سالمندان و کلینیک های فیزیوتراپی استفاده کرد.
            </p>
            
            <img 
            src={gatetrainer}
            alt="gatetrainer"  />
        </div>
        </section>
        <WhatsApp/>

            
        </ >
    );
};

export default GateTrainer;