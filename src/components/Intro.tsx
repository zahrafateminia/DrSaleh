 import styles from  "../components/blogs/Intro.module.css";
 

const Intro = (props:any) => {
  return (
    <div className={styles.container}>
       <div className={styles.picIntro}>
        <img src={props.picture} />
      </div>
      <div className={styles.textIntro}>

        <h1>{props.title}</h1>
        <p>{props.description}</p>
         
      </div>
     
    </div>
  );
};

export default Intro;
