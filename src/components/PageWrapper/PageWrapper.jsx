import "./PageWrapper.css";

const PageWrapper = ({ children, pageNumber, totalPages }) => {
  return (
    <div className="page-container">
      <div className="page-content">{children}</div>
      <div className="page-footer-info">
        Page {pageNumber} of {totalPages}
      </div>
    </div>
  );
};

export default PageWrapper;
