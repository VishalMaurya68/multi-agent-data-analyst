import React, { useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Upload, Send, Database, Sparkles, Loader2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function App() {
  const [file, setFile] = useState(null);
  const [uploadInfo, setUploadInfo] = useState(null);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post(`${API_URL}/upload`, formData);
      if (res.data.error) {
        alert("Backend Error: " + res.data.error);
        setUploading(false);
        return;
      }
      setUploadInfo(res.data.info);
      setMessages([
        {
          role: "ai",
          answer: `File successfully load ho gayi! Isme ${res.data.info.rows} rows aur ${res.data.info.columns.length} columns hain. Ab aap koi bhi sawal pooch sakte hain.`,
        },
      ]);
    } catch (err) {
      console.error(err);
      alert("Upload error: " + (err.response?.data?.detail || err.message));
    }
    setUploading(false);
  };

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    const userMsg = { role: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/chat`, { question: userMsg.text });
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          answer: res.data.answer || res.data.error,
          sql_query: res.data.sql_query,
          data: res.data.data,
          chart: res.data.chart,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", answer: "Error aaya! Backend terminal check karo." },
      ]);
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif", background: "#f4f6f9" }}>
      {/* Left Sidebar: Upload & Schema */}
      <aside style={{ width: "300px", background: "#111827", color: "#fff", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Sparkles size={24} color="#60a5fa" />
          <h2 style={{ margin: 0, fontSize: "18px" }}>Multi-Agent Analyst</h2>
        </div>

        <div style={{ background: "#1f2937", padding: "16px", borderRadius: "10px" }}>
          <label style={{ fontSize: "13px", color: "#9ca3af", display: "block", marginBottom: "8px" }}>
            Upload CSV or Excel Dataset
          </label>
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ width: "100%", fontSize: "12px", marginBottom: "12px" }}
          />
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            style={{
              width: "100%",
              padding: "10px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            {uploading ? <Loader2 size={16} /> : <Upload size={16} />}
            {uploading ? "Uploading..." : "Load Data"}
          </button>
        </div>

        {uploadInfo && (
          <div style={{ background: "#1f2937", padding: "16px", borderRadius: "10px", fontSize: "13px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px", color: "#60a5fa" }}>
              <Database size={16} />
              <strong>Dataset Info</strong>
            </div>
            <p style={{ margin: "4px 0" }}>Rows: <strong>{uploadInfo.rows}</strong></p>
            <p style={{ margin: "8px 0 4px", color: "#9ca3af" }}>Columns:</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {uploadInfo.columns.map((col) => (
                <span key={col} style={{ background: "#374151", padding: "2px 8px", borderRadius: "4px", fontSize: "11px" }}>
                  {col}
                </span>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Chat Area */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", padding: "24px", overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "16px" }}>
          {messages.length === 0 && (
            <div style={{ margin: "auto", textAlign: "center", color: "#6b7280" }}>
              <h3>Welcome to AI Data Analyst</h3>
              <p>Left side se CSV file upload karo aur natural language mein sawal poochho.</p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                maxWidth: "80%",
                background: msg.role === "user" ? "#2563eb" : "#fff",
                color: msg.role === "user" ? "#fff" : "#111827",
                padding: "14px 18px",
                borderRadius: "12px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              }}
            >
              <p style={{ margin: 0, lineHeight: 1.5 }}>{msg.text || msg.answer}</p>

              {msg.sql_query && (
                <div style={{ marginTop: "10px", background: "#1e293b", color: "#38bdf8", padding: "10px", borderRadius: "6px", fontSize: "12px", fontFamily: "monospace", overflowX: "auto" }}>
                  <strong>SQL:</strong> {msg.sql_query}
                </div>
              )}
{msg.chart && (
                <div style={{ marginTop: "14px", background: "#f8fafc", padding: "12px", borderRadius: "8px", width: "100%", height: "260px" }}>
                  <p style={{ margin: "0 0 8px", fontSize: "12px", fontWeight: "bold", color: "#334155" }}>
                    Visual Chart ({msg.chart.xKey} vs {msg.chart.yKey})
                  </p>
                  <ResponsiveContainer width="100%" height="90%">
                    <BarChart data={msg.chart.rows}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey={msg.chart.xKey} tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey={msg.chart.yKey} fill="#2563eb" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
              {msg.data && msg.data.length > 0 && (
                <div style={{ marginTop: "10px", overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                    <thead>
                      <tr style={{ background: "#f3f4f6" }}>
                        {Object.keys(msg.data[0]).map((key) => (
                          <th key={key} style={{ border: "1px solid #e5e7eb", padding: "6px 8px", textAlign: "left" }}>
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {msg.data.slice(0, 10).map((row, idx) => (
                        <tr key={idx}>
                          {Object.values(row).map((val, j) => (
                            <td key={j} style={{ border: "1px solid #e5e7eb", padding: "6px 8px" }}>
                              {String(val)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {msg.chart && (
                <div style={{ marginTop: "10px" }}>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={msg.chart.rows}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey={msg.chart.xKey} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey={msg.chart.yKey} fill="#38bdf8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          ))}
          {loading && <p style={{ color: "#6b7280", fontSize: "14px" }}>AI Agent SQL query run kar raha hai...</p>}
        </div>

        {/* Input Box */}
        <form onSubmit={handleAsk} style={{ display: "flex", gap: "10px", background: "#fff", padding: "10px", borderRadius: "10px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Apna sawal likho (e.g., Top 5 rows dikhao ya total sales kitni hai?)"
            style={{ flex: 1, border: "none", outline: "none", fontSize: "14px", padding: "8px" }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "0 20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Send size={16} /> Send
          </button>
        </form>
      </main>
    </div>
  );
}