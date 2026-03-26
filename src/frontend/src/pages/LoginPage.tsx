import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Briefcase,
  Building2,
  Loader2,
  LogIn,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { TESTIMONIAL_PHOTO } from "../mockData";

interface LoginPageProps {
  onLogin: () => void;
  isLoggingIn: boolean;
}

export function LoginPage({ onLogin, isLoggingIn }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex" data-ocid="login.page">
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0F1C2B 0%, #1B2E3F 60%, #0D2137 100%)",
        }}
      >
        {/* Background decorative shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-20 right-8 w-64 h-64 rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle, #2F80ED 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-32 left-0 w-80 h-80 rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle, #2CB4B8 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
            style={{
              background:
                "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
            }}
          />
          <svg
            className="absolute top-40 right-20 opacity-10"
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="55"
              stroke="#2F80ED"
              strokeWidth="2"
              strokeDasharray="8 4"
            />
            <circle
              cx="60"
              cy="60"
              r="35"
              stroke="#2CB4B8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>
          <svg
            className="absolute bottom-48 right-12 opacity-10"
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="4"
              width="72"
              height="72"
              rx="12"
              stroke="#34D399"
              strokeWidth="2"
              strokeDasharray="6 3"
            />
          </svg>
        </div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "#2F80ED" }}
            >
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-white text-2xl font-bold tracking-tight">
              GoCareer
            </span>
          </div>
        </motion.div>

        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative z-10"
        >
          <h1 className="text-5xl font-bold text-white leading-tight mb-4">
            Find the best talent,{" "}
            <span style={{ color: "#2CB4B8" }}>faster.</span>
          </h1>
          <p className="text-lg" style={{ color: "#A9B4C1" }}>
            The all-in-one recruiting platform that helps you source, screen,
            and hire exceptional candidates.
          </p>

          {/* Stats */}
          <div className="flex gap-8 mt-10">
            {[
              { icon: Building2, label: "Companies", value: "500+" },
              { icon: Users, label: "Candidates", value: "10k+" },
              { icon: TrendingUp, label: "Satisfaction", value: "98%" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center">
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-lg mx-auto mb-2"
                  style={{ background: "rgba(47,128,237,0.15)" }}
                >
                  <Icon className="w-5 h-5" style={{ color: "#2F80ED" }} />
                </div>
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-xs" style={{ color: "#A9B4C1" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div
            className="mt-10 p-5 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="flex gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-current"
                  style={{ color: "#F59E0B" }}
                />
              ))}
            </div>
            <p
              className="text-sm mb-4 leading-relaxed"
              style={{ color: "#C8D4E0" }}
            >
              "GoCareer cut our time-to-hire by 40%. The candidate pipeline view
              makes it incredibly easy to track every applicant's progress."
            </p>
            <div className="flex items-center gap-3">
              <img
                src={TESTIMONIAL_PHOTO}
                alt="David Chen"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="text-white text-sm font-semibold">
                  David Chen
                </div>
                <div className="text-xs" style={{ color: "#A9B4C1" }}>
                  VP of Talent, Acme Corp
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right panel */}
      <div className="flex-1 lg:w-[55%] bg-white flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "#2F80ED" }}
            >
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold" style={{ color: "#0F1C2B" }}>
              GoCareer
            </span>
          </div>

          <div className="mb-8">
            <h2
              className="text-3xl font-bold mb-2"
              style={{ color: "#0F1C2B" }}
            >
              Welcome back
            </h2>
            <p className="text-sm" style={{ color: "#6B7A8D" }}>
              Sign in to your recruiter dashboard
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" style={{ color: "#374151" }}>
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="sarah@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 text-sm"
                data-ocid="login.input"
                style={{ borderColor: "#E5E7EB" }}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" style={{ color: "#374151" }}>
                  Password
                </Label>
                <button
                  type="button"
                  className="text-xs font-medium"
                  style={{ color: "#2F80ED" }}
                >
                  Forgot password?
                </button>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 text-sm"
                data-ocid="login.textarea"
                style={{ borderColor: "#E5E7EB" }}
              />
            </div>

            <Button
              onClick={onLogin}
              disabled={isLoggingIn}
              className="w-full h-11 font-semibold text-sm"
              style={{ background: "#2F80ED" }}
              data-ocid="login.submit_button"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing
                  in...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" /> Sign In
                </>
              )}
            </Button>
          </div>

          <p className="text-center text-xs mt-8" style={{ color: "#9CA3AF" }}>
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2F80ED" }}
            >
              caffeine.ai
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
