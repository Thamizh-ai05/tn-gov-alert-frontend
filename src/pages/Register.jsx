function Register() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>User Registration</h2>

      <form
        style={{
          display: "flex",
          flexDirection: "column",
          width: "300px",
          gap: "10px",
        }}
      >
        <input type="text" placeholder="Enter Name" />

        <input type="email" placeholder="Enter Email" />

        <select>
          <option>Select District</option>
          <option>Chennai</option>
          <option>Coimbatore</option>
          <option>Madurai</option>
          <option>Salem</option>
        </select>

        <select>
          <option>Select Language</option>
          <option>Tamil</option>
          <option>English</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;