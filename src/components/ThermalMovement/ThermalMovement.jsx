import "./ThermalMovement.css";
import { reportData } from "../../data/reportData";

const ThermalMovement = () => {
  const { thermalMovement } = reportData;

  return (
    <div className="thermal-movement-container">
      <h3 className="table-section-title">Thermal Movement</h3>
      <table className="thermal-table">
        <thead>
          <tr>
            <th colSpan="2"></th>
            <th colSpan="2">Condition 1</th>
            <th colSpan="2">Condition 2</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(thermalMovement).map(([key, data]) => (
            <tr key={key}>
              <td className="label-cell">{data.label}</td>
              <td className="symbol-cell">{data.symbol}</td>
              <td className="value-cell">{data.cond1Value}</td>
              <td className="desc-cell">{data.cond1Desc}</td>
              <td className="value-cell">{data.cond2Value}</td>
              <td className="desc-cell">{data.cond2Desc}</td>
              <td className="unit-cell">{data.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ThermalMovement;
