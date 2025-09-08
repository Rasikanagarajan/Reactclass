import axios from "axios";
import { useState } from "react";

export default function Cloudy() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  // User input fields
  const [admin, setAdmin] = useState("");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [review, setReview] = useState("yes");
  const [rating, setRating] = useState("");
  const [amount, setAmount] = useState("");

  // Firebase key for deletion
  const [firebaseKey, setFirebaseKey] = useState(null);

  // Handle image file selection
  function handleImage(e) {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  }

  // Upload image to Cloudinary & save data to Firebase
  async function handleUpload() {
    // Validation
    if (!admin || !file || !title || !details || !rating || !amount) {
      alert("⚠️ Please fill in all fields and select an image.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "MyFirstPro"); // Your Cloudinary preset

    try {
      // Upload image to Cloudinary
      const cloudRes = await axios.post(
        "https://api.cloudinary.com/v1_1/dmdchlitz/image/upload",
        formData
      );

      const imageUrl = cloudRes.data.secure_url;
      setUrl(imageUrl);
      console.log("Cloudinary Upload URL:", imageUrl);

      // Store form data + image URL to Firebase
      const payload = {
        admin,
        title,
        details,
        review,
        rating,
        amount,
        imglink: imageUrl,
      };

      const firebaseRes = await axios.post(
        "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com//product.json",
        payload
      );

      const generatedKey = firebaseRes.data.name;
      setFirebaseKey(generatedKey);
      console.log("Saved to Firebase with key:", generatedKey);

      // Optional: Store locally
      localStorage.setItem("admin", admin);
      localStorage.setItem("title", title);
      localStorage.setItem("details", details);
      localStorage.setItem("review", review);
      localStorage.setItem("rating", rating);
      localStorage.setItem("amount", amount);
      localStorage.setItem("image", imageUrl);

      alert("✅ Upload successful and saved!");
    } catch (error) {
      console.error("Upload error:", error);
      alert("❌ Upload failed. See console for details.");
    } finally {
      setLoading(false);
    }
  }
  // put

  async function handleUpdate() {
    if (!firebaseKey) {
      alert("❌ No existing product to update.");
      return;
    }

    setLoading(true);

    const payload = {
      admin,
      title,
      details,
      review,
      rating,
      amount,
      imglink: url, // already uploaded Cloudinary URL
    };

    try {
      await axios.put(
        `https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product/${firebaseKey}.json`,
        payload
      );

      alert("✅ Product updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      alert("❌ Failed to update.");
    } finally {
      setLoading(false);
    }
  }

  // Delete the uploaded data from Firebase
  async function handleDelete() {
    if (!firebaseKey) {
      alert("❌ No uploaded entry to delete.");
      return;
    }

    try {
      await axios.delete(
        `https://myfirstproject-3b1d3-default-rtdb.firebaseio.com//product/${firebaseKey}/review.json`
      );

      alert("✅ Entry deleted successfully.");

      // Clear state
      setFile(null);
      setPreview(null);
      setUrl("");
      setAdmin("");
      setTitle("");
      setDetails("");
      setReview("yes");
      setRating("");
      setAmount("");
      setFirebaseKey(null);
    } catch (err) {
      console.error("Delete error:", err);
      alert("❌ Failed to delete.");
    }
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Upload Form</h2>
      <label>Admin:</label>
      <br />
      <input
        type="text"
        value={admin}
        onChange={(e) => setAdmin(e.target.value)}
      />
      <br />
      <br />
      <label>Title:</label>
      <br />
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <br />
      <label>Details:</label>
      <br />
      <textarea value={details} onChange={(e) => setDetails(e.target.value)} />
      <br />
      <br />
      <label>Review:</label>
      <br />
      <select value={review} onChange={(e) => setReview(e.target.value)}>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
      <br />
      <br />
      <label>Rating:</label>
      <br />
      <input
        type="number"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <br />
      <br />
      <label>Amount (₹):</label>
      <br />
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />
      <br />
      <label>Image Upload:</label>
      <br />
      <input type="file" accept=".jpg,.jpeg,.png" onChange={handleImage} />
      <br />
      <br />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Submit"}
      </button>{" "}
      <button onClick={handleDelete}>Delete</button>
      <button onClick={handleUpdate} disabled={loading}>
        {loading ? "Editing..." : "Edit"}
      </button>
      {/* Image Preview */}
      {preview && (
        <div style={{ marginTop: "20px" }}>
          <p>
            <strong>Preview:</strong>
          </p>
          <img src={preview} width="200" alt="preview" />
        </div>
      )}
      {/* Uploaded Image + Details */}
      {url && (
        <div style={{ marginTop: "30px" }}>
          <h3>Uploaded Image</h3>
          <img src={url} width="200" alt="uploaded" />
          <p>
            <b>Admin:</b> {admin}
          </p>
          <p>
            <b>Title:</b> {title}
          </p>
          <p>
            <b>Details:</b>
            {details}
          </p>
          <p>
            <b>Review:</b> {review}
          </p>
          <p>
            <b>Rating:</b> {rating}
          </p>
          <p>
            <b>Amount:</b> ₹{amount}
          </p>
        </div>
      )}
    </div>
  );
}




