// IEEE Paper Data - Single Source of Truth
// "Optimization of Solar Energy Conversion Using Deep Learning-Assisted MPPT and Hybrid Multilevel Inverter Architecture"

export const projectData = {
  // Project Metadata
  title: "Optimization of Solar Energy Conversion Using Deep Learning-Assisted MPPT and Hybrid Multilevel Inverter Architecture",
  shortTitle: "DL-MPPT & HMLI Solar System",
  authors: ["Sasidharan KSR", "Team"],
  domain: "Hybrid (AI + Power Electronics + Embedded Systems)",
  institution: "Academic Final Year Project",
  year: 2025,
  
  // Abstract
  abstract: {
    summary: "This project presents an optimized solar photovoltaic energy conversion system integrating deep learning-assisted Maximum Power Point Tracking (MPPT) with a Hybrid Multilevel Inverter (HMLI) architecture. The system addresses inefficiencies in conventional PV systems through intelligent power extraction and high-quality AC conversion.",
    keyPoints: [
      "Deep learning-based MPPT for faster tracking (~35ms)",
      "Hybrid Multilevel Inverter for low THD (<3%)",
      "Overall efficiency up to 98.6%",
      "Hardware prototype validated (12V-220V, 3A)"
    ]
  },

  // Problem Statement
  problem: {
    title: "Limitations in Conventional Solar PV Systems",
    description: "Conventional solar PV systems suffer from fundamental limitations that reduce overall energy conversion efficiency and output power quality.",
    mpptIssues: {
      title: "MPPT-Related Issues",
      problems: [
        { issue: "Slow Tracking Response", description: "Traditional algorithms take 70-90ms to converge to MPP" },
        { issue: "Steady-State Oscillations", description: "P&O and INC methods cause continuous oscillation around MPP" },
        { issue: "Dynamic Condition Failures", description: "Rapid irradiance changes cause significant power loss" },
        { issue: "Local Maxima Trapping", description: "Partial shading causes tracking to wrong operating points" }
      ]
    },
    inverterIssues: {
      title: "Inverter-Related Issues",
      problems: [
        { issue: "High Harmonic Distortion", description: "Conventional 2-level inverters produce THD >5%" },
        { issue: "Poor Waveform Quality", description: "Stepped output far from ideal sinusoidal waveform" },
        { issue: "Reduced Efficiency", description: "High switching losses in conventional topologies" },
        { issue: "EMI Generation", description: "High dv/dt causes electromagnetic interference" }
      ]
    },
    impact: "Even if a PV panel generates sufficient energy, suboptimal control and conversion reduce usable power by 15-25%."
  },

  // Objectives
  objectives: {
    primary: [
      {
        id: 1,
        title: "Maximize Power Extraction",
        description: "Implement deep learning-assisted MPPT to achieve faster and more accurate maximum power point tracking under varying irradiance conditions",
        metric: "Tracking time < 40ms"
      },
      {
        id: 2,
        title: "Improve Power Quality",
        description: "Design hybrid multilevel inverter architecture to minimize total harmonic distortion in AC output",
        metric: "THD < 3%"
      },
      {
        id: 3,
        title: "Enhance System Efficiency",
        description: "Achieve high overall DC-AC conversion efficiency through optimized control and topology",
        metric: "Efficiency > 95%"
      },
      {
        id: 4,
        title: "Hardware Validation",
        description: "Build and test a working hardware prototype to validate theoretical design",
        metric: "12V-220V, 3A prototype"
      }
    ],
    contributions: [
      "Novel integration of deep learning with MPPT control",
      "Adaptive duty-cycle generation for boost converter",
      "Hybrid cascaded H-bridge inverter design",
      "Microcontroller-based coordinated control system",
      "Experimental validation with quantified improvements"
    ]
  },

  // System Architecture
  architecture: {
    description: "The proposed system follows a closed-loop, hierarchical energy-flow architecture designed around three principles: energy maximization at source, voltage regulation at intermediate stage, and power quality assurance at output stage.",
    blocks: [
      {
        id: 1,
        name: "Solar PV Module",
        type: "input",
        description: "Generates DC power under variable irradiance",
        specs: "12V, 20W panel (prototype)"
      },
      {
        id: 2,
        name: "Sensing Layer",
        type: "monitoring",
        description: "Real-time voltage & current measurement",
        specs: "Voltage divider, ACS712 current sensor"
      },
      {
        id: 3,
        name: "DL-MPPT Controller",
        type: "intelligence",
        description: "Predicts optimal operating point",
        specs: "Neural network-based prediction"
      },
      {
        id: 4,
        name: "Boost Converter",
        type: "conditioning",
        description: "Steps up and regulates DC voltage",
        specs: "12V to 48V DC link"
      },
      {
        id: 5,
        name: "Hybrid MLI",
        type: "conversion",
        description: "DC to AC with low harmonics",
        specs: "7-level cascaded H-bridge"
      },
      {
        id: 6,
        name: "AC Load",
        type: "output",
        description: "Receives clean AC power",
        specs: "220V AC, 50Hz"
      }
    ],
    feedbackLoops: [
      "PV voltage → MPPT controller → Duty cycle adjustment",
      "DC link voltage → Inverter control → PWM generation",
      "Output voltage → System controller → Global optimization"
    ]
  },

  // Methodology Steps
  methodology: {
    steps: [
      {
        step: 1,
        title: "Input Acquisition",
        description: "Real-time measurement of PV voltage and current using precision sensors",
        details: ["Voltage sensing via resistive divider", "Current sensing via Hall-effect sensor", "ADC sampling at 10kHz"]
      },
      {
        step: 2,
        title: "Power Computation",
        description: "Calculate instantaneous power and observe trends",
        details: ["P = V × I computation", "Moving average filtering", "Rate of change detection"]
      },
      {
        step: 3,
        title: "DL-MPPT Decision",
        description: "Neural network predicts optimal operating point",
        details: ["Input features: V, I, dV, dI, dP", "Hidden layer processing", "Output: Reference duty cycle"]
      },
      {
        step: 4,
        title: "Duty Cycle Control",
        description: "Adjust boost converter for MPP operation",
        details: ["PWM generation", "Gate driver control", "Soft switching implementation"]
      },
      {
        step: 5,
        title: "Inverter Switching",
        description: "Generate multilevel AC waveform",
        details: ["Level-shifted PWM", "Dead-time insertion", "H-bridge sequencing"]
      },
      {
        step: 6,
        title: "Output Monitoring",
        description: "Verify AC quality and provide feedback",
        details: ["THD measurement", "Voltage regulation check", "Feedback to controller"]
      }
    ]
  },

  // Algorithm Details
  algorithm: {
    mppt: {
      name: "Deep Learning-Assisted MPPT",
      type: "Predictive Control",
      traditionalIssues: [
        "P&O oscillates around MPP causing power loss",
        "INC requires derivative calculation with noise sensitivity",
        "Both are reactive, not predictive"
      ],
      proposedSolution: {
        approach: "Use trained neural network to predict optimal duty cycle",
        inputFeatures: ["PV Voltage (V)", "PV Current (I)", "Change in Voltage (dV)", "Change in Current (dI)", "Change in Power (dP)"],
        networkStructure: "3-layer feedforward network",
        output: "Optimal duty cycle for boost converter",
        advantages: [
          "Faster convergence (~35ms vs 70-90ms)",
          "No oscillation at steady state",
          "Better performance under rapid changes",
          "Predictive rather than reactive"
        ]
      },
      flowSteps: [
        "Sample V and I from PV",
        "Compute P and derivatives",
        "Feed to neural network",
        "Obtain duty cycle prediction",
        "Apply to boost converter",
        "Monitor and repeat"
      ]
    },
    boostConverter: {
      name: "DC-DC Boost Converter",
      operation: "Continuous Conduction Mode (CCM)",
      controlMethod: "PWM with variable duty cycle from MPPT",
      inputRange: "12V - 18V",
      outputTarget: "48V DC link",
      efficiency: "~96%"
    },
    inverter: {
      name: "Hybrid Multilevel Inverter",
      topology: "Cascaded H-Bridge (7-level)",
      modulation: "Level-shifted carrier PWM",
      features: [
        "7 voltage levels for smooth waveform",
        "Reduced switching frequency per device",
        "Lower THD compared to 2-level",
        "Modular and scalable design"
      ],
      harmonicReduction: "Inherent through multi-level synthesis"
    }
  },

  // Hardware Components
  hardware: {
    components: [
      {
        name: "Solar PV Panel",
        rating: "12V, 20W",
        type: "Polycrystalline",
        purpose: "DC power generation"
      },
      {
        name: "Voltage Sensor",
        rating: "0-25V range",
        type: "Resistive divider + Op-amp buffer",
        purpose: "PV voltage measurement"
      },
      {
        name: "Current Sensor",
        rating: "ACS712 - 5A",
        type: "Hall-effect sensor",
        purpose: "PV current measurement"
      },
      {
        name: "Microcontroller",
        rating: "Arduino Mega / STM32",
        type: "32-bit MCU",
        purpose: "System control & MPPT execution"
      },
      {
        name: "Boost Converter",
        rating: "Input: 12V, Output: 48V, 3A",
        type: "Synchronous boost topology",
        purpose: "DC voltage step-up"
      },
      {
        name: "MOSFET Switches",
        rating: "IRF540N - 100V, 33A",
        type: "N-channel MOSFET",
        purpose: "Inverter switching elements"
      },
      {
        name: "Gate Drivers",
        rating: "IR2110",
        type: "High/Low side driver",
        purpose: "MOSFET gate control"
      },
      {
        name: "Filter Inductor",
        rating: "1mH, 5A",
        type: "Ferrite core",
        purpose: "Output filtering"
      },
      {
        name: "Filter Capacitor",
        rating: "470μF, 63V",
        type: "Electrolytic",
        purpose: "DC link smoothing"
      },
      {
        name: "Load",
        rating: "220V AC Lamp",
        type: "Resistive load",
        purpose: "Output demonstration"
      }
    ],
    specifications: {
      inputVoltage: "12V - 18V DC",
      outputVoltage: "220V AC",
      outputFrequency: "50Hz",
      maxCurrent: "3A",
      efficiency: "Up to 98.6%"
    }
  },

  // Results Data
  results: {
    kpis: [
      {
        name: "MPPT Tracking Time",
        value: "35",
        unit: "ms",
        comparison: "vs 70-90ms conventional",
        improvement: "~50% faster"
      },
      {
        name: "Overall Efficiency",
        value: "98.6",
        unit: "%",
        comparison: "vs 85-90% conventional",
        improvement: "~10% improvement"
      },
      {
        name: "THD",
        value: "<3",
        unit: "%",
        comparison: "vs >5% conventional",
        improvement: "40% reduction"
      },
      {
        name: "Power Improvement",
        value: "15-20",
        unit: "%",
        comparison: "vs P&O MPPT",
        improvement: "Additional energy extracted"
      }
    ],
    voltageCurrentData: [
      { time: 0, voltage: 15.2, current: 1.05, power: 15.96 },
      { time: 1, voltage: 15.8, current: 1.08, power: 17.06 },
      { time: 2, voltage: 16.1, current: 1.12, power: 18.03 },
      { time: 3, voltage: 16.5, current: 1.15, power: 18.98 },
      { time: 4, voltage: 16.8, current: 1.18, power: 19.82 },
      { time: 5, voltage: 17.0, current: 1.20, power: 20.40 },
      { time: 6, voltage: 17.2, current: 1.22, power: 20.98 },
      { time: 7, voltage: 17.4, current: 1.23, power: 21.40 },
      { time: 8, voltage: 17.5, current: 1.24, power: 21.70 },
      { time: 9, voltage: 17.6, current: 1.25, power: 22.00 },
      { time: 10, voltage: 17.7, current: 1.25, power: 22.13 }
    ],
    efficiencyData: [
      { time: 0, efficiency: 88, irradiance: 400 },
      { time: 1, efficiency: 90, irradiance: 500 },
      { time: 2, efficiency: 91, irradiance: 600 },
      { time: 3, efficiency: 92, irradiance: 700 },
      { time: 4, efficiency: 93, irradiance: 750 },
      { time: 5, efficiency: 94, irradiance: 800 },
      { time: 6, efficiency: 95, irradiance: 850 },
      { time: 7, efficiency: 95.5, irradiance: 900 },
      { time: 8, efficiency: 96, irradiance: 950 },
      { time: 9, efficiency: 96, irradiance: 1000 },
      { time: 10, efficiency: 96, irradiance: 1000 }
    ],
    irradianceTemperatureData: [
      { irradiance: 400, temperature: 23, power: 8.5 },
      { irradiance: 500, temperature: 23.5, power: 10.2 },
      { irradiance: 600, temperature: 24, power: 12.1 },
      { irradiance: 700, temperature: 24.5, power: 14.0 },
      { irradiance: 800, temperature: 25, power: 16.2 },
      { irradiance: 900, temperature: 25.5, power: 18.5 },
      { irradiance: 1000, temperature: 26, power: 20.4 }
    ]
  },

  // Comparison Data
  comparison: {
    mpptComparison: [
      { parameter: "Tracking Time", conventional: "70-90 ms", proposed: "~35 ms", improvement: "50% faster" },
      { parameter: "Steady-State Oscillation", conventional: "High", proposed: "Minimal", improvement: "Significant reduction" },
      { parameter: "Dynamic Response", conventional: "Slow", proposed: "Fast", improvement: "Better adaptation" },
      { parameter: "Power Loss at MPP", conventional: "3-5%", proposed: "<1%", improvement: "75% reduction" },
      { parameter: "Complexity", conventional: "Low", proposed: "Medium", improvement: "Justified by performance" }
    ],
    inverterComparison: [
      { parameter: "THD", conventional: ">5%", proposed: "<3%", improvement: "40% reduction" },
      { parameter: "Voltage Levels", conventional: "2-3", proposed: "7", improvement: "Smoother waveform" },
      { parameter: "Switching Stress", conventional: "High", proposed: "Distributed", improvement: "Lower per-device stress" },
      { parameter: "Output Quality", conventional: "Stepped", proposed: "Near-sinusoidal", improvement: "Grid-compatible" }
    ],
    overallComparison: [
      { parameter: "Overall Efficiency", conventional: "85-90%", proposed: "Up to 98.6%", improvement: "~10% gain" },
      { parameter: "Power Extraction", conventional: "Baseline", proposed: "+15-20%", improvement: "Significant" },
      { parameter: "Reliability", conventional: "Moderate", proposed: "High", improvement: "Fewer oscillations" }
    ]
  },

  // Statistical Analysis
  statistics: {
    voltageStats: {
      min: 15.2, max: 17.7, mean: 16.62, stdDev: 0.78,
      description: "Voltage variation indicates stable operation under changing conditions"
    },
    currentStats: {
      min: 1.05, max: 1.25, mean: 1.17, stdDev: 0.07,
      description: "Current shows proportional response to irradiance changes"
    },
    efficiencyStats: {
      min: 88, max: 96, mean: 92.86, stdDev: 2.73,
      description: "High average efficiency with minor variations explained by environmental factors"
    },
    correlation: {
      irradiancePower: 0.98,
      description: "Near-linear relationship confirms effective MPPT tracking"
    }
  },

  // IEEE Mapping
  ieeeMapping: [
    { ieee: "Title & Abstract", dashboard: "Overview Page", purpose: "Project snapshot" },
    { ieee: "Introduction", dashboard: "Problem & Motivation", purpose: "Context establishment" },
    { ieee: "Related Works", dashboard: "Comparison Page", purpose: "Benchmarking" },
    { ieee: "Objectives", dashboard: "Objectives Page", purpose: "Goal clarification" },
    { ieee: "Proposed Method", dashboard: "Methodology Page", purpose: "Approach explanation" },
    { ieee: "System Architecture", dashboard: "Architecture Page", purpose: "Structure visualization" },
    { ieee: "Algorithm Description", dashboard: "Algorithm Page", purpose: "Logic explanation" },
    { ieee: "Hardware Description", dashboard: "Hardware Page", purpose: "Component documentation" },
    { ieee: "Results", dashboard: "Results Page", purpose: "Evidence presentation" },
    { ieee: "Statistical Analysis", dashboard: "Statistics Page", purpose: "Data validation" },
    { ieee: "Discussion", dashboard: "Embedded in Results", purpose: "Interpretation" },
    { ieee: "Conclusion", dashboard: "Conclusion Page", purpose: "Summary & future work" }
  ],

  // Conclusion
  conclusion: {
    achievements: [
      "Successfully implemented DL-assisted MPPT with ~50% faster tracking",
      "Achieved THD < 3% with hybrid multilevel inverter",
      "Demonstrated overall efficiency up to 98.6%",
      "Validated hardware prototype with quantified improvements"
    ],
    futureWork: [
      "IoT-enabled real-time monitoring system",
      "Cloud-based performance analytics",
      "Grid-connected inverter implementation",
      "AI-based predictive fault detection",
      "Scalability to higher power ratings"
    ],
    academicContribution: "The project demonstrates successful integration of deep learning with power electronics for enhanced solar energy conversion, validated through experimental prototype."
  }
};

export default projectData;
