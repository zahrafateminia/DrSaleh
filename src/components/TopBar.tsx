const TopBar = () => {
 
   
    return (
    <div className="container-fluid   bg-dark px-5 d-none d-lg-block">
      <div
        className="row gx-0 align-items-center"
        style={{
          direction: "ltr",
          height: "43px",
        }}
      >
        <div className="col-lg-8 text-center text-lg-start mb-lg-0">
          <div className="d-flex flex-wrap">
          
          </div>
        </div>
        <div className="col-lg-4 text-center text-lg-end">
          <div className="d-flex align-items-center justify-content-end">
            <a
              className="btn btn-light btn-square border rounded-circle nav-fill me-3"
              href="https://t.me/@NaseriSaleh"
            >
              <i className="fab fa-telegram" />
            </a>
            <a
              className="btn btn-light btn-square border rounded-circle nav-fill me-3"
              href="https://www.instagram.com/drsalehnaseri/"
            >
              <i className="fab fa-instagram" />
            </a>
            <a
              className="btn btn-light btn-square border rounded-circle nav-fill me-0"
              href="https://wa.me/+989368848083">  
               <i className="fab fa-whatsapp" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TopBar;
