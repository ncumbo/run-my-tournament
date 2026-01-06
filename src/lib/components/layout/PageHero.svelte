<script lang="ts">
  export let title: string;
  export let subtitle: string | null = null;
  export let backgroundImage: string | null = null;
  export let textColor: "light" | "dark" = "light";
</script>

<section
  class="page-hero {textColor}"
  style={backgroundImage ? `background-image: url(${backgroundImage})` : ""}
>
  <div class="container">
    <div class="hero-content">
      <h1>{title}</h1>
      {#if subtitle}
        <p class="hero-subtitle">{subtitle}</p>
      {/if}
      <slot />
    </div>
  </div>
</section>

<style>
  .page-hero {
    background: var(--gradient-green);
    color: white;
    padding: 6rem 0 4rem;
    text-align: center;
    position: relative;
    overflow: hidden;
    background-size: cover;
    background-position: center;
  }

  .page-hero::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2));
    z-index: 1;
  }

  .page-hero.dark {
    color: var(--text-dark);
  }

  .page-hero.dark::before {
    background: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.7),
      rgba(255, 255, 255, 0.5)
    );
  }

  .hero-content {
    position: relative;
    z-index: 2;
  }

  .hero-content h1 {
    color: inherit;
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

  .dark .hero-subtitle {
    color: var(--primary-green);
  }

  @media (max-width: 768px) {
    .page-hero {
      padding: 4rem 0 3rem;
    }

    .hero-subtitle {
      font-size: 1.2rem;
    }
  }

  @media (max-width: 480px) {
    .page-hero {
      padding: 3rem 0 2rem;
    }

    .hero-subtitle {
      font-size: 1.1rem;
    }
  }
</style>
