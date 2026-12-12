import loja from "./loja.json";
export const contacts = ["5592981100033"];
export { loja };
export const days = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];
export const weekly = Object.values(loja.horarios);
export const hasSchedule = weekly.some((x) => x.trim());
export function status(
  now = new Date(),
  times = weekly,
  exceptions: Record<string, string> = loja.excecoes,
) {
  const [date, time] = now
    .toLocaleString("sv-SE", { timeZone: "America/Manaus", hourCycle: "h23" })
    .split(" ");
  const i = new Date(date + "T12:00:00Z").getUTCDay();
  const hours = exceptions[date] ?? times[i];
  if (!hours) return "";
  if (hours.toLowerCase() === "fechado") return "Fechado";
  const shifts = hours.split(",").map((s) =>
    s
      .trim()
      .split("-")
      .map((h) => h.trim()),
  );
  if (
    shifts.some(
      (pair) =>
        pair.length !== 2 ||
        pair.some((h) => !/^([01]\d|2[0-3]):[0-5]\d$/.test(h)),
    )
  )
    return "";
  return shifts.some(([a, b]) => time >= a && time < b)
    ? "Aberto agora"
    : "Fechado";
}
