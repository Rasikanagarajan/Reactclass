import axios from "axios";
import { useEffect, useState } from "react";

export default function Simpleform() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]); // 🆕 All user data

  // 🔄 Fetch data from Firebase when component loads
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const res = await axios.get(
        "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/users.json"
      );
      const data = res.data;

      if (data) {
        const formattedUsers = Object.entries(data).map(([key, user]) => ({
          key,
          ...user,
        }));
        setUsers(formattedUsers);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }

  async function handleUpload() {
    if (!name || !age || !address || !number) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    setLoading(true);

    const payload = {
      name,
      age,
      address,
      number,
    };

    try {
      const res = await axios.post(
        "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/users.json",
        payload
      );

      // 🆕 Add new user to list
      const newUser = { key: res.data.name, ...payload };
      setUsers((prev) => [...prev, newUser]);

      alert("✅ Data uploaded successfully!");

      // Clear form
      setName("");
      setAge("");
      setAddress("");
      setNumber("");
    } catch (error) {
      console.error("Upload error:", error);
      alert("❌ Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(key) {
    try {
      await axios.delete(
        `https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/users/${key}.json`
      );

      // 🆕 Remove from local state
      setUsers((prev) => prev.filter((user) => user.key !== key));

      alert("✅ Deleted successfully!");
    } catch (err) {
      console.error("Delete error:", err);
      alert("❌ Delete failed.");
    }
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>User Details Form</h2>

      <label>Name:</label><br />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />

      <label>Age:</label><br />
      <input type="number" value={age} onChange={(e) => setAge(e.target.value)} /><br /><br />

      <label>Address:</label><br />
      <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} /><br /><br />

      <label>Phone Number:</label><br />
      <input type="tel" value={number} onChange={(e) => setNumber(e.target.value)} /><br /><br />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>

      {/* 🧾 Table for all submitted users */}
      {users.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h3>All Submitted Users</h3>
          <center>
            <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.key}>
                  <td>{user.name}</td>
                  <td>{user.age}</td>
                  <td>{user.address}</td>
                  <td>{user.number}</td>
                  <td>
                    <button onClick={() => handleDelete(user.key)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </center>
        </div>
      )}
    </div>
  );
}
