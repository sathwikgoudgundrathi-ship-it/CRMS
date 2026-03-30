import { useState } from "react";
import { ClipboardList, Search, Clock, CheckCircle, XCircle, Filter, Eye } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const allRequests = [
  { id: "REQ001", resource: "Seminar Hall A", type: "Room", date: "2024-02-19", slot: "2:00 PM", purpose: "Department seminar", status: "Approved", submittedOn: "Feb 17, 2024", approvedBy: "Dr. Ramesh Kumar" },
  { id: "REQ002", resource: "Projector #4", type: "Equipment", date: "2024-02-18", slot: "10:00 AM", purpose: "Class presentation", status: "Pending", submittedOn: "Feb 16, 2024", approvedBy: "-" },
  { id: "REQ003", resource: "Computer Lab 3", type: "Lab", date: "2024-02-17", slot: "9:00 AM", purpose: "Python workshop", status: "Approved", submittedOn: "Feb 14, 2024", approvedBy: "Prof. Suresh M." },
  { id: "REQ004", resource: "Sports Ground", type: "Facility", date: "2024-02-16", slot: "4:00 PM", purpose: "Cricket practice", status: "Rejected", submittedOn: "Feb 13, 2024", approvedBy: "-" },
  { id: "REQ005", resource: "Conference Room", type: "Room", date: "2024-02-15", slot: "11:00 AM", purpose: "Project review", status: "Approved", submittedOn: "Feb 12, 2024", approvedBy: "Dr. Anitha S." },
  { id: "REQ006", resource: "Physics Lab", type: "Lab", date: "2024-02-22", slot: "2:00 PM", purpose: "Optics experiment", status: "Pending", submittedOn: "Feb 19, 2024", approvedBy: "-" },
];

const statusConfig = {
  Approved: { icon: CheckCircle, color: "hsl(var(--success))", bg: "hsl(var(--success) / 0.1)" },
  Pending: { icon: Clock, color: "hsl(var(--warning))", bg: "hsl(var(--warning) / 0.1)" },
  Rejected: { icon: XCircle, color: "hsl(var(--destructive))", bg: "hsl(var(--destructive) / 0.1)" },
};

const MyRequests = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<typeof allRequests[0] | null>(null);

  const filtered = allRequests.filter((r) => {
    const matchFilter = filter === "All" || r.status === filter;
    const matchSearch = r.resource.toLowerCase().includes(search.toLowerCase()) || r.id.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const counts = {
    All: allRequests.length,
    Approved: allRequests.filter(r => r.status === "Approved").length,
    Pending: allRequests.filter(r => r.status === "Pending").length,
    Rejected: allRequests.filter(r => r.status === "Rejected").length,
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-up">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">My Requests</h1>
          <p className="text-muted-foreground text-sm mt-1">Track the status of all your resource bookings</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(counts).map(([status, count]) => {
            const cfg = status !== "All" ? statusConfig[status as keyof typeof statusConfig] : null;
            return (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`bg-card rounded-xl p-4 border text-left transition-all card-hover ${filter === status ? "border-primary shadow-button" : "border-border shadow-card"}`}
              >
                <p className="text-2xl font-display font-bold" style={{ color: cfg ? cfg.color : "hsl(var(--foreground))" }}>{count}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{status}</p>
              </button>
            );
          })}
        </div>

        {/* Search and filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by resource or ID..."
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {["All", "Approved", "Pending", "Rejected"].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === s ? "text-primary-foreground shadow-button" : "bg-card border border-border text-foreground hover:border-primary"
                }`}
                style={filter === s ? { background: "var(--gradient-hero)" } : {}}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="bg-card rounded-2xl border border-border shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-foreground">Request Details — {selected.id}</h3>
              <button onClick={() => setSelected(null)} className="text-sm text-muted-foreground hover:text-foreground">Close</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                ["Resource", selected.resource],
                ["Type", selected.type],
                ["Date", selected.date],
                ["Time Slot", selected.slot],
                ["Purpose", selected.purpose],
                ["Status", selected.status],
                ["Submitted On", selected.submittedOn],
                ["Approved By", selected.approvedBy],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-muted-foreground">{k}</p>
                  <p className="text-sm font-medium text-foreground mt-0.5">{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Requests table */}
        <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border" style={{ background: "hsl(var(--secondary))" }}>
                  {["Request ID", "Resource", "Type", "Date & Slot", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((req, i) => {
                  const cfg = statusConfig[req.status as keyof typeof statusConfig];
                  const Icon = cfg.icon;
                  return (
                    <tr
                      key={req.id}
                      className={`border-b border-border hover:bg-secondary/40 transition-colors ${i === filtered.length - 1 ? "border-0" : ""}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{req.id}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground">{req.resource}</p>
                        <p className="text-xs text-muted-foreground">{req.purpose}</p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{req.type}</td>
                      <td className="px-4 py-3">
                        <p className="text-foreground">{req.date}</p>
                        <p className="text-xs text-muted-foreground">{req.slot}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{ background: cfg.bg, color: cfg.color }}
                        >
                          <Icon size={12} />
                          {req.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setSelected(selected?.id === req.id ? null : req)}
                          className="flex items-center gap-1 text-xs text-primary hover:underline"
                        >
                          <Eye size={13} /> View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-16 text-center">
                <Filter size={36} className="mx-auto mb-3 text-muted-foreground opacity-30" />
                <p className="text-muted-foreground font-medium">No requests found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default MyRequests;
