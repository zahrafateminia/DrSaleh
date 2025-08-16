import React from 'react';

const Feauture = (props:any) => {
    return (
        <div>
             <div className="container-fluid feature py-5">
            <div className="container py-5">
                <div className="section-title mb-5 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="sub-style">
                         <p className="sub-title px-3 display-6 mb-0"> {props.whyChoose}    </p>
                    </div>
                     <p className="mb-0"> {props.category_description} </p>
                    <br/>
                    <p>زیرشاخه ها</p>

                </div>
               

            </div>
        </div>
            
        </div>
    );
};

export default Feauture;