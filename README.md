# EJMA 10th Edition Report Generator

A specialized React-based web application developed for **Ratnaflex Engineering Pvt. Ltd.** to generate professional, high-fidelity engineering reports for bellows design according to **EJMA (Expansion Joint Manufacturers Association) 10th Edition** standards.

## 📂 Project Structure

The project is organized to separate technical data from UI logic, ensuring a maintainable and scalable codebase:

```text
REPORT-GENERATOR/
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── images/
│   │   └── demo.pdf          <-- Final output example (Ctrl + P)
│   ├── components/
│   │   ├── DesignParameters/
│   │   ├── Dimensions/
│   │   ├── InfoTable/
│   │   ├── Materials/
│   │   ├── PageWrapper/
│   │   ├── ReportHeader/
│   │   ├── ResultSummary/
│   │   └── ThermalMovement/
│   ├── data/
│   │   └── reportData.jsx     <-- Centralized technical values
│   ├── styles/
│   │   ├── print.css         <-- Print-specific formatting
│   │   └── variables.css
│   ├── App.jsx               <-- Main assembly
│   ├── main.jsx
│   └── index.css
├── .gitignore
└── package.json

```

## 🚀 Overview

This tool automates the creation of engineering reports by formatting complex data into a print-ready, multi-page layout.

### How to Generate the Report

The application is designed to be converted into a document directly via the browser:

1. Open the application in your browser.
2. Press **`Ctrl + P`** (or `Cmd + P` on Mac).
3. Set the destination to **"Save as PDF"**.
4. The file **`demo.pdf`** in the `src/assets/` folder serves as a reference for the expected high-quality output.

## ✨ Key Features

- **Print-Ready UI**: Designed with a 1:1 visual match to official engineering documentation used in the industry.
- **Modular Component Design**: Individual sections like `DesignParameters`, `ThermalMovement`, and `Materials` are isolated for easy updates.
- **Centralized Data Management**: All technical parameters are managed within `reportData.jsx`, allowing for instant global updates across the entire report.
- **Multi-Page Support**: Uses a `PageWrapper` component to standardize headers, footers, and page numbers across the document.

## 🛠️ Installation

1. **Clone the repository**:

```bash
git clone https://github.com/KuldeepChavda01/Report-Generator

```

2. **Install dependencies**:

```bash
npm install

```

3. **Start the development server**:

```bash
npm run dev

```

## 📊 Report Sections

The generator covers all essential EJMA report criteria:

- **Contact Details**: Customer info and project descriptions.
- **Design Parameters**: Pressure, temperature, and fatigue safety factors.
- **Thermal Movement**: Detailed conditions for Axial, Lateral, and Angular movements.
- **Dimensions & Materials**: Specific bellows geometry and material grades (e.g., Inconel 625).
- **Result / Summary**: Complete stress analysis results (S1 through S6) and allowable cycles.

---

**Developed for Ratnaflex Engineering Pvt. Ltd.**
