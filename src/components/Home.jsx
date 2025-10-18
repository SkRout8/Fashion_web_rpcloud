import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Lock } from "lucide-react";

function Home() {
  const [step, setStep] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  // Handle login validation
  const handleLogin = (e) => {
    e.preventDefault();
    if ((username === "Shashi" || username === "Chinmay") && password === "123456") {
      setStep("main");
    } else {
      setResponse("Invalid username or password!");
    }
  };

  // Handle YES/NO submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selected) {
      setResponse("Please choose YES or NO before submitting.");
      return;
    }

    setLoading(true);
    setResponse("");

    try {
      const res = await axios.post("http://localhost:5000/api/submit", {
        user: username,
        answer: selected,
      });
      setResponse(res.data.message || "Submitted successfully!");
    } catch (error) {
      setResponse("Error submitting data. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🟣 LOGIN SCREEN
  if (step === "login") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-200">
        <motion.form
          onSubmit={handleLogin}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white shadow-2xl rounded-2xl p-8 flex flex-col gap-6 w-80 text-center"
        >
          <div className="flex justify-center mb-2">
            <Lock className="text-indigo-600" size={42} />
          </div>
          <h2 className="text-2xl font-bold text-indigo-700 mb-2">Login</h2>

          <select
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-indigo-300 rounded-lg px-4 py-2 text-center text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select Name</option>
            <option value="Shashi">Shashi</option>
            <option value="Chinmay">Chinmay</option>
          </select>

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-indigo-300 rounded-lg px-4 py-2 text-center text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all"
          >
            Login
          </motion.button>

          {response && (
            <p className="text-red-500 text-sm font-medium">{response}</p>
          )}
        </motion.form>
      </div>
    );
  }

  // 🟢 MAIN YES/NO SCREEN
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-200">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="bg-white shadow-2xl rounded-2xl p-10 flex flex-col items-center gap-8 w-96"
      >
        <h2 className="text-2xl font-bold text-indigo-700">
          Hello, {username}! Choose Your Option
        </h2>

        <div className="flex justify-center gap-8">
          {/* YES Option */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected("YES")}
            className={`cursor-pointer flex flex-col items-center p-5 rounded-xl border-2 transition-all duration-300 ${
              selected === "YES"
                ? "border-green-500 bg-green-50 shadow-md"
                : "border-gray-200 hover:border-green-400 hover:bg-green-50"
            }`}
          >
            <CheckCircle2
              size={50}
              className={`transition-all ${
                selected === "YES" ? "text-green-600" : "text-gray-400"
              }`}
            />
            <span
              className={`mt-2 font-semibold ${
                selected === "YES" ? "text-green-700" : "text-gray-600"
              }`}
            >
              YES
            </span>
          </motion.div>

          {/* NO Option */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected("NO")}
            className={`cursor-pointer flex flex-col items-center p-5 rounded-xl border-2 transition-all duration-300 ${
              selected === "NO"
                ? "border-red-500 bg-red-50 shadow-md"
                : "border-gray-200 hover:border-red-400 hover:bg-red-50"
            }`}
          >
            <XCircle
              size={50}
              className={`transition-all ${
                selected === "NO" ? "text-red-600" : "text-gray-400"
              }`}
            />
            <span
              className={`mt-2 font-semibold ${
                selected === "NO" ? "text-red-700" : "text-gray-600"
              }`}
            >
              NO
            </span>
          </motion.div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={loading}
          className={`px-6 py-2 rounded-lg text-white font-semibold transition-all duration-300 ${
            loading
              ? "bg-indigo-300 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 shadow-lg"
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </motion.button>

        {response && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`text-sm font-medium ${
              response.includes("Error") || response.includes("Please")
                ? "text-red-500"
                : "text-green-600"
            }`}
          >
            {response}
          </motion.p>
        )}
      </motion.form>
    </div>
  );
}

export default Home;
