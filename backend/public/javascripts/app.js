const { useEffect, useMemo, useState } = React;

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ firstname: "", lastname: "", email: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(function () {
    return form.firstname.trim() && form.lastname.trim() && form.email.trim();
  }, [form]);

  useEffect(function () {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/users");
      if (!response.ok) {
        throw new Error("Failed to load users.");
      }
      const data = await response.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) {
      setStatus({ type: "error", message: "Please fill all fields." });
      return;
    }

    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Failed to save user.");
      }

      setForm({ firstname: "", lastname: "", email: "" });
      setStatus({ type: "success", message: "User saved." });
      fetchUsers();
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(function (current) {
      return Object.assign({}, current, { [name]: value });
    });
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="kicker">Firebase + Express</p>
        <h1>User Registry</h1>
        <p className="subhead">
          Small React UI that writes to Firestore and reads the latest user list.
        </p>
      </section>

      <section className="card">
        <h2>Add user</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>
            First name
            <input
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              placeholder="Nimesha"
              autoComplete="given-name"
            />
          </label>
          <label>
            Last name
            <input
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
              placeholder="Dilrukshi"
              autoComplete="family-name"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
            />
          </label>
          <button type="submit" disabled={!canSubmit || loading}>
            {loading ? "Working..." : "Save user"}
          </button>
        </form>
        {status.message ? (
          <p className={`status ${status.type}`}>{status.message}</p>
        ) : null}
      </section>

      <section className="card">
        <div className="card-header">
          <h2>Users</h2>
          <button type="button" className="ghost" onClick={fetchUsers}>
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="muted">Loading users...</p>
        ) : users.length ? (
          <ul className="users">
            {users.map(function (user) {
              return (
                <li key={user.id}>
                  <div>
                    <strong>
                      {user.firstname} {user.lastname}
                    </strong>
                    <span>{user.email}</span>
                  </div>
                  <span className="pill">{user.id.slice(0, 6)}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="muted">No users yet. Add the first one.</p>
        )}
      </section>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
