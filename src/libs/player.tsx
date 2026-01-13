import { t } from "../i18n";

export type Preference = "left" | "right" | "unicorn" | "";

export type PlayerType = {
  id: string;
  name: string;
  preference: Preference;
};

type PlayerProps = {
  player: PlayerType;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<PlayerType>) => void;
  isIncomplete?: boolean;
};

export function Player({ player, onDelete, onUpdate, isIncomplete }: PlayerProps) {
  const inputHighlight = isIncomplete
    ? "border-amber-200 bg-amber-50/60"
    : "border-slate-200 bg-white";
  return (
    <div className="group flex flex-col gap-1.5 rounded-md border border-slate-200 bg-white/85 p-1.5 shadow-sm backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
          {t("playerNameLabel")}
        </label>
        <input
          type="text"
          value={player.name}
          onChange={(e) => onUpdate(player.id, { name: e.target.value })}
          className={`w-full rounded-md border px-2 py-1 text-[13px] text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 ${inputHighlight}`}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
          {t("courtSideLabel")}
        </label>
        <select
          value={player.preference}
          onChange={(e) =>
            onUpdate(player.id, {
              preference: e.target.value as Preference,
            })
          }
          className={`w-full rounded-md border px-2 py-1 text-[13px] text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 ${inputHighlight}`}
        >
          <option value="">{t("chooseSideOption")}</option>
          <option value="left">{t("sideLeft")}</option>
          <option value="right">{t("sideRight")}</option>
          <option value="unicorn">{t("sideUnicorn")}</option>
        </select>
      </div>
      <button
        onClick={() => onDelete(player.id)}
        className="rounded-md border border-red-200 bg-red-500/90 px-2 py-1 text-[11px] font-semibold text-white shadow-sm transition duration-200 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
      >
        {t("removePlayerButton")}
      </button>
    </div>
  );
}
