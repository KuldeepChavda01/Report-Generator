import PageWrapper from "./components/PageWrapper/PageWrapper";
import ReportHeader from "./components/ReportHeader/ReportHeader";
import InfoTable from "./components/InfoTable/InfoTable";
import DesignParameters from "./components/DesignParameters/DesignParameters";
import ThermalMovement from "./components/ThermalMovement/ThermalMovement";
import "./App.css";
import Dimensions from "./components/Dimenions/Dimensions";
import Materials from "./components/Materials/Materials";
import ResultSummary from "./components/ResultSummary/ResultSummary";

function App() {
  return (
    <div className="app-viewport">
      <PageWrapper pageNumber={1} totalPages={2}>
        <ReportHeader />
        <InfoTable />
        <DesignParameters />
        <ThermalMovement />
        <Dimensions />
      </PageWrapper>

      <PageWrapper pageNumber={2} totalPages={2}>
        <ReportHeader />
        <Materials />
        <ResultSummary />
      </PageWrapper>
    </div>
  );
}

export default App;
