import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Camera, Loader2, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSaveProfile } from "../hooks/useQueries";

export function SettingsPage() {
  const [name, setName] = useState("Sarah Jenkins");
  const [title, setTitle] = useState("Senior Recruiter");
  const [email, setEmail] = useState("sarah.jenkins@company.com");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [notifications, setNotifications] = useState({
    newApplications: true,
    interviewReminders: true,
    messageAlerts: true,
    weeklyDigest: false,
    offerUpdates: true,
  });

  const saveProfile = useSaveProfile();

  const handleSave = async () => {
    try {
      await saveProfile.mutateAsync({ name, role: title, email });
      toast.success("Profile saved successfully!");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    }
  };

  const handlePasswordUpdate = () => {
    if (!currentPassword) {
      toast.error("Please enter your current password");
      return;
    }
    if (!newPassword) {
      toast.error("Please enter a new password");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    toast.success("Password updated successfully!");
  };

  return (
    <div
      className="space-y-6 animate-fade-in max-w-2xl"
      data-ocid="settings.page"
    >
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#0F1C2B" }}>
          Settings
        </h1>
        <p className="text-sm mt-1" style={{ color: "#6B7A8D" }}>
          Manage your profile and preferences
        </p>
      </div>

      {/* Profile */}
      <div
        className="bg-white rounded-2xl border p-6"
        style={{ borderColor: "#E6E9EE" }}
        data-ocid="settings.panel"
      >
        <h2
          className="font-semibold text-base mb-5"
          style={{ color: "#0F1C2B" }}
        >
          Profile Information
        </h2>

        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <Avatar className="w-16 h-16">
              <AvatarImage
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
                alt={name}
              />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <button
              type="button"
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: "#2F80ED" }}
              onClick={() => toast.info("Photo upload coming soon!")}
              data-ocid="settings.upload_button"
            >
              <Camera className="w-3 h-3 text-white" />
            </button>
          </div>
          <div>
            <p className="font-semibold text-sm" style={{ color: "#0F1C2B" }}>
              {name}
            </p>
            <p className="text-xs" style={{ color: "#6B7A8D" }}>
              {title}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="full-name" style={{ color: "#374151" }}>
              Full Name
            </Label>
            <Input
              id="full-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 text-sm"
              data-ocid="settings.name.input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title" style={{ color: "#374151" }}>
              Job Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-10 text-sm"
              data-ocid="settings.title.input"
            />
          </div>
          <div className="col-span-2 space-y-2">
            <Label htmlFor="email" style={{ color: "#374151" }}>
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 text-sm"
              data-ocid="settings.email.input"
            />
          </div>
        </div>

        <div className="mt-5">
          <Button
            onClick={handleSave}
            disabled={saveProfile.isPending}
            style={{ background: "#2F80ED", color: "white" }}
            data-ocid="settings.save_button"
          >
            {saveProfile.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" /> Save Changes
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Notification Preferences */}
      <div
        className="bg-white rounded-2xl border p-6"
        style={{ borderColor: "#E6E9EE" }}
      >
        <h2
          className="font-semibold text-base mb-5"
          style={{ color: "#0F1C2B" }}
        >
          Notification Preferences
        </h2>
        <div className="space-y-4">
          {(
            [
              {
                key: "newApplications",
                label: "New Applications",
                desc: "Get notified when candidates apply",
              },
              {
                key: "interviewReminders",
                label: "Interview Reminders",
                desc: "Reminders 1 hour before interviews",
              },
              {
                key: "messageAlerts",
                label: "Message Alerts",
                desc: "Notifications for new messages",
              },
              {
                key: "weeklyDigest",
                label: "Weekly Digest",
                desc: "Summary of hiring activity",
              },
              {
                key: "offerUpdates",
                label: "Offer Updates",
                desc: "When candidates accept or decline",
              },
            ] as const
          ).map(({ key, label, desc }, idx) => (
            <div key={key}>
              {idx > 0 && <Separator className="mb-4" />}
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className="text-sm font-medium"
                    style={{ color: "#0F1C2B" }}
                  >
                    {label}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#6B7A8D" }}>
                    {desc}
                  </p>
                </div>
                <Switch
                  checked={notifications[key]}
                  onCheckedChange={(v) =>
                    setNotifications((prev) => ({ ...prev, [key]: v }))
                  }
                  data-ocid={`settings.${key}.switch`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Password */}
      <div
        className="bg-white rounded-2xl border p-6"
        style={{ borderColor: "#E6E9EE" }}
      >
        <h2
          className="font-semibold text-base mb-5"
          style={{ color: "#0F1C2B" }}
        >
          Change Password
        </h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label style={{ color: "#374151" }}>Current Password</Label>
            <Input
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="h-10 text-sm"
              data-ocid="settings.current.password.input"
            />
          </div>
          <div className="space-y-2">
            <Label style={{ color: "#374151" }}>New Password</Label>
            <Input
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="h-10 text-sm"
              data-ocid="settings.new.password.input"
            />
          </div>
          <div className="space-y-2">
            <Label style={{ color: "#374151" }}>Confirm New Password</Label>
            <Input
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-10 text-sm"
              data-ocid="settings.confirm.password.input"
            />
          </div>
          <Button
            variant="outline"
            className="text-sm"
            onClick={handlePasswordUpdate}
            data-ocid="settings.submit_button"
          >
            Update Password
          </Button>
        </div>
      </div>
    </div>
  );
}
