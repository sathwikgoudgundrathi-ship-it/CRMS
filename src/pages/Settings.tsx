import { useState } from "react";
import { User, Bell, Shield, Mail, Phone, Save } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const Settings = () => {
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name: "AU Student",
    id: "AU21BTECH01001",
    email: "student@anurag.edu.in",
    phone: "+91 9876543200",
    dept: "Computer Science & Engineering",
    year: "3rd Year",
    section: "A",
  });
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    requestUpdates: true,
    reminders: true,
    announcements: false,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-up max-w-3xl">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your profile and preferences</p>
        </div>

        {saved && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium" style={{ background: "hsl(var(--success) / 0.1)", color: "hsl(var(--success))", border: "1px solid hsl(var(--success) / 0.3)" }}>
            <Save size={16} /> Settings saved successfully!
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          {/* Profile */}
          <div className="bg-card rounded-2xl border border-border shadow-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <User size={18} style={{ color: "hsl(var(--primary))" }} />
              <h2 className="font-display font-bold text-foreground">Profile Information</h2>
            </div>

            {/* Avatar */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-primary-foreground" style={{ background: "var(--gradient-hero)" }}>
                AU
              </div>
              <div>
                <p className="font-semibold text-foreground">{profile.name}</p>
                <p className="text-sm text-muted-foreground">{profile.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Full Name", key: "name", type: "text" },
                { label: "Student ID", key: "id", type: "text", disabled: true },
                { label: "Email", key: "email", type: "email" },
                { label: "Phone", key: "phone", type: "tel" },
                { label: "Department", key: "dept", type: "text" },
                { label: "Year", key: "year", type: "text" },
              ].map(({ label, key, type, disabled }) => (
                <div key={key}>
                  <label className="text-sm font-medium text-foreground block mb-1.5">{label}</label>
                  <input
                    type={type}
                    value={profile[key as keyof typeof profile]}
                    onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                    disabled={disabled}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-card rounded-2xl border border-border shadow-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Bell size={18} style={{ color: "hsl(var(--primary))" }} />
              <h2 className="font-display font-bold text-foreground">Notification Preferences</h2>
            </div>
            <div className="space-y-4">
              {[
                { key: "email", label: "Email Notifications", desc: "Receive updates via email", icon: Mail },
                { key: "sms", label: "SMS Notifications", desc: "Receive updates via SMS", icon: Phone },
                { key: "requestUpdates", label: "Request Status Updates", desc: "Notify when request is approved/rejected" },
                { key: "reminders", label: "Booking Reminders", desc: "Remind 30 min before your booking" },
                { key: "announcements", label: "Announcements", desc: "Campus-wide notifications" },
              ].map(({ key, label, desc, icon: Icon }) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div className="flex items-start gap-3">
                    {Icon && <Icon size={16} className="text-muted-foreground mt-0.5" />}
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotifications({ ...notifications, [key]: !notifications[key as keyof typeof notifications] })}
                    className={`w-11 h-6 rounded-full transition-all flex-shrink-0 relative ${notifications[key as keyof typeof notifications] ? "" : "bg-muted"}`}
                    style={notifications[key as keyof typeof notifications] ? { background: "hsl(var(--primary))" } : {}}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${notifications[key as keyof typeof notifications] ? "left-5" : "left-0.5"}`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="bg-card rounded-2xl border border-border shadow-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Shield size={18} style={{ color: "hsl(var(--primary))" }} />
              <h2 className="font-display font-bold text-foreground">Security</h2>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full sm:w-80 rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full sm:w-80 rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-8 py-3 rounded-xl font-semibold text-primary-foreground shadow-button transition-all hover:opacity-90 hover:shadow-hero flex items-center gap-2"
            style={{ background: "var(--gradient-hero)" }}
          >
            <Save size={16} />
            Save Changes
          </button>
        </form>
      </div>
    </AppLayout>
  );
};

export default Settings;
