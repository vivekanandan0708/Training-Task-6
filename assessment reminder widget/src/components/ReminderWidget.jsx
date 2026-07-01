import React, { useEffect, useState } from "react";

function ReminderWidget({ reminders, toggleReminder }) {

  const calculateDays = (date) => {
    const today = new Date();
    const assessmentDate = new Date(date);
    const diff = assessmentDate - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const [, refresh] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      refresh(value => value + 1);
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="widget">
      <h2>Upcoming Assessments</h2>

      {reminders.map(item => {
        const days = calculateDays(item.date);
        const urgent = days <= 3;

        return (
          <div 
            className={`card ${urgent ? "urgent" : ""}`}
            key={item.id}
          >
            <div>
              <h3>{item.title}</h3>
              <p>Date: {item.date}</p>
              <p>
                {days > 0 
                ? `${days} days remaining`
                : "Assessment due today"}
              </p>
            </div>

            <button onClick={() => toggleReminder(item.id)}>
              {item.enabled ? "Reminder ON" : "Reminder OFF"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ReminderWidget;