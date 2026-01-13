import { useState } from "react";
import { Player, type PlayerType, type Preference } from "./libs/player";
import { t } from "./i18n";

type Court = {
  topLeft: PlayerType;
  topRight: PlayerType;
  bottomLeft: PlayerType;
  bottomRight: PlayerType;
};

const DEFAULT_PLAYERS: PlayerType[] = [
  { id: "0", name: "Magnus", preference: "left" },
  { id: "1", name: "Tomas", preference: "right" },
  { id: "2", name: "Døff", preference: "left" },
  { id: "3", name: "Kasper Fjord", preference: "unicorn" },
  { id: "4", name: "Kasper Tarp", preference: "right" },
  { id: "5", name: "Christian Palm", preference: "right" },
  { id: "6", name: "Max", preference: "unicorn" },
  { id: "7", name: "Mogens", preference: "left" },
  { id: "8", name: "Nick", preference: "right" },
  { id: "9", name: "Carsten", preference: "unicorn" },
  { id: "10", name: "Claus", preference: "right" },
  { id: "11", name: "Birger", preference: "left" },
];

function App() {
  const [players, setPlayers] = useState<PlayerType[]>(DEFAULT_PLAYERS);
  const [courts, setCourts] = useState<Court[]>([]);
  const totalPlayers = players.length;
  const leftCount = players.filter(
    (player) => player.preference === "left",
  ).length;
  const rightCount = players.filter(
    (player) => player.preference === "right",
  ).length;
  const hasMissingFields = players.some(
    (player) => player.name.trim() === "" || player.preference === "",
  );
  const hasInvalidCount = totalPlayers % 4 !== 0;
  const hasPreferenceImbalance =
    leftCount > totalPlayers / 2 || rightCount > totalPlayers / 2;
  const dominantPreference =
    leftCount > rightCount ? "left" : rightCount > leftCount ? "right" : "";
  const dominantPreferenceLabel =
    dominantPreference === "left"
      ? t("sideLeftLower")
      : dominantPreference === "right"
        ? t("sideRightLower")
        : "";
  const canGenerate =
    !hasInvalidCount && !hasPreferenceImbalance && !hasMissingFields;

  const generatePairings = () => {
    const leftPlayers = players.filter(
      (player) => player.preference === "left",
    );
    const rightPlayers = players.filter(
      (player) => player.preference === "right",
    );
    const unicornPlayers = players.filter(
      (player) => player.preference === "unicorn",
    );

    const totalCourts = totalPlayers / 4;
    const nextCourts: Court[] = [];
    const slotsPerSide = totalPlayers / 2;

    const shuffle = <T,>(items: T[]) => {
      const copy = [...items];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const shuffledUnicorns = shuffle(unicornPlayers);
    const rightNeeded = Math.max(0, slotsPerSide - rightPlayers.length);
    const leftNeeded = Math.max(0, slotsPerSide - leftPlayers.length);

    const unicornsForRight = shuffledUnicorns.slice(0, rightNeeded);
    const unicornsForLeft = shuffledUnicorns.slice(
      rightNeeded,
      rightNeeded + leftNeeded,
    );

    const shuffledRightPool = shuffle([...rightPlayers, ...unicornsForRight]);
    const shuffledLeftPool = shuffle([...leftPlayers, ...unicornsForLeft]);

    if (shuffledRightPool.length < slotsPerSide || shuffledLeftPool.length < slotsPerSide) {
      setCourts([]);
      return;
    }

    for (let i = 0; i < totalCourts; i += 1) {
      const topRight = shuffledRightPool.pop() as PlayerType;
      const bottomRight = shuffledRightPool.pop() as PlayerType;
      const topLeft = shuffledLeftPool.pop() as PlayerType;
      const bottomLeft = shuffledLeftPool.pop() as PlayerType;

      nextCourts.push({
        topLeft,
        topRight,
        bottomLeft,
        bottomRight,
      });
    }

    setCourts(nextCourts);
  };

  if (courts.length > 0) {
    return (
      <div className="min-h-screen px-4 py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <header className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700/80">
              {t("appName")}
            </p>
            <h1 className="text-xl font-semibold text-slate-900">
              {t("generatedPairingsHeading")}
            </h1>
            <p className="text-sm text-slate-600">
              {t("generatedPairingsDescription")}
            </p>
          </header>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCourts([])}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-emerald-200 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              {t("backToPlayersButton")}
            </button>
            <button
              type="button"
              onClick={generatePairings}
              className="rounded-md border border-emerald-200 bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition duration-200 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              {t("regenerateButton")}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {courts.map((court, index) => (
              <div
                key={`court-${index + 1}`}
                className="rounded-lg border border-emerald-100 bg-gradient-to-br from-emerald-50 to-emerald-100 p-2 shadow-sm"
              >
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-700/70">
                  {t("courtLabel", { number: index + 1 })}
                </div>
                <div className="relative mx-auto h-40 w-full max-w-[280px] overflow-hidden rounded-md bg-gradient-to-br from-sky-500/80 via-sky-500/70 to-sky-600/80">
                  <div className="absolute left-2 right-2 top-1/2 h-[3px] -translate-y-1/2 bg-sky-900/70" />
                  <div className="absolute left-2 right-2 top-[22.5%] h-[2px] bg-sky-100/70" />
                  <div className="absolute left-1/2 top-[22.5%] h-[27.5%] w-[2px] -translate-x-1/2 bg-sky-100/70" />
                  <div className="absolute left-2 right-2 top-[77.5%] h-[2px] bg-sky-100/70" />
                  <div className="absolute left-1/2 top-[50%] h-[27.5%] w-[2px] -translate-x-1/2 bg-sky-100/70" />
                  <div className="absolute inset-0 opacity-30 blur-[1px] [background-image:radial-gradient(#0369a1_1px,transparent_0)] [background-size:12px_12px]" />

                  <div className="absolute left-7 top-2 rounded-md bg-white/85 px-2 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                    {court.topRight.name}
                  </div>
                  <div className="absolute right-7 top-2 rounded-md bg-white/85 px-2 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                    {court.topLeft.name}
                  </div>
                  <div className="absolute left-7 bottom-2 rounded-md bg-white/85 px-2 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                    {court.bottomLeft.name}
                  </div>
                  <div className="absolute right-7 bottom-2 rounded-md bg-white/85 px-2 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                    {court.bottomRight.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen px-4 py-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <header className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700/80">
            {t("appName")}
          </p>
          <h1 className="text-xl font-semibold text-slate-900">
            {t("playerPreferencesHeading")}
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            {t("playerPreferencesDescription")}
          </p>
        </header>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!canGenerate}
            onClick={generatePairings}
            className="rounded-md border border-emerald-200 bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-200 disabled:text-slate-500"
          >
            {t("generatePairingsButton")}
          </button>
          {!canGenerate && (
            <p className="text-xs text-slate-500">
              {hasMissingFields &&
                t("errorMissingFields")}
              {!hasMissingFields &&
                hasInvalidCount &&
                t("errorInvalidCount")}
              {!hasMissingFields &&
                !hasInvalidCount &&
                hasPreferenceImbalance &&
                t("errorPreferenceImbalance", {
                  side: dominantPreferenceLabel,
                })}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setPlayers((prev) => {
                const startId =
                  prev.reduce((max, player) => {
                    const idNumber = Number(player.id);
                    return Number.isNaN(idNumber)
                      ? max
                      : Math.max(max, idNumber);
                  }, -1) + 1;
                const additions = Array.from({ length: 4 }, (_, index) => ({
                  id: String(startId + index),
                  name: "",
                  preference: "" as Preference,
                }));
                return [...prev, ...additions];
              })
            }
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-emerald-200 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          >
            {t("add4PlayersButton")}
          </button>
          <button
            type="button"
            onClick={() =>
              setPlayers((prev) => {
                const nextId =
                  prev.reduce((max, player) => {
                    const idNumber = Number(player.id);
                    return Number.isNaN(idNumber)
                      ? max
                      : Math.max(max, idNumber);
                  }, -1) + 1;
                return [
                  ...prev,
                  { id: String(nextId), name: "", preference: "" },
                ];
              })
            }
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-emerald-200 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          >
            {t("add1PlayerButton")}
          </button>
          <button
            type="button"
            onClick={() => setPlayers((prev) => prev.slice(0, -4))}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-red-200 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-200"
          >
            {t("delete4PlayersButton")}
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[...players].reverse().map((player) => (
            <Player
              key={player.id}
              player={player}
              isIncomplete={
                player.name.trim() === "" || player.preference === ""
              }
              onUpdate={(id, updates) =>
                setPlayers((prev) =>
                  prev.map((player) =>
                    player.id === id ? { ...player, ...updates } : player,
                  ),
                )
              }
              onDelete={(id) =>
                setPlayers((prev) => prev.filter((player) => player.id !== id))
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
