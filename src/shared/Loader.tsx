// import { Loader } from 'rsuite';

// or
// import Loader from 'rsuite/Loader';

// export default instance = (
//   <div>
//     <Loader content="Loading..." />
//     <hr />
//     <Loader content="vertical Loading..." vertical />
//   </div>
// );
// ReactDOM.render(instance);

// import React from "react";
// import { Blocks } from "react-loader-spinner";

// const Loader = () => {
//   return (
//     <div style={{marginTop:"180px", width:"100%", height:"100px",
//     display:"flex", justifyContent:"center"}}>
//       <Blocks
//         visible={true}
//         height="80"
//         width="80"
//         ariaLabel="blocks-loading"
//         wrapperStyle={{}}
//         wrapperClass="blocks-wrapper"
//       />
//     </div>
//   );
// };

// export default Loader;


// import { FlipFlopLoaderComponent  } from "react-awesome-loaders"
 
// function FlipFlopLoaderComponent (props) {
//     return (
   
//         <>
//         <FlipFlopLoaderComponent  FlipFlopLoader  }
//             className={'myloader'}
//             desktopSize={'128px'}
//             mobileSize={'64px'}/>
//          </>
  
//     );
// }
// export default FlipFlopLoaderComponent; 

// import { FlipFlopLoader } from "react-awesome-loaders";
// export const FlipFlopLoaderComponent = () => {
//   return (
//     <>
//       <FlipFlopLoader desktopSize={"128px"} mobileSize={"128px"} />
//     </>
//   );
// };

 
import { useState, CSSProperties } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const override: CSSProperties = {
  display: "block",
  margin: "0 auto",
  borderColor: "#146BAD",
};

function Loader() {
  let [loading, setLoading] = useState(true);
  let [color, setColor] = useState("#ffffff");

  return (
    <div className="sweet-loading">
      <button onClick={() => setLoading(!loading)}>Toggle Loader</button>
      <input value={color} onChange={(input) => setColor(input.target.value)} placeholder="Color of the loader" />

      <ClipLoader
        color={color}
        loading={loading}
        cssOverride={override}
        size={150}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
    
}

export default Loader;