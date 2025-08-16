import styles from "../pages/Additional.module.css"
import Card from "./Card";
import Certified from "../components/img/Certified-Hand-Therapists.webp";
import Astym from '../components/img/ASTYM-1.webp';
import Splinting from "../components/img/Splinting-Custom-Orthotics-1.png";
import { Link, useLocation } from "react-router-dom"; 
import Sports from "../components/img/Sports-Rehab-1.png";

const Additional = (props:any) => {


  return (
    <div className={styles.container}>      
      <h1 className={styles.tilte}> 
دسته بندی فیزیوتراپی</h1>


<div className={styles.Additional}>
 <a href="category1"
  >
      <Card
        pic={Certified}
        descrip="
        اختلالات اسکلتی عضلانی و بیماری‌ها        "
      />
      </a>

      <a href="category4">  
      <Card
        pic={Splinting}
        descrip="
        فیزیوتراپی و پیشگیری از آسیب  "
      />
      </a>

<a href="category3">
      <Card
        pic={Astym} 
        descrip=" تکنیک های فیزیوتراپی"/>
        </a>

<a href="category2">
      <Card
        pic={Sports}
        descrip="
      ابزارها و تجهیزات فیزیوتراپی            
        "
      />
</a>
      </div>

      <div>
      </div>
    </div>
  );
};

export default Additional;
