import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LockKeyhole } from "lucide-react";
import { adminApi } from "@/lib/adminApi";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await adminApi.login(username, password);
      localStorage.setItem("admin_token", data.token);
      setLocation("/admin/dashboard");
    } catch {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
            <LockKeyhole className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold font-poppins text-gray-900">Admin Login</h1>
          <p className="text-gray-500 text-sm mt-2 text-center">Enter your credentials to access the control panel</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center border border-red-100">
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Username</label>
            <input 
              type="text" 
              data-testid="input-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50/50" 
              placeholder="Admin"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password"
              data-testid="input-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50/50" 
              placeholder="••••••••"
              required
            />
          </div>

          <Button 
            type="submit" 
            data-testid="button-login"
            disabled={loading}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl text-base font-medium mt-4"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
      
      <div className="mt-8 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} MYBD Admin Panel
      </div>
    </div>
  );
}