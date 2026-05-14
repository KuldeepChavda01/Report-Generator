import "./DesignParameters.css";
import { reportData } from "../../data/reportData";

const DesignParameters = () => {
  const { designParameters } = reportData;

  return (
    <div className="design-params-container">
      <h3 className="table-section-title">Design Parameters</h3>
      <table className="design-params-table">
        <tbody>
          <tr>
            <td className="label-col">Internal Design temperature</td>
            <td className="symbol-col">
              {designParameters.internalDesignTemp.symbol}
            </td>
            <td className="value-col">
              {designParameters.internalDesignTemp.value}
            </td>
            <td className="unit-col">
              {designParameters.internalDesignTemp.unit}
            </td>
            <td className="label-col secondary">Bellows Heat Treatment</td>
            <td className="value-col-wide">
              {designParameters.bellowsHeatTreatment}
            </td>
          </tr>
          <tr>
            <td className="label-col">Internal Design Pressure.</td>
            <td className="symbol-col">
              {designParameters.internalDesignPressure.symbol}
            </td>
            <td className="value-col">
              {designParameters.internalDesignPressure.value}
            </td>
            <td className="unit-col">
              {designParameters.internalDesignPressure.unit}
            </td>
            <td className="label-col secondary">Bellows Preset</td>
            <td className="value-col-wide">{designParameters.bellowsPreset}</td>
          </tr>
          <tr>
            <td className="label-col">Add. Fatigue Safety Factor</td>
            <td className="symbol-col"></td>
            <td className="value-col">
              {designParameters.fatigueSafetyFactor}
            </td>
            <td className="unit-col"></td>
            <td className="label-col secondary">Bellows Weld Factor</td>
            <td className="value-col-wide">
              Cwb {designParameters.bellowsWeldFactor}
            </td>
          </tr>
          <tr>
            <td className="label-col">Required Fatigue Cycles</td>
            <td className="symbol-col"></td>
            <td className="value-col">
              {designParameters.requiredFatigueCycles}
            </td>
            <td className="unit-col">Nos</td>
            <td className="label-col secondary">Collar Weld Factor</td>
            <td className="value-col-wide">
              {designParameters.collarWeldFactor} CWC
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DesignParameters;
