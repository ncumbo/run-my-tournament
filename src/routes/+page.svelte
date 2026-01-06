<script lang="ts">
  import tournamentData from "$lib/data/tournamentData";
  import { Card } from "$lib/components";
</script>

<svelte:head>
  <title>{tournamentData.name} - Golf Tournament</title>
  <meta
    name="description"
    content="Join us for the {tournamentData.name} on {tournamentData.date}. Support {tournamentData
      .charity.name} while enjoying a day of golf."
  />
</svelte:head>

<!-- Hero Section -->
<section class="hero">
  <div class="container">
    <div class="hero-content">
      <h1>{tournamentData.name}</h1>
      <p class="hero-subtitle">
        Join us on {tournamentData.date} for a day of golf and giving back
      </p>
      <div class="hero-details">
        <div class="hero-detail">
          <span class="hero-detail-icon">📅</span>
          <span class="hero-detail-text">{tournamentData.date}</span>
        </div>
        <div class="hero-detail">
          <span class="hero-detail-icon">🏌️</span>
          <span class="hero-detail-text">{tournamentData.format}</span>
        </div>
        <div class="hero-detail">
          <span class="hero-detail-icon">📍</span>
          <span class="hero-detail-text">{tournamentData.location.name}</span>
        </div>
      </div>
      <div class="hero-actions">
        <a href="/register" class="btn btn-primary btn-large">Register Now</a>
        <a href="#tournament-info" class="btn btn-secondary btn-large"
          >Learn More</a
        >
      </div>
    </div>
  </div>
</section>

<!-- Tournament Info Section -->
<section class="tournament-info section" id="tournament-info">
  <div class="container">
    <h2>Tournament Information</h2>
    <p class="section-subtitle">Everything you need to know about the event</p>

    <div class="info-grid">
      <div class="info-card">
        <div class="info-card-icon">📅</div>
        <h3>When</h3>
        <p class="info-card-detail">{tournamentData.date}</p>
        <p class="info-card-detail">{tournamentData.time}</p>
        <div class="info-card-highlights">
          <div class="highlight-item">
            <span class="highlight-icon">🚩</span>
            <span>Shotgun Start</span>
          </div>
          <div class="highlight-item">
            <span class="highlight-icon">⏰</span>
            <span>Arrive 1 hour before for check-in</span>
          </div>
        </div>
      </div>

      <div class="info-card">
        <div class="info-card-icon">📍</div>
        <h3>Where</h3>
        <p class="info-card-detail">{tournamentData.location.name}</p>
        <p>{tournamentData.location.address}</p>
        <div class="map-placeholder">
          <!-- <img
            src="https://maps.googleapis.com/maps/api/staticmap?center={tournamentData
              .location.coordinates.lat},{tournamentData.location.coordinates
              .lng}&zoom=14&size=400x200&markers=color:green%7C{tournamentData
              .location.coordinates.lat},{tournamentData.location.coordinates
              .lng}&key=YOUR_API_KEY"
            alt="Map of {tournamentData.location.name}"
            class="map-image"
          /> -->
        </div>
      </div>

      <div class="info-card">
        <div class="info-card-icon">🏌️</div>
        <h3>Format & Rules</h3>
        <p class="info-card-detail">{tournamentData.format}</p>
        <div class="info-card-highlights">
          <div class="highlight-item">
            <span class="highlight-icon">🏆</span>
            <span>Scramble Format - Best shot selection</span>
          </div>
          <div class="highlight-item">
            <span class="highlight-icon">🎯</span>
            <span>Closest to Pin contest (Hole 6)</span>
          </div>
          <div class="highlight-item">
            <span class="highlight-icon">💪</span>
            <span>Longest Drive contest (Hole 18)</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Pricing Section -->
<section class="pricing section">
  <div class="container">
    <h2>Registration Options</h2>
    <p class="section-subtitle">Choose the option that works best for you</p>

    <div class="pricing-grid">
      <div class="pricing-card">
        <div class="pricing-card-header">
          <h3>Individual Player</h3>
          <div class="price">${tournamentData.pricing.individual}</div>
        </div>
        <div class="pricing-card-content">
          <ul class="pricing-features compact">
            <li>18 holes of golf</li>
            <li>Golf cart</li>
            <li>Welcome breakfast</li>
            <li>Lunch during play</li>
            <li>Awards ceremony dinner</li>
            <li>Tournament gift bag</li>
          </ul>
          <a href="/register" class="btn btn-primary">Register as Individual</a>
        </div>
      </div>

      <div class="pricing-card">
        <div class="popular-badge">Most Popular</div>
        <div class="pricing-card-header">
          <h3>Foursome</h3>
          <div class="price">${tournamentData.pricing.foursome}</div>
          <div class="savings">
            Save ${tournamentData.pricing.individual * 4 -
              tournamentData.pricing.foursome}!
          </div>
        </div>
        <div class="pricing-card-content">
          <ul class="pricing-features compact">
            <li>Everything in Individual Registration</li>
            <li>Reserved parking spot</li>
            <li>Team photo session</li>
            <li>Priority tee time selection</li>
          </ul>
          <a href="/register" class="btn btn-primary">Register a Team</a>
        </div>
      </div>

      <div class="pricing-card">
        <div class="pricing-card-header">
          <h3>Dinner Only</h3>
          <div class="price">${tournamentData.pricing.dinnerOnly}</div>
        </div>
        <div class="pricing-card-content">
          <ul class="pricing-features compact">
            <li>Awards ceremony attendance</li>
            <li>Full dinner service</li>
            <li>Access to silent auctions</li>
            <li>Evening entertainment</li>
          </ul>
          <a href="/register" class="btn btn-primary">Register for Dinner</a>
        </div>
      </div>

      <div class="pricing-card">
        <div class="pricing-card-header">
          <h3>Sponsorship</h3>
          <div class="price">Multiple Options</div>
        </div>
        <div class="pricing-card-content">
          <ul class="pricing-features compact">
            {#each tournamentData.pricing.sponsorships as sponsorship}
              <li>{sponsorship.name} - ${sponsorship.price}</li>
            {/each}
            <li>Custom packages available</li>
          </ul>
          <a href="/register" class="btn btn-outline"
            >View Sponsorship Details</a
          >
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Timeline Section -->
<section class="timeline section">
  <div class="container">
    <h2>Event Timeline</h2>
    <div class="timeline-container">
      {#each tournamentData.timeline as item}
        <div class="timeline-item">
          <div class="timeline-time">{item.time}</div>
          <div class="timeline-content">
            <h4>{item.event}</h4>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Charity Section -->
<section class="charity section">
  <div class="container">
    <h2>Supporting a Great Cause</h2>
    <div class="charity-content">
      <div class="charity-info">
        <h3>{tournamentData.charity.name}</h3>
        <p>{tournamentData.charity.description}</p>
        <p>100% of proceeds go directly to supporting this important cause.</p>
        <a
          href={tournamentData.charity.website}
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-secondary">Learn More About the Charity</a
        >
      </div>
      {#if tournamentData.charity.logo}
        <div class="charity-logo">
          <img
            src={tournamentData.charity.logo}
            alt={tournamentData.charity.name}
          />
        </div>
      {/if}
    </div>
  </div>
</section>

<!-- CTA Section -->
<section class="cta-section">
  <div class="container">
    <div class="cta-content">
      <h2>Ready to Join Us?</h2>
      <p>Register today and be part of this amazing event</p>
      <a href="/register" class="btn btn-primary btn-large">Register Now</a>
    </div>
  </div>
</section>

<style>
  /* Hero Section */
  .hero {
    background: linear-gradient(
      135deg,
      var(--primary-green) 0%,
      var(--light-green) 100%
    );
    color: var(--white);
    padding: 6rem 0 4rem;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .hero::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.1) 25%,
      transparent 25%,
      transparent 50%,
      rgba(255, 255, 255, 0.1) 50%,
      rgba(255, 255, 255, 0.1) 75%,
      transparent 75%
    );
    background-size: 40px 40px;
    opacity: 0.1;
    animation: subtle-move 20s linear infinite;
  }

  @keyframes subtle-move {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(40px);
    }
  }

  .hero-content h1 {
    color: white;
    margin-bottom: 1rem;
  }

  .hero-subtitle {
    color: var(--accent-yellow);
    font-size: 1.4rem;
    margin-bottom: 2rem;
    opacity: 0.95;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
  }

  .hero-details {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }

  .hero-detail {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(255, 255, 255, 0.1);
    padding: 0.75rem 1.5rem;
    border-radius: 50px;
    backdrop-filter: blur(5px);
  }

  .hero-detail-icon {
    font-size: 1.5rem;
  }

  .hero-detail-text {
    font-weight: 500;
  }

  .hero-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-top: 2rem;
    flex-wrap: wrap;
  }

  /* Tournament Info Section */
  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
    margin-top: 3rem;
  }

  .info-card {
    background: white;
    border-radius: var(--border-radius-large);
    box-shadow: var(--shadow);
    padding: 2rem;
    text-align: center;
    transition: var(--transition);
    position: relative;
    overflow: hidden;
    border-top: 4px solid var(--primary-green);
  }

  .info-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }

  .info-card-icon {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    color: var(--primary-green);
    background: var(--pale-green);
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    margin: 0 auto 1.5rem;
  }

  .info-card-detail {
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--primary-green);
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--light-gray);
  }

  .info-card-highlights {
    margin-top: 1rem;
    text-align: left;
  }

  .highlight-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    padding: 0.5rem;
    border-radius: var(--border-radius);
    transition: var(--transition-fast);
  }

  .highlight-item:hover {
    background: var(--pale-green);
  }

  .highlight-icon {
    font-size: 1.1rem;
    color: var(--dark-green);
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .map-placeholder {
    margin-top: 1rem;
    border-radius: var(--border-radius);
    overflow: hidden;
    height: 200px;
    background-color: var(--light-gray);
    border: 2px solid var(--light-green);
  }

  .map-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Pricing Section */
  .pricing-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }

  .pricing-card {
    background: white;
    border-radius: var(--border-radius-large);
    box-shadow: var(--shadow);
    overflow: hidden;
    transition: var(--transition);
    position: relative;
    border: 3px solid transparent;
  }

  .pricing-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }

  .pricing-card.featured {
    border-color: var(--accent-yellow);
    transform: scale(1.05);
  }

  .pricing-card.dinner-only {
    border-color: var(--light-green);
  }

  .popular-badge {
    position: absolute;
    top: 15px;
    right: -30px;
    background: var(--accent-yellow);
    color: var(--text-dark);
    padding: 0.5rem 2rem;
    font-weight: 600;
    font-size: 0.9rem;
    transform: rotate(35deg);
    z-index: 10;
  }

  .pricing-card-header {
    background: linear-gradient(
      135deg,
      var(--primary-green),
      var(--light-green)
    );
    color: white;
    padding: 1.5rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    height: 180px; /* Set a fixed height for all pricing card headers */
    justify-content: center;
  }

  .pricing-card-header h3 {
    color: white;
    margin-bottom: 0.75rem;
  }

  .price {
    font-size: 2.2rem;
    font-weight: 700;
    color: var(--accent-yellow);
    margin-bottom: 0.25rem;
  }

  .savings {
    color: var(--accent-yellow);
    font-weight: 600;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  .pricing-card-content {
    padding: 1.5rem 1.25rem;
    display: flex;
    flex-direction: column;
    min-height: 375px;
    position: relative;
    text-align: center; /* Center any text content */
  }

  .pricing-features {
    list-style: none;
    margin: 0;
    padding: 0;
    flex: 1;
  }

  .pricing-card-content a.btn {
    padding: 0.75rem 1.25rem;
    position: absolute;
    bottom: 1.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: calc(100% - 2.5rem);
    text-align: center;
    margin: 0 auto;
    display: block;
  }

  .pricing-features.compact li {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--light-gray);
    position: relative;
    padding-left: 1.5rem;
    font-size: 0.95rem;
  }

  .pricing-features li::before {
    content: "✓";
    position: absolute;
    left: 0;
    color: var(--primary-green);
    font-weight: bold;
  }

  .pricing-features li:last-child {
    border-bottom: none;
  }

  /* Timeline Section */
  .timeline-container {
    max-width: 800px;
    margin: 3rem auto 0;
    position: relative;
  }

  .timeline-container::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 4px;
    background: var(--primary-green);
    transform: translateX(-50%);
  }

  .timeline-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    position: relative;
  }

  .timeline-time {
    width: 45%;
    text-align: right;
    padding-right: 2rem;
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--primary-green);
  }

  .timeline-content {
    width: 45%;
    padding-left: 2rem;
  }

  .timeline-item::before {
    content: "";
    position: absolute;
    left: 50%;
    width: 20px;
    height: 20px;
    background: var(--accent-yellow);
    border-radius: 50%;
    transform: translateX(-50%);
    border: 4px solid var(--primary-green);
  }

  /* Charity Section */
  .charity-content {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 3rem;
    align-items: center;
    margin-top: 3rem;
  }

  .charity-info h3 {
    margin-bottom: 1.5rem;
  }

  .charity-logo {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .charity-logo img {
    max-width: 100%;
    max-height: 300px;
    border-radius: var(--border-radius);
  }

  /* CTA Section */
  .cta-section {
    background: var(--gradient-green);
    color: white;
    padding: 4rem 0;
    text-align: center;
    margin-top: 3rem;
  }

  .cta-content h2 {
    color: white;
    margin-bottom: 1rem;
  }

  .cta-content p {
    color: white;
    opacity: 0.9;
    font-size: 1.2rem;
    margin-bottom: 2rem;
  }

  /* Responsive Styles */
  @media (max-width: 768px) {
    .hero-details {
      flex-direction: column;
      gap: 1rem;
    }

    .info-grid,
    .pricing-grid {
      grid-template-columns: 1fr;
    }

    .pricing-card.featured {
      transform: none;
      order: -1;
    }

    .pricing-card.dinner-only {
      order: 1;
    }

    .timeline-container::before {
      left: 30px;
    }

    .timeline-item {
      flex-direction: column;
      align-items: flex-start;
    }

    .timeline-time,
    .timeline-content {
      width: 100%;
      text-align: left;
      padding-left: 60px;
      padding-right: 0;
    }

    .timeline-item::before {
      left: 30px;
    }

    .charity-content {
      grid-template-columns: 1fr;
    }

    .charity-logo {
      order: -1;
    }
  }

  @media (max-width: 480px) {
    .hero {
      padding: 4rem 0 2rem;
    }

    .hero-subtitle {
      font-size: 1.1rem;
    }

    .info-card,
    .pricing-card {
      padding: 1.5rem;
    }

    .info-card-icon {
      width: 60px;
      height: 60px;
      font-size: 2.5rem;
    }

    .price {
      font-size: 2rem;
    }
  }
</style>
