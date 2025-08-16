import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea } from "@mui/material";
import { Link } from "react-router-dom";
import { useReducer } from "react";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import IconButton from "@mui/material/IconButton";

const initialState = 0;
const reducer = (state: number, action: string) => {
  switch (action) {
    case "Up":
      return state + 1;
    case "Down":
      return state > 0 ? state - 1 : 0;
    default:
      return state;
  }
};

interface CardProps {
  title: string;
  conte: string;
  coverphoto: string;
  slug: string;
}

export default function CardEle({ title, conte, coverphoto, slug }: CardProps) {
  const [number, dispatch] = useReducer(reducer, initialState);

  return (
    <Card sx={{ maxWidth: 345, margin: "auto" }}>
      <CardActionArea>
        <Link
          to={`/blog/${slug}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <CardMedia
            sx={{ height: "160px" }}
            component="img"
            image={coverphoto}
            alt={title}
          />
          <CardContent sx={{ p: 3 }}>
            <Typography
              color="primary"
              gutterBottom
              variant="h6"
              component="div"
            >
              {title}
            </Typography>
            <Typography
              style={{ height: "57px", overflow: "hidden" }}
              variant="body2"
              color="text.secondary"
            >
              {conte}
            </Typography>
          </CardContent>
        </Link>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "8px 16px",
          }}
        >
          <IconButton
            color="primary"
            onClick={() => dispatch("Up")}
            aria-label="Like post"
          >
            <ThumbUpOffAltIcon />
          </IconButton>
          <Typography variant="body2" color="text.secondary">
            Likes: {number}
          </Typography>
        </div>
      </CardActionArea>
    </Card>
  );
}
