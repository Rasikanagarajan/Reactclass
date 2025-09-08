import axios from "axios";
import { useState } from "react";

export default function Cloudii() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [amount, setAmount] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");

  // Handle file selection
  function handleImage(e) {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  }

  // Handle Upload
  async function handleUpload() {
    if (!title || !details || !amount || !file) {
      alert("Fill all fields and select image.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "MysecPro");

    try {
      // Upload to Cloudinary
      const cloudRes = await axios.post(
        "https://api.cloudinary.com/v1_1/dmdchlitz/image/upload",
        formData
      );
      const imageUrl = cloudRes.data.secure_url;
      setUrl(imageUrl);

      // Send to Firebase
      const payload = {
        title,
        details,
        amount,
        imglink: imageUrl,
      };

      await axios.post(
        "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product.json",
        payload
      );

      alert("✅ Uploaded Successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Upload Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Simple Upload Form</h2>

      <label>Title:</label><br />
      <input value={title} onChange={(e) => setTitle(e.target.value)} /><br /><br />

      <label>Details:</label><br />
      <textarea value={details} onChange={(e) => setDetails(e.target.value)} /><br /><br />

      <label>Amount (₹):</label><br />
      <input value={amount} onChange={(e) => setAmount(e.target.value)} /><br /><br />

      <label>Image:</label><br />
      <input type="file" accept="image/*" onChange={handleImage} /><br /><br />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Submit"}
      </button>

      {/* Preview */}
      {preview && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>Preview:</strong></p>
          <img src={preview} width="200" alt="Preview" />
        </div>
      )}
    </div>
  );
}
