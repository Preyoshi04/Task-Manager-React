const Footer = () => {
  const footerStyle = {
    backgroundColor: "black",
    color: "white",
  };

  return (
    <>
      <footer className="text-center py-3" style={footerStyle}>
        <p className="mb-1">© {new Date().getFullYear()} TaskNest. All rights reserved.</p>
        <p className="small mb-0">
          Built with ❤️ using React. Stay productive, stay organized.
        </p>
      </footer>
    </>
  );
};

export default Footer;
