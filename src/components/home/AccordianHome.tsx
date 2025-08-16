import { Grid } from "@mui/material";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import {Link} from "react-router-dom"
import "../../App.css"


const AccordianHome = () => {
    return (
        <div>
            
            <Grid   mt={1}  sx={{direction:"rtl", }} >
       <Accordion    >
        <AccordionSummary 
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Typography 
           style={{fontFamily:"Vazirmatn"}}
            color="#146BAD">چه زمانی بیرون زدگی دیسک کمر نیاز به جراحی دارد؟
            </Typography>
        </AccordionSummary>
        <AccordionDetails  >         
          <Typography 
          sx={{background: "#EAEAEE", padding:"10px",fontFamily:"Vazirmatn"}}   >
            <ol>
              <li>
              فشار زیاد روی خود نخاع  
              </li>
              <li>
               فلج یا ضعف شدید عضلات
              </li>
              <li>
              فشار زیاد روی خود نخاع  
              </li>
              <li>
               درد ناتوان کننده ای که به هیچ درمان دارویی جواب ندهد.
              </li>             
            </ol>
         </Typography>     
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2a-content"
          id="panel2a-header"
        >
          <Typography color="#146BAD "  style={{fontFamily:"Vazirmatn"}}>چگونه از سلامت اسکلتی عضلانی کودک مان مطمئن شویم؟</Typography>
        </AccordionSummary>
        
        <AccordionDetails>
          <Typography   sx={{background: "#EAEAEE", padding:"22px",fontFamily:"Vazirmatn"  }} >
            فیزیوتراپیست ها با علم حرکت می‌توانند در جهت 
            پیشگیری از آسیب و شناسایی اختلالات حرکتی، افراد سالم مثل کودکان را
             نیز بصورت اختصاصی ارزیابی کنند و در صورت نیاز ملاحظات لازم را تذکر دهند. 
  
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2a-content"
          id="panel2a-header"
        >
        <Typography  color="#146BAD "  style={{fontFamily:"Vazirmatn"}}>بیرون زدگی دیسک کمر یا گردن در نهایت درمان می شود؟</Typography>
        </AccordionSummary>
        <AccordionDetails >
          <Typography   sx={{background: "#EAEAEE", padding:"15px",fontFamily:"Vazirmatn"  }} >
          در موارد زیادی خود بدن ما بیرون‌زدگی‌های دیسک را ترمیم می‌کند ولی هر دردی هرچه مزمن‌تر بشود
            به دلیل اینکه کل سیستم حرکتی را کم کم مختل می‌کند 
          
          درمان سخت‌تر و طولانی‌تری دارد.

          <br/>
          <Link to="/back-pain">
          ادامه مطلب

          </Link>
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2a-content"
          id="panel2a-header"
        >
          <Typography   style={{fontFamily:"Vazirmatn"}}  color="#146BAD ">ممکن است کسی که دائم می گوید درد 
          دارم دروغ بگوید و یا مشکل روانی داشته باشد؟</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography  sx={{background: "#EAEAEE", padding:"15px", fontFamily:"Vazirmatn" }}>
          این ذهنیت که گاهی حتی در مواجهه برخی پزشکان با بیماران وجود دارد، بسیار بی انصاف   قضاوت کنیم <br/>و اگر نمی توانیم به فرد کمک کنیم لااقل نمک روی زخم او نپاشیم.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2a-content"
          id="panel2a-header"
        >
          <Typography  color="#146BAD "  style={{fontFamily:"Vazirmatn"}}>آیا وسیله ای برای کمک به راه رفتن افراد مسن و معلول وجود دارد؟</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography   sx={{background: "#EAEAEE", padding:"15px",fontFamily:"Vazirmatn"  }}>
          به ازای هر 24 ساعت بی حرکتی 72 ساعت زمان نیاز است تا وضعیت بدنی به قبل برگردد. حرکت برای بدن ما یک نیاز است. 
        <br/>
          یکی از ابزارهایی که می تواند به راه انداختن هرچه سریع تر افراد مسن و معلول کمک کند گیت ترینر است. 
          <Link to="/gait-trainer-in-physiotherapy"> ادامه مطلب</Link> 
            
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Grid>
            
        </div>
    );
};

export default AccordianHome;