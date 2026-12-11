// Ativar apenas contatos testados e horários confirmados, em Manaus.
export const contacts = ["5592981100033"];
type Hours = [string, string] | null;
const weekly: Record<number, Hours> = {};
const exceptions: Record<string, Hours> = {};
export function status() {
  const now = new Date().toLocaleString("sv-SE", {
    timeZone: "America/Manaus",
  });
  const [date, time] = now.split(" ");
  const day = new Date(date + "T12:00:00Z").getUTCDay();
  const hours = date in exceptions ? exceptions[date] : weekly[day];
  if (hours === undefined) return "";
  if (!hours) return "Fechado hoje";
  const [open, end] = hours;
  return (
    (time >= open && time < end ? "Aberto agora" : "Fechado agora") +
    " · Hoje das " +
    open +
    " às " +
    end
  );
}
