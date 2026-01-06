<script lang="ts">
  import { page } from "$app/stores";
  import tournamentData from "$lib/data/tournamentData";
  import Button from "$lib/components/ui/Button.svelte";
  import "../app.css";
</script>

<div class="app">
  <header class="header">
    <div class="container header-container">
      <div class="logo">
        <a href="/">
          <img
            src="/horizontal-ibm-buffalo-logo.jpg"
            alt="{tournamentData.name} Logo"
            height="60"
          />
        </a>
      </div>
      <nav class="main-nav">
        <ul>
          <li class:active={$page.url.pathname === "/"}>
            <a href="/">Home</a>
          </li>
          <li class:active={$page.url.pathname === "/register"}>
            <a href="/register">Register</a>
          </li>
        </ul>
      </nav>
      <div class="cta-button">
        <Button
          variant="primary"
          onclick={() => (window.location.href = "/register")}
        >
          Register Now
        </Button>
      </div>
    </div>
  </header>

  <main>
    <slot />
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-links">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/sponsorship">Sponsors</a></li>
          </ul>
        </div>
        <div class="footer-contact">
          <p>
            <strong>Contact Us:</strong><br />
            Email: {tournamentData.contact.email}<br />
            Phone: {tournamentData.contact.phone}
          </p>
        </div>
        <div class="footer-charity">
          <p>
            <strong>Supporting:</strong><br />
            <a
              href={tournamentData.charity.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              {tournamentData.charity.name}
            </a>
          </p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()}
          {tournamentData.name}. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</div>

<style>
  .app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  main {
    flex: 1;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  /* Header Styles */
  .header {
    background-color: var(--dark-green);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
  }

  .logo a {
    background-color: var(--white);
    padding: 5px 5px 0px 5px;
    border-radius: 5px;
    display: inline-block;
  }

  .logo img {
    max-height: 60px;
    width: auto;
  }

  .main-nav ul {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: 2rem;
  }

  .main-nav a {
    color: var(--white);
    text-decoration: none;
    font-weight: 500;
    padding: 0.5rem 0;
    transition: color 0.3s ease;
  }

  .main-nav a:hover {
    color: var(--accent-yellow);
  }

  .main-nav li.active a {
    color: var(--accent-yellow);
    border-bottom: 2px solid var(--accent-yellow);
  }

  .cta-button {
    display: flex;
    align-items: center;
  }

  .btn {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
  }

  .btn-primary {
    background-color: var(--accent-yellow);
    color: var(--text-dark);
  }

  .btn-primary:hover {
    background-color: var(--light-yellow);
    transform: translateY(-2px);
  }

  /* Footer Styles */
  .footer {
    background-color: var(--dark-gray);
    color: white;
    padding: 3rem 0 1rem;
    margin-top: 3rem;
  }

  .footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
  }

  .footer-links ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .footer-links li {
    margin-bottom: 0.75rem;
  }

  .footer-links a {
    color: white;
    text-decoration: none;
    transition: color 0.3s ease;
  }

  .footer-links a:hover {
    color: var(--accent-yellow);
  }

  .footer-contact p,
  .footer-charity p {
    margin: 0;
    line-height: 1.6;
  }

  .footer-charity a {
    color: var(--accent-yellow);
    text-decoration: none;
  }

  .footer-charity a:hover {
    text-decoration: underline;
  }

  .footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 1.5rem;
    text-align: center;
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
  }

  /* Responsive Styles */
  @media (max-width: 768px) {
    .header-container {
      flex-direction: column;
      padding: 1rem 0;
    }

    .logo {
      margin-bottom: 1rem;
    }

    .main-nav {
      margin-bottom: 1rem;
    }

    .main-nav ul {
      gap: 1rem;
    }

    .footer-content {
      grid-template-columns: 1fr;
      text-align: center;
    }
  }

  @media (max-width: 480px) {
    .main-nav ul {
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }
  }
</style>
