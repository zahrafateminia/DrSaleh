 
const NotFound = () => {
    return (
        <div>
            <div className="container-fluid py-5">
            <div className="container py-5 text-center">
                <div className="row justify-content-center">
                    <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
                        <i className="bi bi-exclamation-triangle display-1 text-secondary"></i>
                        <h1 className="display-1">404</h1>
                        <h1 className="mb-4">این صفحه پیدانشد</h1>
                        <p className="mb-4">
صفحه ای که شما دنبال آن میگردید یافت نشد ، لطفا به صفحه نخست بروید و بار دیدگر تلاش کنید                        </p>
                        <a className="btn btn-primary rounded-pill py-3 px-5" href="/">بازگشت به صفحه نخست</a>
                    </div>
                </div>
            </div>
        </div>
            
        </div>
    );
};

export default NotFound;