import "./ReportHeader.css";
import { reportData } from "../../data/reportData";

const ReportHeader = () => {
  const { header } = reportData;

  return (
    <header className="report-header">
      <div className="header-title-section">
        <h2 className="report-main-title">{header.reportTitle}</h2>
      </div>

      <div className="header-logo-section">
        <div className="logo-container">
          <img src="/logo.png" alt="Logo" className="header-logo-image" />
          <div className="logo-text">
            <span className="logo-brand">RATNAFLEX</span>
            <span className="logo-legal">Engineering Pvt. Ltd.</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ReportHeader;
