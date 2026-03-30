import { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarCheck } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const bookings: Record<string, { title: string; time: string; location: string; color: string }[]> = {
  "2026-02-19": [
    { title: "Seminar Hall A", time: "2:00 PM - 4:00 PM", location: "Block A, Ground Floor", color: "hsl(var(--primary))" },
  ],
  "2026-02-22": [
    { title: "Physics Lab", time: "2:00 PM - 3:30 PM", location: "Science Block", color: "hsl(var(--accent))" },
  ],
  "2026-02-25": [
    { title: "Computer Lab 1", time: "10:00 AM - 12:00 PM", location: "Block B, 2nd Floor", color: "hsl(var(--success))" },
    { title: "Projector #4", time: "2:00 PM - 3:00 PM", location: "Seminar Hall", color: "hsl(var(--warning))" },
  ],
};

const Schedule = () => {
  const today = new Date();
  const [current, setCurrent] = useState({ month: today.getMonth(), year: today.getFullYear() });
  const [selected, setSelected] = useState<string>(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`);

  const firstDay = new Date(current.year, current.month, 1).getDay();
  const daysInMonth = new Date(current.year, current.month + 1, 0).getDate();

  const prev = () => setCurrent(c => c.month === 0 ? { month: 11, year: c.year - 1 } : { month: c.month - 1, year: c.year });
  const next = () => setCurrent(c => c.month === 11 ? { month: 0, year: c.year + 1 } : { month: c.month + 1, year: c.year });

  const dateKey = (d: number) => `${current.year}-${String(current.month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const selectedBookings = bookings[selected] || [];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-up">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">My Schedule</h1>
          <p className="text-muted-foreground text-sm mt-1">View your upcoming resource bookings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-card p-6">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold text-foreground">
                {months[current.month]} {current.year}
              </h2>
              <div className="flex gap-2">
                <button onClick={prev} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors">
                  <ChevronLeft size={16} />
                </button>
                <button onClick={next} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Day labels */}
            <div className="grid grid-cols-7 mb-2">
              {days.map(d => (
                <div key={d} className="text-center text-xs font-semibold text-muted-foreground py-2">{d}</div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const d = i + 1;
                const key = dateKey(d);
                const isToday = key === `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
                const isSelected = key === selected;
                const hasBooking = !!bookings[key];

                return (
                  <button
                    key={d}
                    onClick={() => setSelected(key)}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all relative ${
                      isSelected
                        ? "text-primary-foreground shadow-button"
                        : isToday
                        ? "border-2 border-primary text-primary bg-primary/5"
                        : "text-foreground hover:bg-secondary"
                    }`}
                    style={isSelected ? { background: "var(--gradient-hero)" } : {}}
                  >
                    {d}
                    {hasBooking && !isSelected && (
                      <div className="absolute bottom-1 w-1 h-1 rounded-full" style={{ background: "hsl(var(--accent))" }} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected day bookings */}
          <div>
            <h2 className="font-display text-lg font-bold text-foreground mb-3">
              {new Date(selected + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </h2>
            {selectedBookings.length === 0 ? (
              <div className="bg-card rounded-xl border border-border shadow-card p-8 text-center">
                <CalendarCheck size={36} className="mx-auto mb-3 text-muted-foreground opacity-30" />
                <p className="text-muted-foreground font-medium text-sm">No bookings on this day</p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedBookings.map((b, i) => (
                  <div key={i} className="bg-card rounded-xl border border-border shadow-card p-4 flex gap-3 card-hover">
                    <div className="w-1 rounded-full flex-shrink-0" style={{ background: b.color }} />
                    <div>
                      <p className="font-semibold text-foreground text-sm">{b.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{b.time}</p>
                      <p className="text-xs text-muted-foreground">{b.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Schedule;
