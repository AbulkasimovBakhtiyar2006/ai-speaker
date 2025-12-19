"use client";

import { Minus, Plus, Users } from "lucide-react";

interface TeamScore {
  name: string;
  score: number;
  color: string;
}

interface TeamScoreBoardProps {
  teams: [TeamScore, TeamScore];
  onScoreChange: (teamIndex: 0 | 1, delta: number) => void;
}

export default function TeamScoreBoard({ teams, onScoreChange }: TeamScoreBoardProps) {
  return (
    <div className="grid grid-cols-2 gap-4 w-full max-w-md">
      {teams.map((team, index) => (
        <div
          key={team.name}
          className="glass-card rounded-xl p-4 flex flex-col items-center space-y-3"
        >
          {/* Team header */}
          <div className="flex items-center space-x-2">
            <Users className={`w-5 h-5 ${team.color}`} />
            <span className={`font-bold text-lg ${team.color}`}>{team.name}</span>
          </div>

          {/* Score display */}
          <div
            className={`text-5xl font-bold tabular-nums ${team.color} drop-shadow-lg`}
          >
            {team.score}
          </div>

          {/* Score controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onScoreChange(index as 0 | 1, -1)}
              className="score-btn score-btn-minus"
              aria-label={`${team.name} ұпайын азайту`}
            >
              <Minus className="w-5 h-5" />
            </button>
            <button
              onClick={() => onScoreChange(index as 0 | 1, 1)}
              className="score-btn score-btn-plus"
              aria-label={`${team.name} ұпайын көбейту`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
