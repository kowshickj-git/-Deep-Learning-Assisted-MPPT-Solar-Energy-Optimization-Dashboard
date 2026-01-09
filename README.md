# Solar MPPT Dashboard - IEEE Academic Project

## Optimization of Solar Energy Conversion Using Deep Learning-Assisted MPPT and Hybrid Multilevel Inverter Architecture

### 📋 Project Information
- **Domain:** Hybrid (AI + Power Electronics + Embedded Systems)
- **Type:** Final Year Academic Project
- **Year:** 2025

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation & Running

1. **Extract the project** (if transferred via ZIP)
2. **Open terminal** in the project folder
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the dashboard:**
   ```bash
   npm start
   ```
5. **Open browser** at `http://localhost:3000`

---

## 📁 Project Structure

```
dashboard/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Layout.js
│   │   ├── Sidebar.js
│   │   ├── Header.js
│   │   ├── Card.js
│   │   ├── KPICard.js
│   │   ├── DataTable.js
│   │   └── ArchitectureBlock.js
│   ├── pages/              # Dashboard pages (IEEE-mapped)
│   │   ├── Overview.js
│   │   ├── Problem.js
│   │   ├── Objectives.js
│   │   ├── SystemOverview.js
│   │   ├── Architecture.js
│   │   ├── Methodology.js
│   │   ├── Algorithm.js
│   │   ├── Hardware.js
│   │   ├── Results.js
│   │   ├── Comparison.js
│   │   ├── Statistics.js
│   │   ├── IEEEMapping.js
│   │   └── Conclusion.js
│   ├── data/
│   │   └── projectData.js  # All IEEE paper data
│   ├── styles/
│   │   └── index.css       # Academic styling
│   ├── App.js              # Main application
│   └── index.js            # Entry point
├── package.json            # Dependencies
└── README.md               # This file
```

---

## 📊 Dashboard Features

### Pages (IEEE Section Mapped)
1. **Overview** - Project summary & KPIs
2. **Problem Statement** - Research motivation
3. **Objectives** - Goals & contributions
4. **System Overview** - High-level architecture
5. **Architecture** - Detailed block diagram
6. **Methodology** - Working principle
7. **Algorithm** - DL-MPPT, Boost, MLI control
8. **Hardware** - Component specifications
9. **Results** - Performance graphs & data
10. **Comparison** - Proposed vs conventional
11. **Statistics** - Statistical analysis
12. **IEEE Mapping** - Section traceability
13. **Conclusion** - Summary & future work

### Key Metrics Displayed
- MPPT Tracking Time: ~35ms
- Overall Efficiency: 98.6%
- THD: <3%
- Power Improvement: 15-20%

---

## 🔄 Transfer Instructions

### To transfer this project to another laptop:

1. **Copy the entire `dashboard` folder**
2. **On target laptop:**
   - Ensure Node.js is installed
   - Open terminal in project folder
   - Run `npm install`
   - Run `npm start`

### ZIP Transfer:
1. Compress entire `dashboard` folder
2. Name: `Solar_MPPT_Dashboard_Final.zip`
3. Transfer via USB/Drive/Email
4. Extract and follow installation steps

---

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **CSS3** - Custom academic styling

---

## 📄 IEEE Paper Reference

**Title:** Optimization of Solar Energy Conversion Using Deep Learning-Assisted MPPT and Hybrid Multilevel Inverter Architecture

All dashboard content is directly traceable to the IEEE paper sections.

---

## ✅ Examiner Notes

- Dashboard is a visualization of IEEE paper content
- No new claims are introduced
- Results are reproduced without alteration
- 100% section coverage maintained

---

## 📞 Support

For any issues during demo/viva:
1. Ensure Node.js is properly installed
2. Delete `node_modules` and run `npm install` again
3. Check if port 3000 is available
4. Try `npm start` with a different port: `set PORT=3001 && npm start`

---

**Project Status:** ✅ Complete & Examiner Ready
