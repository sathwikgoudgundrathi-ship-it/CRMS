import { useState } from "react";
import { CheckCircle, Search, Clock, MapPin, Users, Cpu, DoorOpen, FlaskConical, Filter } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { createBookingApi } from "@/lib/api";

const resourceTypes = [
  { id: "all", label: "All", icon: null },
  { id: "classroom", label: "Classrooms", icon: DoorOpen },
  { id: "lab", label: "Labs", icon: FlaskConical },
  { id: "equipment", label: "Equipment", icon: Cpu },
  { id: "facility", label: "Facilities", icon: MapPin },
];

const resources = [
  { id: 1, name: "Seminar Hall A", type: "classroom", capacity: 120, location: "Block A, Ground Floor", available: true, slots: ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"] },
  { id: 2, name: "Computer Lab 1", type: "lab", capacity: 60, location: "Block B, 2nd Floor", available: true, slots: ["8:00 AM", "10:00 AM", "1:00 PM", "3:00 PM"] },
  { id: 3, name: "Projector #4", type: "equipment", capacity: 1, location: "Equipment Room, Block C", available: true, slots: ["Any Time"] },
  { id: 4, name: "Seminar Hall B", type: "classroom", capacity: 80, location: "Block A, 1st Floor", available: false, slots: [] },
  { id: 5, name: "Physics Lab", type: "lab", capacity: 30, location: "Science Block, 1st Floor", available: true, slots: ["9:00 AM", "2:00 PM"] },
  { id: 6, name: "Conference Room", type: "facility", capacity: 20, location: "Admin Block, 3rd Floor", available: true, slots: ["10:00 AM", "2:00 PM", "4:00 PM"] },
  { id: 7, name: "HD Camera Set", type: "equipment", capacity: 1, location: "Media Lab", available: false, slots: [] },
  { id: 8, name: "Auditorium", type: "facility", capacity: 500, location: "Main Campus, Ground Floor", available: true, slots: ["10:00 AM"] },
];

type BookingStep = "browse" | "select-slot" | "confirm" | "success";

const BookResource = () => {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("all");
  const [selectedResource, setSelectedResource] = useState<(typeof resources)[0] | null>(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [purpose, setPurpose] = useState("");
  const [step, setStep] = useState<BookingStep>("browse");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = resources.filter((r) => {
    const matchType = activeType === "all" || r.type === activeType;
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) || r.location.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const typeIcon = (type: string) => {
    if (type === "classroom") return <DoorOpen size={16} />;
    if (type === "lab") return <FlaskConical size={16} />;
    if (type === "equipment") return <Cpu size={16} />;
    return <MapPin size={16} />;
  };

  const handleBook = (resource: typeof resources[0]) => {
    setSelectedResource(resource);
    setStep("select-slot");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirm = () => {
    setStep("confirm");
  };

  const handleSubmit = async () => {
    if (!selectedResource || !selectedDate || !selectedSlot || !purpose) return;

    const userJson = localStorage.getItem("user");
    const user = userJson ? JSON.parse(userJson) : null;

    if (!user) {
      setError("Please log in to make a booking.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      await createBookingApi({
        userId: user.id,
        resourceId: selectedResource.id,
        resourceName: selectedResource.name,
        date: selectedDate,
        timeSlot: selectedSlot,
        purpose,
        requesterName: user.name,
        requesterEmail: user.email,
      });

      setStep("success");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.errors?.[0]?.message ||
        "Booking failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedResource(null);
    setSelectedSlot("");
    setSelectedDate("");
    setPurpose("");
    setStep("browse");
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-up">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Book a Resource</h1>
          <p className="text-muted-foreground text-sm mt-1">Browse and reserve campus resources for your needs</p>
        </div>

        {/* Success state */}
        {step === "success" && (
          <div className="bg-card rounded-2xl border border-border shadow-card p-12 text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "hsl(var(--success) / 0.1)" }}>
              <CheckCircle size={40} style={{ color: "hsl(var(--success))" }} />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Booking Requested!</h2>
            <p className="text-muted-foreground mt-2">Your request for <strong>{selectedResource?.name}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong> has been submitted.</p>
            <p className="text-sm text-muted-foreground mt-1">You'll receive a notification once it's approved.</p>
            <div className="mt-4 px-4 py-2 rounded-lg inline-block text-sm font-medium text-muted-foreground" style={{ background: "hsl(var(--secondary))" }}>
              Your booking has been saved in the system.
            </div>
            <div className="mt-6">
              <button onClick={handleReset} className="px-6 py-2.5 rounded-lg font-semibold text-primary-foreground transition-all hover:opacity-90" style={{ background: "var(--gradient-hero)" }}>
                Book Another Resource
              </button>
            </div>
          </div>
        )}

        {/* Slot selection */}
        {(step === "select-slot" || step === "confirm") && selectedResource && (
          <div className="bg-card rounded-2xl border border-border shadow-card p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "hsl(var(--primary) / 0.1)", color: "hsl(var(--primary))" }}>
                {typeIcon(selectedResource.type)}
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-foreground">{selectedResource.name}</h2>
                <p className="text-sm text-muted-foreground">{selectedResource.location}</p>
              </div>
              <button onClick={handleReset} className="ml-auto text-sm text-muted-foreground hover:text-foreground underline">Change</button>
            </div>

            {step === "select-slot" && (
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Select Date</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full sm:w-64 rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Select Time Slot</label>
                  <div className="flex flex-wrap gap-3">
                    {selectedResource.slots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                          selectedSlot === slot
                            ? "border-primary text-primary-foreground shadow-button"
                            : "border-border text-foreground hover:border-primary hover:text-primary bg-background"
                        }`}
                        style={selectedSlot === slot ? { background: "var(--gradient-hero)", borderColor: "transparent" } : {}}
                      >
                        <Clock size={14} />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Purpose of Booking</label>
                  <textarea
                    placeholder="e.g. Group study session, Department seminar, Project presentation..."
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    rows={3}
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                  />
                </div>
                <button
                  onClick={handleConfirm}
                  disabled={!selectedDate || !selectedSlot || !purpose}
                  className="px-6 py-2.5 rounded-lg font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  Review Booking
                </button>
              </div>
            )}

            {step === "confirm" && (
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Confirm Your Booking</h3>
                <div className="rounded-xl p-4 space-y-3" style={{ background: "hsl(var(--secondary))" }}>
                  {[
                    ["Resource", selectedResource.name],
                    ["Location", selectedResource.location],
                    ["Date", selectedDate],
                    ["Time Slot", selectedSlot],
                    ["Purpose", purpose],
                    ["Requestor", (() => {
                      const u = localStorage.getItem("user");
                      const parsed = u ? JSON.parse(u) : null;
                      return parsed ? `${parsed.name} (${parsed.email})` : "—";
                    })()],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-3 text-sm">
                      <span className="text-muted-foreground w-24 flex-shrink-0">{k}</span>
                      <span className="font-medium text-foreground">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep("select-slot")} className="px-5 py-2.5 rounded-lg font-semibold border border-border text-foreground hover:bg-secondary transition-all text-sm">
                    Edit
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-6 py-2.5 rounded-lg font-semibold text-primary-foreground transition-all hover:opacity-90 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: "var(--gradient-hero)" }}
                  >
                    {loading ? "Submitting..." : "Submit Request"}
                  </button>
                </div>
              {error && (
                <p className="text-xs text-red-500 mt-2">
                  {error}
                </p>
              )}
              </div>
            )}
          </div>
        )}

        {/* Browse resources */}
        {step === "browse" && (
          <>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {resourceTypes.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setActiveType(id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeType === id
                        ? "text-primary-foreground shadow-button"
                        : "bg-card border border-border text-foreground hover:border-primary"
                    }`}
                    style={activeType === id ? { background: "var(--gradient-hero)" } : {}}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Resource grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((resource) => (
                <div
                  key={resource.id}
                  className={`bg-card rounded-xl border shadow-card overflow-hidden ${resource.available ? "card-hover border-border" : "opacity-60 border-border"}`}
                >
                  {/* Type stripe */}
                  <div className="h-1.5" style={{ background: resource.available ? "var(--gradient-accent)" : "hsl(var(--muted))" }} />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "hsl(var(--primary) / 0.1)", color: "hsl(var(--primary))" }}>
                          {typeIcon(resource.type)}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-foreground">{resource.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{resource.type}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${resource.available ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                        {resource.available ? "Available" : "Booked"}
                      </span>
                    </div>

                    <div className="space-y-1.5 mb-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <MapPin size={12} />
                        <span>{resource.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Users size={12} />
                        <span>Capacity: {resource.capacity} {resource.capacity === 1 ? "item" : "seats"}</span>
                      </div>
                    </div>

                    {resource.available && resource.slots.length > 0 && (
                      <div className="flex gap-1.5 flex-wrap mb-4">
                        {resource.slots.slice(0, 3).map((slot) => (
                          <span key={slot} className="px-2 py-0.5 rounded text-xs font-medium" style={{ background: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))" }}>
                            {slot}
                          </span>
                        ))}
                        {resource.slots.length > 3 && (
                          <span className="px-2 py-0.5 rounded text-xs text-muted-foreground">+{resource.slots.length - 3} more</span>
                        )}
                      </div>
                    )}

                    <button
                      onClick={() => resource.available && handleBook(resource)}
                      disabled={!resource.available}
                      className="w-full py-2 rounded-lg text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-40 hover:opacity-90 text-primary-foreground"
                      style={{ background: resource.available ? "var(--gradient-hero)" : "hsl(var(--muted))" }}
                    >
                      {resource.available ? "Book Now" : "Unavailable"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-16 text-muted-foreground">
                <Filter size={40} className="mx-auto mb-3 opacity-30" />
                <p className="font-medium">No resources found</p>
                <p className="text-sm">Try a different search or filter</p>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
};

export default BookResource;
