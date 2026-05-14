import "./Dimensions.css";
import { reportData } from "../../data/reportData";

const Dimensions = () => {
  return (
    <div className="dimensions-container">
      <h3 className="table-section-title">Dimensions</h3>
      <table className="dimensions-table">
        <tbody>
          {reportData.dimensions.map((row, index) => (
            <tr key={index}>
              {/* Left Column Set */}
              <td className="label-col">{row.label}</td>
              <td className="symbol-col">{row.symbol}</td>
              <td className="value-col">{row.value}</td>
              <td className="unit-col">{row.unit}</td>

              {/* Right Column Set */}
              <td className="label-col">{row.pairLabel}</td>
              <td className="symbol-col">{row.pairSymbol}</td>
              <td className="value-col">{row.pairValue}</td>
              <td className="unit-col">{row.pairUnit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dimensions;
