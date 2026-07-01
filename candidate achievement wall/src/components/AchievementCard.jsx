import React from "react";

function AchievementCard({ achievement }) {
  return (
    <div className="card">
      <div className="icon">{achievement.icon}</div>

      <div>
        <h2>{achievement.title}</h2>
        <span className="type">{achievement.type}</span>

        <p>{achievement.description}</p>

        <div className="date">
          Completed: {achievement.date}
        </div>
      </div>
    </div>
  );
}

export default AchievementCard;