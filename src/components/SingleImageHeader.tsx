import authBg from './Kate1.jpg';
interface SingleImageHeaderProps {
  content: string;
}

const SingleImageHeader: React.FC<SingleImageHeaderProps> = ({ content }) => {
  return (
    <div className="container-fluid " 
    style={{backgroundImage: "url(" + authBg + ")", 
   backgroundRepeat: 'no-repeat', width: '100vw',  }} 
    >
      <div className="container text-center py-5" style={{ maxWidth: 900 }}>
        <h3
          className="text-white display-3 mb-4 wow fadeInDown"
          data-wow-delay="0.1s"
        >
          {content}
        </h3>
        <ol
          className=" justify-content-center mb-0 wow fadeInDown"
          data-wow-delay="0.3s"
        ></ol>
      </div>
    </div>
  );
};

export default SingleImageHeader;
