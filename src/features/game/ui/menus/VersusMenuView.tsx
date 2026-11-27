"use client";
import { gameConfig } from "@/config/config";
import {
  useGamePreferences,
  useGameServices,
} from "@/features/game/runtime/GameProvider";
import { PenSelector } from "@/features/pen/ui/PenSelector";
import { DifficultySelect } from "@/features/game/ui/controls/DifficultySelect";
import { RoundGoalSelect } from "../controls/RoundGoalSelect";
import { MenuPage } from "./MenuPage";
export function VersusMenuView() {
  const services = useGameServices();
  const { preferences, setPreferences } = useGamePreferences();
  const value = preferences.vs;
  const update = (patch: Partial<typeof value>) =>
    setPreferences({ ...preferences, vs: { ...value, ...patch } });
  return (
    <MenuPage view="vs" title="Player vs AI">
      <h3>Opponent</h3>
      <DifficultySelect
        label="Opponent difficulty"
        chips
        value={value.difficulty}
        onChange={(difficulty) => update({ difficulty })}
      />
      <RoundGoalSelect
        value={value.goal}
        defaultGoal={gameConfig.matches.versusGoal}
        onChange={(goal) => update({ goal })}
      />
      <div className="two ai-pen-columns">
        <section className="ai-pen-panel">
          <h3>Your pen</h3>
          <PenSelector
            label="Your pen"
            value={value}
            onChange={(pen) => update(pen)}
          />
        </section>
        <section className="ai-pen-panel">
          <h3>AI pen</h3>
          <PenSelector
            label="AI pen"
            value={value.aiPen}
            onChange={(aiPen) => update({ aiPen })}
          />
        </section>
      </div>
      <button
        className="mbtn primary"
        onClick={() => services.controller?.start("vs")}
      >
        Play
      </button>
    </MenuPage>
  );
}
