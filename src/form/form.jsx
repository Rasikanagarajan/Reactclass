import { useState } from "react";
import "./form.css";

export default function Form() {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [phn, setPhone] = useState("");
  let [pw, setPassword] = useState("");
  let [cpw, setConfirmPassword] = useState("");
  let [date, setDate] = useState("");
  let [gender, setGender] = useState("");

  let pwPattern = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
  const phonePattern = /^[0-9]{10}$/;


  let handleSubmit = (e) => {
    e.preventDefault();

    if (name.length < 3) {
      return alert("Please enter a name with at least 3 characters");
    }

    if (!email.includes("@gmail.com")) {
      return alert("Enter a valid Gmail address");
    }

    if (!pwPattern.test(pw)) {
      return alert("Enter a correct password");
    }

    if (pw !== cpw) {
      return alert("Passwords do not match");
    }
    if (!phonePattern.test(phn)) {
  return alert("Please enter a valid 10-digit phone number");
    }


  localStorage.setItem("name", name);
  localStorage.setItem("email", email);
  localStorage.setItem("phone", phn);
  localStorage.setItem("password", pw); 
  localStorage.setItem("confirmPassword", cpw);
  localStorage.setItem("date", date);
  localStorage.setItem("gender", gender);


    console.log("Form Submitted!");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phn);
    console.log("Password:", pw);
    console.log("Confirm Password:", cpw);
    console.log("Date:", date);
    console.log("Gender:", gender);

    // Reset the form
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setDate("");
    setGender("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration form</h2>

      <div className="form-row">
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>

      <div className="form-row">
        <label>Email:</label>
        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>

      <div className="form-row">
        <label>Phone:</label>
        <input type="text" value={phn} onChange={(e) => setPhone(e.target.value)} required />
      </div>

      <div className="form-row">
        <label>Password:</label>
        <input type="password" value={pw} onChange={(e) => setPassword(e.target.value)} required />
      </div>

      <div className="form-row">
        <label>Confirm Password:</label>
        <input type="password" value={cpw} onChange={(e) => setConfirmPassword(e.target.value)} required />
      </div>

      <div className="form-row">
        <label>Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>

      <div className="form-row">
        <label>Gender:</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)} required>
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>

      <button type="submit">Submit</button>

    </form>
  );
}

