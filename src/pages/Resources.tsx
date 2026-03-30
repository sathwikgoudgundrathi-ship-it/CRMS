import { DoorOpen, FlaskConical, Cpu, MapPin, Users, TrendingUp, CheckCircle } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Classrooms & Halls",
    icon: DoorOpen,
    description: "Reserve lecture halls, seminar rooms, and conference rooms for academic and official events.",
    count: 24,
    available: 18,
    color: "hsl(var(--primary))",
    items: ["Seminar Hall A (120 seats)", "Seminar Hall B (80 seats)", "Conference Room (20 seats)", "Lecture Hall 101 (60 seats)", "Board Room (15 seats)"],
  },
  {
    title: "Laboratories",
    icon: FlaskConical,
    description: "Book computer labs, science labs, and research facilities for experiments and projects.",
    count: 12,
    available: 8,
    color: "hsl(var(--accent))",
    items: ["Computer Lab 1 (60 PCs)", "Computer Lab 2 (60 PCs)", "Physics Lab (30)", "Chemistry Lab (40)", "Electronics Lab (35)"],
  },
  {
    title: "Equipment",
    icon: Cpu,
    description: "Borrow projectors, cameras, audio equipment, and other devices for your events.",
    count: 85,
    available: 52,
    color: "hsl(var(--warning))",
    items: ["HD Projectors (12 units)", "Cameras (5 units)", "Microphones (20 units)", "Laptops (10 units)", "Extension Boards (30 units)"],
  },
  {
    title: "Sports & Facilities",
    icon: MapPin,
    description: "Book sports grounds, auditorium, gymnasium, and other campus facilities.",
    count: 8,
    available: 5,
    color: "hsl(var(--success))",
    items: ["Cricket Ground", "Basketball Court", "Auditorium (500 seats)", "Gymnasium", "Swimming Pool"],
  },
];

const usageStats = [
  { label: "Total Resources", value: "129", icon: TrendingUp },
  { label: "Available Now", value: "83", icon: CheckCircle },
  { label: "Active Users", value: "1,240", icon: Users },
  { label: "Monthly Bookings", value: "3,400+", icon: DoorOpen },
];

const Resources = () => (
  <AppLayout>
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Campus Resources</h1>
        <p className="text-muted-foreground text-sm mt-1">Explore all available resources across the Anurag University campus</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {usageStats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-card rounded-xl p-4 border border-border shadow-card text-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style={{ background: "hsl(var(--primary) / 0.1)" }}>
              <Icon size={20} style={{ color: "hsl(var(--primary))" }} />
            </div>
            <p className="font-display text-xl font-bold text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {categories.map(({ title, icon: Icon, description, count, available, color, items }) => (
          <div key={title} className="bg-card rounded-2xl border border-border shadow-card overflow-hidden card-hover">
            <div className="h-2" style={{ background: color }} />
            <div className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}1a` }}>
                  <Icon size={24} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{description}</p>
                </div>
              </div>

              {/* Availability bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                  <span>{available} of {count} available</span>
                  <span>{Math.round((available / count) * 100)}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(available / count) * 100}%`, background: color }}
                  />
                </div>
              </div>

              {/* Items */}
              <div className="space-y-1.5 mb-5">
                {items.slice(0, 4).map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                    {item}
                  </div>
                ))}
                {items.length > 4 && <p className="text-xs text-muted-foreground pl-3.5">+{items.length - 4} more...</p>}
              </div>

              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
                style={{ background: "var(--gradient-hero)" }}
              >
                Browse & Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </AppLayout>
);

export default Resources;
