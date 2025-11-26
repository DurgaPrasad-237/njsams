"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import Navbar from "../../../navbar";

export default function AddFundPage() {
  const [fundName, setFundName] = useState("");
  const [funds, setFunds] = useState([]);

  // Fetch data
  const loadFunds = async () => {
    const res = await fetch("/api/maintainfund");
    const data = await res.json();
    setFunds(data);
  };

  useEffect(() => {
    loadFunds();
  }, []);

  // Add fund
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/maintainfund", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fund_name: fundName }),
    });

    const data = await res.json();
    toast.success(data.message);
    setFundName("");
    loadFunds();
  };

  // Edit fund
  const handleEdit = async (id, currentName) => {
    const newName = prompt("Edit Fund Name:", currentName);
    if (!newName) return;

    const res = await fetch("/api/maintainfund/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, fund_name: newName }),
    });

    const data = await res.json();
    toast.success(data.message);
    loadFunds();
  };

  // Delete fund
  const handleDelete = async (id) => {
    if (!confirm("Delete this fund?")) return;

    const res = await fetch("/api/maintainfund/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    const data = await res.json();
    toast.success(data.message);
    loadFunds();
  };

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Add Fund</h2>

        {/* Add form */}
        <form onSubmit={handleSubmit}>
          <input
            value={fundName}
            onChange={(e) => setFundName(e.target.value)}
            placeholder="Enter fund name"
            required
            style={{ padding: "10px", width: "250px" }}
          />

          <button
            type="submit"
            style={{ padding: "10px 20px", marginLeft: "10px",
                     background: "#014AAC", color: "#fff", borderRadius: "5px" }}
          >
            Add
          </button>
        </form>

        {/* Display list */}
        <ul style={{ marginTop: "20px" }}>
          {funds.map((f) => (
            <li key={f.id} style={{ marginBottom: "10px" }}>
              {f.fund_name}
              <button
                onClick={() => handleEdit(f.id, f.fund_name)}
                style={{ marginLeft: "10px", background: "gold",
                         padding: "5px 10px", borderRadius: "4px" }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(f.id)}
                style={{ marginLeft: "10px", background: "red", color: "#fff",
                         padding: "5px 10px", borderRadius: "4px" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}
