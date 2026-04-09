const fs = require('fs');
const path = require('path');

const qrhPath = path.join(__dirname, '../src/data/qrh_data.json');
const qrhData = JSON.parse(fs.readFileSync(qrhPath, 'utf8'));

// Only add if not present
if (!qrhData.categories.some(c => c.id === 'avionic')) {
  qrhData.categories.push({
    id: "avionic",
    label: "Avionics & Displays",
    color: "amber",
    type: "abnormal"
  });

  const newProcedures = [
    {
      id: "ids-fail",
      category_id: "avionic",
      title: "INTEGRATED DISPLAY SYSTEM FAILURE",
      condition: "EDU Blank or unusable.",
      steps: [
        { num: "1.", instruction: "Healthy EDU", action: "CHECK SET TO REVERSIONARY MODE" },
        { num: "2.", instruction: "ON/OFF switch on affected EDU", action: "OFF" },
        { note: "Proceed with flight and correct trouble before next flight." }
      ]
    },
    {
      id: "helipilot-fail",
      category_id: "avionic",
      title: "HELIPILOT MALFUNCTION",
      condition: "Repeated disturbances during pitch, roll, or yaw helipilot operation.",
      steps: [
        { num: "1.", instruction: "Cyclic and collective", action: "HANDS ON" },
        { num: "2.", instruction: "Maximum Airspeed", action: "REDUCE BELOW 120 KIAS" },
        { num: "3.", instruction: "Maximum Rate of Climb", action: "500 FT/MIN" },
        { note: "Identify affected axis and disengage failed SAS." }
      ]
    },
    {
      id: "autotrim-fail",
      category_id: "avionic",
      title: "AUTOTRIM MALFUNCTION",
      condition: "Undesirable cyclic stick motion.",
      steps: [
        { num: "1.", instruction: "AUTOTRIM switch", action: "OFF" },
        { note: "Maintain attitude control manually." }
      ]
    }
  ];

  qrhData.procedures.push(...newProcedures);

  fs.writeFileSync(qrhPath, JSON.stringify(qrhData, null, 2));
  console.log("QRH expandido exitosamente.");
} else {
  console.log("Ya estaba expandido.");
}
