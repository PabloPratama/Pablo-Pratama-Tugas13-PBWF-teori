import React from 'react';
import BlankPage from './components/BlankPage';

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">Purple</div>
        <nav>
          <ul>
            <li className="nav-item active">Dashboard</li>
            <li className="nav-item">Blank Page</li>
            <li className="nav-item">Documentation</li>
          </ul>
        </nav>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="search">Search projects</div>
          <div className="profile">User</div>
        </header>
        <section className="content">
          <BlankPage />
        </section>
      </main>
    </div>
  );
}

export default App;
