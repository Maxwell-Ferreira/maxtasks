import { useRef, useEffect } from "react";
import { generateDays, getTodayString } from "../../utils/dateUtils";

interface DateCarouselProps {
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
  onVisibilityChange?: (isVisible: boolean) => void;
}

export function DateCarousel({
  selectedDate,
  onSelectDate,
  onVisibilityChange,
}: DateCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const days = generateDays(14, 30);
  const todayStr = getTodayString();

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    const container = carouselRef.current;

    const timeoutId = setTimeout(() => {
      const todayEl = document.getElementById(`day-${todayStr}`);

      if (todayEl && container) {
        // Scroll to center initially
        if (selectedDate === todayStr) {
          const scrollLeft =
            todayEl.offsetLeft -
            container.clientWidth / 2 +
            todayEl.clientWidth / 2;
          container.scrollTo({ left: scrollLeft, behavior: "smooth" });
        }

        // Setup observer
        if (onVisibilityChange) {
          observer = new IntersectionObserver(
            ([entry]) => {
              onVisibilityChange(entry.isIntersecting);
            },
            {
              root: container,
              threshold: 0.5,
            }
          );
          observer.observe(todayEl);
        }
      }
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      if (observer) observer.disconnect();
    };
  }, [todayStr, onVisibilityChange]); // Run setup mainly on mount

  // Expose a way to scroll to today externally if needed (handled in parent via a ref or by changing selectedDate and triggering a local effect)
  useEffect(() => {
    if (selectedDate === todayStr && carouselRef.current) {
      const todayEl = document.getElementById(`day-${todayStr}`);
      const container = carouselRef.current;
      if (todayEl && container) {
        const scrollLeft =
          todayEl.offsetLeft -
          container.clientWidth / 2 +
          todayEl.clientWidth / 2;
        container.scrollTo({ left: scrollLeft, behavior: "smooth" });
      }
    }
  }, [selectedDate, todayStr]);

  return (
    <div
      ref={carouselRef}
      className="flex gap-3 overflow-x-auto no-scrollbar mb-8 snap-x"
    >
      {days.map((d) => {
        const isSelected = d.dateStr === selectedDate;
        const isToday = d.dateStr === todayStr;
        return (
          <div
            key={d.dateStr}
            id={`day-${d.dateStr}`}
            onClick={() => onSelectDate(d.dateStr)}
            className={`snap-center shrink-0 flex flex-col items-center justify-center w-12 h-14 rounded-xl cursor-pointer transition-all ${
              isSelected
                ? "bg-indigo-600 shadow-lg shadow-indigo-600/30"
                : "bg-gray-800 border border-gray-700/50 hover:bg-gray-700"
            }`}
          >
            <span
              className={`text-[10px] font-medium ${
                isSelected ? "text-indigo-100" : "text-gray-400"
              }`}
            >
              {isToday ? "HOJE" : d.dayName}
            </span>
            <span
              className={`text-base font-bold ${
                isSelected ? "text-white" : "text-gray-200"
              }`}
            >
              {d.dayNum}
            </span>
          </div>
        );
      })}
    </div>
  );
}
