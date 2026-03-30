import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import {
  ArrowRight,
} from "lucide-react";
import AppLayout from "@/components/AppLayout";

// ================= FETCH STUDENTS =================
const fetchStudents = async () => {
  const res = await fetch("http://localhost:5001/students");

  if (!res.ok) {
    throw new Error("Failed to fetch students");
  }

  return res.json();
};

const Dashboard = () => {
  const queryClient = useQueryClient();

  const [greeting] = useState(() => {
    const h = new Date().getHours();
    return h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening";
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });

  // ================= GET STUDENTS =================
  const {
    data: students,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["students"],
    queryFn: fetchStudents,
  });

  // ================= ADD STUDENT =================
  const addStudent = useMutation({
    mutationFn: async (newStudent: any) => {
      const res = await fetch("http://localhost:5001/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newStudent),
      });

      if (!res.ok) {
        throw new Error("Failed to add student");
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      setFormData({ name: "", email: "", course: "" });
    },
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-up">

        {/* ================= WELCOME ================= */}
        <div
          className="rounded-2xl p-6 text-primary-foreground"
          style={{ background: "var(--gradient-hero)" }}
        >
          <p className="text-sm">{greeting} 👋</p>
          <h1 className="text-2xl font-bold mt-1">
            Welcome, AU Student!
          </h1>

          <Link
            to="/book"
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-lg font-semibold text-sm bg-white/20"
          >
            Book a Resource <ArrowRight size={15} />
          </Link>
        </div>

        {/* ================= ADD STUDENT FORM ================= */}
        <div className="bg-card rounded-xl border border-border shadow-card p-4">
          <h2 className="font-semibold mb-3">Add Student</h2>

          <div className="grid gap-3">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="border rounded-lg px-3 py-2"
            />

            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="border rounded-lg px-3 py-2"
            />

            <input
              type="text"
              placeholder="Course"
              value={formData.course}
              onChange={(e) =>
                setFormData({ ...formData, course: e.target.value })
              }
              className="border rounded-lg px-3 py-2"
            />

            <button
              onClick={() => addStudent.mutate(formData)}
              className="bg-primary text-white rounded-lg py-2 font-semibold hover:opacity-90"
            >
              {addStudent.isPending ? "Adding..." : "Add Student"}
            </button>
          </div>
        </div>

        {/* ================= STUDENT LIST ================= */}
        <div>
          <h2 className="font-semibold mb-3">
            Students (From Database)
          </h2>

          <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">

            {isLoading && (
              <p className="p-4 text-sm text-muted-foreground">
                Loading students...
              </p>
            )}

            {isError && (
              <p className="p-4 text-sm text-red-500">
                {(error as Error).message}
              </p>
            )}

            {!isLoading && students?.length === 0 && (
              <p className="p-4 text-sm text-muted-foreground">
                No students found.
              </p>
            )}

            {students?.map((student: any, index: number) => (
              <div
                key={student.id}
                className={`px-4 py-3 ${
                  index < students.length - 1
                    ? "border-b border-border"
                    : ""
                }`}
              >
                <p className="text-sm font-medium">
                  {student.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {student.email} · {student.course}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AppLayout>
  );
};

export default Dashboard;