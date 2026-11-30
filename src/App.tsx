
import { useState } from "react";
import Login from "./ContactManager";

function App() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");

  return (
    <main className="app-shell">
      {!name ? (
        <Login
          onNext={(name, company) => {
            setName(name);
            setCompany(company);
          }}
        />
      ) : (
        <section className="dashboard">

          {/* HEADER */}
          <header className="dashboard-header">
            <div>
              <h2>CONTACT MANAGER</h2>
              <p>PERSONAL WORKSPACE</p>
            </div>

            <div className="user-avatar">
              {name.charAt(0).toUpperCase()}
            </div>
          </header>

          {/* DASHBOARD TITLE */}
          <div className="dashboard-heading">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>Dashboard</h1>
              <p className="subtitle">
                Your contact overview
              </p>
            </div>

            <span className="status-badge">
              ● Active
            </span>
          </div>

          {/* STATISTICS */}
          <section className="stats-grid">

            <article className="stat-card">
              <span className="stat-icon">♙</span>
              <h2>01</h2>
              <p>Contacts added</p>
            </article>

            <article className="stat-card">
              <span className="stat-icon">▣</span>
              <h2>01</h2>
              <p>Companies</p>
            </article>

          </section>

          {/* LATEST CONTACT */}
          <section className="contacts-section">

            <div className="section-heading">
              <h2>Latest contact</h2>
              <span>1 contact</span>
            </div>

            <div className="contact-row">

              <div className="contact-avatar">
                {name.charAt(0).toUpperCase()}
              </div>

              <div className="contact-info">
                <h3>{name}</h3>
                <p>{company}</p>
              </div>

              <span className="new-badge">New</span>

            </div>

          </section>

          {/* ADD CONTACT BUTTON */}
          <button
            className="add-contact-button"
            onClick={() => {
              setName("");
              setCompany("");
            }}
          >
            + Add another contact
          </button>

        </section>
      )}
    </main>
  );
}

export default App;
