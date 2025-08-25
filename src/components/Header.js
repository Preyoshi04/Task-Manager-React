import logo from "../assets/logo.png";

const Header = () => {
  return (
    <>
      <nav className="navbar" style={{ backgroundColor: "#D4F6FF"}}>
        <div className="container-fluid">
          <div
            className="d-flex align-items-center"
            style={{ cursor: "pointer" }}
          >
            <img
              src={logo}
              alt="Logo"
              width="80"
              height="60"
              style={{
                transition: "transform 0.3s ease-in",
              }}
              className="logo"
            />
            <strong
              className="fs-3 ms-2"
              style={{
                transition: "color 0.3s ease-in-out, text-shadow 0.3s ease-in-out",
              }}
            >
              TaskNest - where all tasks are organized
            </strong>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
