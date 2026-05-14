import "./InfoTable.css";
import { reportData } from "../../data/reportData";

const InfoTable = () => {
  const { contactDetails } = reportData;

  return (
    <div className="info-table-container">
      <h3 className="table-section-title">Contact Details</h3>
      <table className="info-table">
        <tbody>
          <tr>
            <td className="label">Customer</td>
            <td className="value" colSpan="3">
              {contactDetails.customer}
            </td>
          </tr>
          <tr>
            <td className="label">Project Name</td>
            <td className="value" colSpan="3">
              {contactDetails.projectName}
            </td>
          </tr>
          <tr>
            <td className="label">Project Desc.</td>
            <td className="value" colSpan="3">
              {contactDetails.projectDesc}
            </td>
          </tr>
          <tr>
            <td className="label">End User</td>
            <td className="value" colSpan="3">
              {contactDetails.endUser}
            </td>
          </tr>
          <tr>
            <td className="label">Consultant</td>
            <td className="value" colSpan="3">
              {contactDetails.consultant}
            </td>
          </tr>
          <tr>
            <td className="label">PMC</td>
            <td className="value" colSpan="3">
              {contactDetails.pmc}
            </td>
          </tr>
          <tr>
            <td className="label">Bellows Type</td>
            <td className="value">{contactDetails.bellowsType}</td>
            <td className="label">Drawing No</td>
            <td className="value">{contactDetails.drawingNo}</td>
          </tr>
          <tr>
            <td className="label">Item No</td>
            <td className="value">{contactDetails.itemNo}</td>
            <td className="label">Calculation No</td>
            <td className="value">{contactDetails.calculationNo}</td>
          </tr>
          <tr>
            <td className="label">Bellows No</td>
            <td className="value">{contactDetails.bellowsNo}</td>
            <td className="label">Calculation By</td>
            <td className="value">{contactDetails.calculationBy}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default InfoTable;
