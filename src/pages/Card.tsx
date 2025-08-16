import React from 'react';
import styles from '../pages/Card.module.css';
import { Link } from 'react-router-dom';

const Card = (props:any) => {
    return (
        
            <div className={styles.container}>
            
            <img className={styles.img} src={props.pic}/>
           
             
             
                <h5 className={styles.descript}>{props.descrip}</h5>
            
           
            
        </div>
    );
};

export default Card;