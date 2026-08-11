export const getTodayString = () => new Date().toISOString().split("T")[0];

export const generateDays = (pastDays: number, futureDays: number) => {
  const days = [];
  const today = new Date();
  for (let i = -pastDays; i <= futureDays; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      dateStr: d.toISOString().split("T")[0],
      dayName: d
        .toLocaleDateString("pt-BR", { weekday: "short" })
        .charAt(0)
        .toUpperCase(),
      dayNum: d.getDate(),
    });
  }
  return days;
};
