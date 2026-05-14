import "./ResultSummary.css";
import { reportData } from "../../data/reportData";

const ResultSummary = ({ startIndex, endIndex }) => {
  const visibleResults = reportData.summaryResults.slice(startIndex, endIndex);

  return (
    <div className="result-summary-container">
      <h3 className="table-section-title">Result / Summary</h3>
      <table className="summary-table">
        <tbody>
          {visibleResults.map((item, index) => (
            <tr key={index}>
              {/* Symbol Column */}
              <td className="symbol-col">
                {item.symbols.map((s, i) => (
                  <div key={i} className="sub-row">
                    {s || "-"}
                  </div>
                ))}
              </td>
              {/* Description Column */}
              <td className="desc-col">{item.description}</td>
              {/* Values Column */}
              <td className="value-col">
                {item.values.map((v, i) => (
                  <div key={i} className="sub-row">
                    {v}
                  </div>
                ))}
              </td>
              {/* Unit Column */}
              <td className="unit-col">{item.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResultSummary;
