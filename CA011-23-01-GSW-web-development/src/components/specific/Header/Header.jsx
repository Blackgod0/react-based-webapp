import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Header = () => {
  return (
    <div
      className="text-white py-1 d-none d-sm-block"
      style={{ backgroundColor: '#161616', fontSize: '0.75rem' }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center" style={{ padding: '0px 10px 0px 25px' }}>
        <div>
          Are you ready to grow up your business?
        </div>
        <div className="d-flex align-items-center gap-3">
          <span>
            <i className="bi bi-envelope me-1" style={{ fontSize: '1.1rem' }}></i> info@example.com
          </span>
          <span>
            <i className="bi bi-telephone me-1" style={{ fontSize: '1.1rem' }}></i> Hotline: +210-9856988
          </span>
        </div>
      </div>
    </div>
  );
};

export default Header;
