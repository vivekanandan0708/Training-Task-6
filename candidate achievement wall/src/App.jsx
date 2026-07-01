import React, { useMemo } from "react";
import AchievementCard from "./components/AchievementCard";
import achievements from "./data/achievements";

function App() {

  const sortedAchievements = useMemo(() => {
    return [...achievements].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
  }, []);

  return (
    <div className="page">
      <div className="header">
        <h1>🏆 Candidate Achievement Wall</h1>
        <p>Track certifications, badges and assessment milestones</p>
      </div>

      <div className="achievement-grid">
        {sortedAchievements.map((item) => (
          <AchievementCard key={item.id} achievement={item} />
        ))}
      </div>
    </div>
  );
}

export default App;