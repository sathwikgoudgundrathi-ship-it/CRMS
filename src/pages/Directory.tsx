import { useState } from "react";
import { Search, Mail, Phone, MapPin } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const faculty = [
  { name: "Dr. Ramesh k", dept: "Computer Science", designation: "Professor & HOD", email: "ramesh.k@anurag.edu.in", phone: "+91 9876543210", cabin: "Block A, Room 301", initials: "RK" },
  { name: "Prof. Suresh R", dept: "Computer Science", designation: "Associate Professor", email: "suresh.r@anurag.edu.in", phone: "+91 9876543211", cabin: "Block A, Room 302", initials: "SR" },
  { name: "Dr. Anitha s", dept: "Electronics", designation: "Professor", email: "anitha.s@anurag.edu.in", phone: "+91 9876543212", cabin: "Block B, Room 201", initials: "AS" },
  { name: "Prof. Vijay s", dept: "Mathematics", designation: "Associate Professor", email: "vijay.s@anurag.edu.in", phone: "+91 9876543213", cabin: "Block C, Room 101", initials: "VS" },
  { name: "Dr. priya n", dept: "Physics", designation: "Assistant Professor", email: "priya.n@anurag.edu.in", phone: "+91 9876543214", cabin: "Science Block, Room 102", initials: "PN" },
  { name: "Prof. arun m", dept: "Mechanical", designation: "Professor & HOD", email: "arun.m@anurag.edu.in", phone: "+91 9876543215", cabin: "Workshop Block, Room 201", initials: "AM" },
  { name: "Dr. sharanvika", dept: "Civil", designation: "Assistant Professor", email: "kavitha.r@anurag.edu.in", phone: "+91 9876543216", cabin: "Block D, Room 105", initials: "KR" },
  { name: "Prof. manasa", dept: "Chemistry", designation: "Associate Professor", email: "santosh.k@anurag.edu.in", phone: "+91 9876543217", cabin: "Science Block, Room 203", initials: "SK" },
];

const depts = ["All Departments", "Computer Science", "Electronics", "Mathematics", "Physics", "Mechanical", "Civil", "Chemistry"];

const colors = [
  "hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--success))", "hsl(var(--warning))",
  "hsl(217, 80%, 50%)", "hsl(280, 60%, 50%)", "hsl(340, 70%, 50%)", "hsl(180, 60%, 40%)"
];

const Directory = () => {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All Departments");

  const filtered = faculty.filter((f) => {
    const matchDept = dept === "All Departments" || f.dept === dept;
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.dept.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-up">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Faculty Directory</h1>
          <p className="text-muted-foreground text-sm mt-1">Find and contact Anurag University faculty members</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search faculty..."
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="px-3 py-2.5 rounded-lg border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={dept}
            onChange={(e) => setDept(e.target.value)}
          >
            {depts.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>

        {/* Faculty grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((f, i) => (
            <div key={f.email} className="bg-card rounded-xl border border-border shadow-card p-5 card-hover">
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: colors[i % colors.length] }}
                >
                  {f.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{f.designation}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium" style={{ background: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))" }}>
                    {f.dept}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail size={12} />
                  <span className="truncate">{f.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone size={12} />
                  <span>{f.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin size={12} />
                  <span>{f.cabin}</span>
                </div>
              </div>
              <a
                href={`mailto:${f.email}`}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium text-primary border border-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Mail size={14} /> Send Email
              </a>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Search size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">No faculty found</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Directory;
