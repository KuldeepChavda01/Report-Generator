import "./Materials.css";
import { reportData } from "../../data/reportData";

const Materials = () => {
  const { materials } = reportData;

  return (
    <div className="materials-container">
      <h3 className="table-section-title">Material</h3>
      <table className="materials-table">
        <tbody>
          <tr>
            <td className="label-col">Bellows Element</td>
            <td className="value-col">{materials.bellowsElement}</td>
            <td className="label-col">Center Spool</td>
            <td className="value-col">{materials.centerSpool}</td>
          </tr>
          <tr>
            <td className="label-col">Collar</td>
            <td className="value-col">{materials.collar}</td>
            <td className="label-col">Bellows in Creep Range</td>
            <td className="value-col">{materials.bellowsInCreep}</td>
          </tr>
          <tr>
            <td className="label-col">Pipe End</td>
            <td className="value-col">{materials.pipeEnd}</td>
            <td className="label-col">Bellows Material Yield</td>
            <td className="value-col">
              {materials.yieldAtTemp.value} {materials.yieldAtTemp.unit}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Materials;
