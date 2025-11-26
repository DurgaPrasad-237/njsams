const login = {
  async loginUser(email, password) {
    const action = "login"; // Add action
    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, action }), // FIXED
    });
    return res.json();
  }
}
export default login;
