import { Link } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import backpain from "../components/img/blogp2.png";
import sono from "../components/img/sonoinphsio.png";
import tos from "../components/img/tos syndrom.jpg";
import training from "../components/img/taininginphysiotherapy.png";
import gatetrainer from "../components/img/gatetrainer.png";
import dryneedling from "../components/img/dry-needling.png";
import whatphysiotherapy from "../components/img/technical.png";
import posturaldrainage from "../components/img/postural-drainage.png";
import crps from "../components/img/crps.png";
import { useEffect } from "react";
import WhatsApp from "../components/home/WhatsApp";
import { Helmet } from "react-helmet";


const NewBlog = () => {
  useEffect(() => {
    document.title = "  مقالات  ";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Helmet>
                 <link rel="canonical" href="https://drsalehnaseri.ir/blog" />
          </Helmet>
      <div
        style={{
          flexWrap: "wrap",
          display: "flex",
          marginTop: "100px",
          marginBottom: "80px",
          textAlign: "end",
          justifyContent: "space-around",
          fontWeight: "600px",
        }}
      >
        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "20px" }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={whatphysiotherapy}
              alt="what-is-physiotherapy"
            />
            <CardContent>
              <Link
                to="/what-is-physiotherapy"
                style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
              >
                <p>
                  فیزیوتراپی چیست؟
                </p>
              </Link>
              <Typography
                sx={{
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "18px",
                  fontFamily: "Vazirmatn",
                  direction: "rtl",
                }}
              >
                انجمن فیزیوتراپی امریکا چشم انداز فیزیوتراپی را” تغییر جامعه با
                بهینه سازی حرکت با هدف بهبود تجربه انسانی (1،2)” ترسیم کرده است.
                فیزیوتراپی یک رشته دانشگاهی از شاخه های علوم پزشکی است
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="large" color="primary">
              <Link
                to="/what-is-physiotherapy"
                style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "18px" }}>
          <CardActionArea>
            <CardMedia component="img" height="140" image={sono} alt="rusi" />
            <CardContent>
              <p  >
                <Link to="/rusi " style={{ fontSize: "20px" }}>
                  به کارگیری سونوگرافی در فیزیوتراپی
                </Link>
              </p>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "18px",
                  fontFamily: "Vazirmatn",
                }}
                style={{ textAlign: "justify", direction: "rtl" }}
              >
                سونوگرافی یک ابزار بی خطر و معتبر است. تاکنون از سونوگرافی برای
                تحقیقات در حیطه ی علم فیزیوتراپی مکررا استفاده شده است{" "}
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
          <Button size="large" color="primary">
            <Link
              to="/rusi"
              style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
            >
              اطلاعات بیشتر
            </Link>
          </Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "19px" }}>
          <CardActionArea>
            <CardMedia component="img" height="140" image={tos} alt="TOS" />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                <Link
                  to="/tos"
                  style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
                >
                  (TOS) سندرم خروجی قفسه سینه
                </Link>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "18px",
                  fontFamily: "Vazirmatn",
                  direction: "rtl",
                }}
              >
                سندرم خروجی قفسه سینه (TOS) شرایطی است که در آن عروق یا اعصابی
                که از گردن وارد شانه می شود تحت فشار قرار می گیرد
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button color="primary">
              <Link
                to="/tos"
                style={{ fontSize: "17px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>

        <Card
          sx={{
            maxWidth: 345,
            marginTop: "19px",
            fontSize: "18px",
            fontFamily: "Vazirmatn",
          }}
        >
          <CardActionArea>
            <CardMedia component="img" height="140" image={crps} alt="CRPS" />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                <Link
                  to="/crps"
                  style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
                >
                  (CRPS) سندرم درد منطقه‌ ای پیچیده
                </Link>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "18px",
                  fontFamily: "Vazirmatn",
                }}
                style={{ textAlign: "justify", direction: "rtl" }}
              >
                سندرم درد منطقه‌ ای پیچیده یا همان سی آر پی اس یک شرایط ناتوان
                کننده ی دردناک در اندام است که با اختلالات سیستم های اتونومیک
                (سمپاتیک)، حسی، حرکتی و همچنین تغییرات فیزیکی در پوست و استخوان
                همراه می شود.
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="large" color="primary">
              <Link
                to="/crps"
                style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "22px" }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={training}
              alt="exercise-in-physiotherapy"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                <Link
                  to="/exercise-in-physiotherapy"
                  style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
                >
                  تمرین درمانی در فیزیوتراپی
                </Link>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "18px",
                  fontFamily: "Vazirmatn",
                  direction: "rtl",
                }}
              >
                تمرین درمانی رکن اساسی درمان در فیزیوتراپی است که نیاز به دانش
                زیادی دارد. یکی از وظایف مهم در فیزیوتراپی، ارزیابی اختلالات
                ساختاری و فانکشنال و همچنین شناسایی سندرم های کنترل حرکتی است
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="large" color="primary">
              <Link
                to="/exercise-in-physiotherapy"
                style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "18px" }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={backpain}
              alt="back-pain"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                <Link
                  to="/back-pain"
                  style={{ fontSize: "18px", fontFamily: "Vazirmatn" }}
                >
                  ضروریاتی که هر فرد مبتلا به کمردرد بایستی بداند
                </Link>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "18px",
                  fontFamily: "Vazirmatn",
                  direction: "rtl",
                }}
              >
                کمردرد شایع ترین مساله اسکلتی عضلانی و یک عارضه ی بسیار شایع در
                جمعیت کل جهان می باشد که حدود 75 درصد افراد در طول زندگی خود آن
                را تجربه می کنند
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="large" color="primary">
              <Link
                to="/back-pain"
                style={{ fontSize: "20px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "19px" }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={dryneedling}
              alt="green iguana"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                <Link
                  to="/dryneedling"
                  style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
                >
                  تریگر پوینت و درای نیدلینگ در فیزیوتراپی
                </Link>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "18px",
                  fontFamily: "Vazirmatn",
                }}
              >
                تریگر پوینت (نقاط ماشه ای) یک نقطه خیلی حساس در یک ناحیه سفت
                عضله اسکلتی است که با فشار، کشش و انقباض دردناک است و درد آن
                معمولا به ناحیه ای دورتر از آن نقطه حساس کشیده می شود
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="large" color="primary">
              <Link
                to="/dryneedling"
                style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "18px" }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={posturaldrainage}
              alt=" posturaldrainage  "
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                <Link
                  to="/postural-drainage"
                  style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
                >
                  پاکسازی راه های هوایی از طریق پوسچرال دریناژ
                </Link>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  direction: "rtl",
                  textAlign: "justify",
                  color: " #3F3F3F ",
                  fontSize: "19px",
                  fontFamily: "Vazirmatn",
                }}
              >
                موکوس که نقش مهمی در حفاظت از ریه ها برعهده دارد بصورت طبیعی
                توسط سلول های secretory تولید می شود و سلولهای Ciliated
                epithelial از طریق یک حرکت موجی هماهنگ آن را به حنجره و نای حرکت
                می دهد
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="large" color="primary">
              <Link
                to="/postural-drainage"
                style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 345, marginTop: "20px", fontSize: "18px" }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={gatetrainer}
              alt="gait-trainer-in-physiotherapy"
            />
            <CardContent>
              <Typography gutterBottom variant="h4" component="div">
                <Link
                  to="/gait-trainer-in-physiotherapy"
                  style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
                >
                  استفاده از گیت ترینر در پروسه فیزیوتراپی
                </Link>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontSize: "18px",
                  color: " #3F3F3F ",
                  fontFamily: "Vazirmatn",
                  textAlign: "justify",
                }}
              >
                ایستادن و راه رفتن برای سلامتی ما و زندگی هرچه مستقل تر حیاتی
                است ولی متاسفانه بیماران و افراد زیادی در جامعه هستند که به
                دلایل گوناگون قادر به ایستادن و راه رفتن بصورت مستقل نیستند
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="large" color="primary">
              <Link
                to="/gait-trainer-in-physiotherapy"
                style={{ fontSize: "19px", fontFamily: "Vazirmatn" }}
              >
                اطلاعات بیشتر
              </Link>
            </Button>
          </CardActions>
        </Card>
      </div>
      <WhatsApp />
    </div>
  );
};

export default NewBlog;
