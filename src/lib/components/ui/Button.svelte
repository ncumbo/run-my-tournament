<script lang="ts">
  export let variant: "primary" | "secondary" | "outline" | "ghost" = "primary";
  export let size: "small" | "medium" | "large" | "xl" = "medium";
  export let type: "button" | "submit" | "reset" = "button";
  export let disabled = false;
  export let fullWidth = false;
  export let onclick: (() => void) | null = null;
</script>

<button
  {type}
  class="btn btn-{variant} btn-{size} {fullWidth ? 'full-width' : ''}"
  {disabled}
  on:click={onclick ? () => onclick!() : undefined}
>
  <slot />
</button>

<style>
  .btn {
    display: inline-block;
    border: none;
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    text-align: center;
    cursor: pointer;
    transition: var(--transition);
    margin: 0.5rem;
    font-family: inherit;
    position: relative;
    overflow: hidden;
  }

  .btn::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    transition: left 0.5s;
  }

  .btn:hover::before {
    left: 100%;
  }

  .btn-primary {
    background: var(--gradient-green);
    color: var(--white);
    border: 2px solid transparent;
    box-shadow: var(--shadow);
  }

  .btn-primary:hover {
    background: linear-gradient(
      135deg,
      var(--dark-green),
      var(--primary-green)
    );
    transform: translateY(-2px);
    box-shadow: var(--shadow-green);
  }

  .btn-secondary {
    background: var(--gradient-blue);
    color: var(--white);
    border: 2px solid transparent;
    box-shadow: var(--shadow);
  }

  .btn-secondary:hover {
    background: linear-gradient(
      135deg,
      var(--dark-blue),
      var(--secondary-blue)
    );
    transform: translateY(-2px);
    box-shadow: var(--shadow-blue);
  }

  .btn-outline {
    background: transparent;
    color: var(--primary-green);
    border: 2px solid var(--primary-green);
    position: relative;
    overflow: hidden;
  }

  .btn-outline:hover {
    background: var(--primary-green);
    color: var(--white);
    transform: translateY(-1px);
    box-shadow: var(--shadow);
  }

  .btn-ghost {
    background: rgba(255, 255, 255, 0.1);
    color: var(--white);
    border: 2px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
  }

  .btn-ghost:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.4);
    transform: translateY(-1px);
  }

  .btn-small {
    padding: 0.75rem 1.5rem;
    font-size: 0.9rem;
  }

  .btn-medium {
    padding: 1rem 2rem;
    font-size: 1rem;
  }

  .btn-large {
    padding: 1.25rem 2.75rem;
    font-size: 1.125rem;
    border-radius: var(--border-radius-large);
  }

  .btn-xl {
    padding: 1.5rem 3rem;
    font-size: 1.25rem;
    border-radius: var(--border-radius-large);
  }

  .full-width {
    width: 100%;
    display: block;
  }

  .btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .btn:disabled:hover {
    transform: none;
    box-shadow: var(--shadow);
  }
</style>
