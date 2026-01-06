<script lang="ts">
  export let variant: "default" | "elevated" | "featured" = "default";
  export let padding: "small" | "medium" | "large" = "medium";
  export let hoverable = false;
</script>

<div class="card {variant} {padding} {hoverable ? 'hoverable' : ''}">
  <slot />
</div>

<style>
  .card {
    background: var(--white);
    border-radius: var(--border-radius-large);
    box-shadow: var(--shadow);
    overflow: hidden;
    transition: var(--transition);
    border: 1px solid var(--border-light);
    position: relative;
  }

  .card::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gradient-green);
    opacity: 0;
    transition: var(--transition);
  }

  .card.hoverable:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-elevated);
  }

  .card.hoverable:hover::before {
    opacity: 1;
  }

  .card.elevated {
    box-shadow: var(--shadow-hover);
    background: var(--gradient-subtle);
  }

  .card.featured {
    border: 2px solid var(--accent-yellow);
    position: relative;
    overflow: hidden;
  }

  .card.featured::before {
    background: var(--gradient-green);
    height: 6px;
    opacity: 1;
  }

  .card.small {
    padding: 1rem;
  }

  .card.medium {
    padding: 1.5rem;
  }

  .card.large {
    padding: 2rem;
  }
</style>
