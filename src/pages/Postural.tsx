import styles from "../pages/OverAll.module.css"
import  posturaldrainage from "../../public/thy/img/posturaldrainage.png"
import   { useEffect } from "react";
import holdinghands from "../../public/thy/img/mass.png"
import WhatsApp from "../components/home/WhatsApp";
import { Helmet } from "react-helmet";




const Postural = () => {

  useEffect(() => {
    document.title = "         پاکسازی راه های هوایی از طریق پوسچرال دریناژ  "
    window.scrollTo(0, 0);  
  }, [])
 
    return (
         
        <>
         <Helmet>
                <link rel="canonical" href="https://drsalehnaseri.ir/postural-drainage" />
              </Helmet>
             <img className={styles.nora} src={holdinghands}/> 
                <section  className={styles.section}>
   
                  <h1 style={{textAlign:"center"}}>
                  پاکسازی راه های هوایی از طریق پوسچرال دریناژ
                  </h1>
      <div className={styles.all}>    
             
      <h2>  نقش موکوس
    </h2>
    <p>
        موکوس که نقش مهمی در حفاظت از ریه ها برعهده دارد بصورت طبیعی توسط سلول های secretory تولید می شود و سلولهای Ciliated epithelial از طریق یک حرکت موجی هماهنگ آن را به حنجره و نای حرکت می دهد که به آن مکانسیم mucociliary escalator گفته می شود و سپس در آنجا این ترشحات یا بلعیده می شود یا بصورت خلط خارج می شود.
        </p>
        <h2>
        اهمیت سرفه
        </h2>
        <p>
        در این مسیر یکی از مهمترین رفلکس های محافظتی سرفه هست. سرفه که خود ۴ مرحله دارد، راههای هوایی بزرگ را از موکوس های بزرگ و مواد خارجی پاک می کند.

        </p>
        <p>
        هرگونه اختلال در باز بودن مسیر هوایی، فانکشن mucociliary، قدرت عضلات دمی و بازدمی، ضخامت ترشحات و میزان سرفه ی موثر می تواند پاکسازی راههای هوایی را دچار اشکال کند.
        </p>

        <p>
        ماندگاری ترشحات می تواند به انسداد راههای هوایی منجر شود و یا اگر با مواد خارجی همراه شود ایجاد عفونت کند.
        </p>

        <h2>
        عوامل مختل کننده پاکسازی راه هایی هوایی
        </h2>
        <p>
        بعضی دیگر از عوامل مختل کننده پاکسازی راههای هوایی عبارتند از:
        </p>
        <ul>
            <li>
            لوله تراشه ( endotracheal tube ) در نای که می تواند ترشحات را افزایش دهد و مکانیسم بالابرنده ی موکوس را هم بلاک کند.
            </li>
            <li>
            درصد بالای Fio2 (درصد اکسیژن از طریق ونتیلاتور) می تواند عملکرد مژک ها را مختل و ایجاد تجمع ترشحات کند            </li>
            <li>
            همچنین داروهای بی حسی، مسکن های مخدر (nacrotic) می تواند عملکرد انتقال ترشحات را مختل کنند.
            </li>
        </ul>
        <h2>
        پوسچرال دریناژ برای تخلیه ترشحات ریه
        </h2>
        <p>
        به عنوان یک نکته مهم لطفا به وضعیت تخلیه قسمت سگمان خلفی ریه چپ دقت فرمایید.
        </p>
        
        <img style={{width:"300px"}}
        src={ posturaldrainage }
        />
        <h2>        آشنایی بیشتر و منابع:
</h2>
<ol style={{direction:"ltr"}}>
<a href='https://link.springer.com/book/10.1007/978-3-030'> 
  <li>
   
  Thoracic Outlet Syndrome | SpringerLink
  </li>
  </a>
  </ol>

      </div>
      </section>
      <WhatsApp/>
        </>
            
       
    );
};

export default Postural;