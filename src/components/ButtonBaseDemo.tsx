import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import "../App.css";
import neddling from "/thy/img/hands-of-physiotherapist-doing-a-dry-needling.jpg";
import training from "/thy/img/patient-doing-physical-rehabilitation-helped-by-therapists.jpg";

const image = [
  {
    url: "/thy/img/gatetraineer.png",

    title: "گیت ترینر و راه اندازی",
    width: "25%",
    link: "/gait-trainer-in-physiotherapy",
  },

  {
    url: "/thy/img/hands-of-physiotherapist-doing-a-dry-needling.jpg",
    title: "  درای نیدلینگ",
    width: "25%",
    link: "/dryneedling",
  },
  {
    url: "/thy/img/excercise-in-physiotherapy.png",
    title: "تمرین درمانی در فیزیوتراپی",
    width: "25%",
    link: "/exercise-in-physiotherapy",
  },
  {
    url: "/thy/img/lungs.png",
    title: " تخلیه آب ریه با فیزیوتراپی",
    width: "25%",
    link: "/postural-drainage",
  },
];

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: "relative",
  height: 300,
  [theme.breakpoints.down("sm")]: {
    width: "100% !important", // Overrides inline-style
    height: 300,
  },
  "&:hover, &.Mui-focusVisible": {
    zIndex: 1,
    "& .MuiImageBackdrop-root": {
      opacity: 0.15,
    },
    "& .MuiImageMarked-root": {
      opacity: 0,
    },
    "& .MuiTypography-root": {
      border: "4px solid currentColor",
    },
  },
}));

const ImageSrc = styled("span")({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: "cover",
  backgroundPosition: "center 40%",
});

const Image = styled("span")(({ theme }) => ({
  fontFamily: "Vazirmatn",
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.palette.common.white,
}));

const ImageBackdrop = styled("span")(({ theme }) => ({
  fontFamily: "Vazirmatn",
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create("opacity"),
}));

const ImageMarked = styled("span")(({ theme }) => ({
  fontFamily: "Vazirmatn",
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: "absolute",
  bottom: -2,
  left: "calc(50% - 9px)",
  transition: theme.transitions.create("opacity"),
}));

export default function ButtonBaseDemo() {
  return (
    <div>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          minWidth: 300,
          width: "100%",
          marginBottom: "50px",
          fontFamily: "Vazirmatn",
          marginTop: "20px",
        }}
      >
        {image.map((image) => (
          <ImageButton
            focusRipple
            key={image.title}
            style={{
              width: image.width,
            }}
          >
            <ImageSrc style={{ backgroundImage: `url(${image.url})` }} />
            <ImageSrc style={{ backgroundImage: `url(${image.url})` }} />

            <ImageBackdrop className="MuiImageBackdrop-root" />
            <Image>
              <Link
                to={image.link}
                style={{ color: "white", fontFamily: "Vazirmatn" }}
              >
                <Typography
                  fontFamily="Vazirmatn"
                  component="span"
                  variant="subtitle1"
                  color="inherit"
                  fontWeight="bolder"
                  fontSize="20px"
                  sx={(theme) => ({
                    position: "relative",
                    p: 4,
                    pt: 2,
                    pb: `calc(${theme.spacing(1)} + 6px)`,
                  })}
                >
                  {image.title}
                  <ImageMarked className="MuiImageMarked-root" />
                </Typography>
              </Link>
            </Image>
          </ImageButton>
        ))}
      </Box>
    </div>
  );
}
