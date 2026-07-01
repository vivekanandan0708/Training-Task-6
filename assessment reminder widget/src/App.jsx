import React, { useEffect, useState } from "react";
import ReminderWidget from "./components/ReminderWidget";

function App() {
  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem("assessmentReminders");
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: "React Assessment",
        date: "2026-07-05",
        enabled: true
      },
      {
        id: 2,
        title: "JavaScript Skill Test",
        date: "2026-07-10",
        enabled: true
      },
      {
        id: 3,
        title: "Frontend Interview Round",
        date: "2026-07-20",
        enabled: false
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("assessmentReminders", JSON.stringify(reminders));
  }, [reminders]);

  const toggleReminder = (id) => {
    setReminders(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, enabled: !item.enabled }
          : item
      )
    );
  };

  return (
    <div className="app">
      <h1>Assessment Reminder Dashboard</h1>
      <ReminderWidget 
        reminders={reminders}
        toggleReminder={toggleReminder}
      />
    </div>
  );
}

export default App;