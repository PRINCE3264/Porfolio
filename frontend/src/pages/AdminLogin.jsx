import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    
    setIsLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", formData);
      localStorage.setItem("adminToken", res.data.token);
      navigate("/admin");
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message || "Invalid credentials");
      setIsLoading(false);
    }
  };

  return (
    <div className="page-wrapper min-h-screen flex items-center justify-center pb-24 pt-20">
      <div className="w-full max-w-md mx-auto px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Admin
          <span className="text-green-400"> Login</span>
        </h1>

        <p className="text-center text-gray-400 mb-10">
          Secure administrator gateway for portfolio management.
        </p>

        <div className="bg-[#101010] border border-green-500/20 rounded-3xl p-8 shadow-[0_0_35px_rgba(0,255,136,0.08)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-gray-400 text-sm mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="
                  w-full
                  px-4
                  py-3.5
                  rounded-xl
                  bg-[#050505]
                  border
                  border-green-500/20
                  outline-none
                  focus:border-green-400
                  focus:shadow-[0_0_12px_rgba(0,255,136,0.15)]
                  transition-all
                  text-gray-200
                "
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="
                  w-full
                  px-4
                  py-3.5
                  rounded-xl
                  bg-[#050505]
                  border
                  border-green-500/20
                  outline-none
                  focus:border-green-400
                  focus:shadow-[0_0_12px_rgba(0,255,136,0.15)]
                  transition-all
                  text-gray-200
                "
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`
                w-full
                py-3.5
                rounded-xl
                font-bold
                tracking-wider
                transition-all
                duration-300
                ${
                  isLoading
                    ? "bg-green-300 text-black opacity-70 cursor-not-allowed"
                    : "bg-green-400 text-black hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(0,255,136,0.35)]"
                }
              `}
            >
              {isLoading ? "AUTHENTICATING..." : "LOGIN"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              className="text-sm text-green-400 hover:text-green-300 transition-colors"
              onClick={() => navigate("/admin/forgot-password")}
            >
              Forgot Password?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
