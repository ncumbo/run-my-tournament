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
  /* Button component styles */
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
    background-color: var(--primary-green);
    color: white;
    border: 2px solid var(--dark-green);
  }

  .btn-primary:hover {
    background-color: var(--light-green);
    border-color: var(--light-green);
    transform: translateY(-2px);
  }

  .btn-secondary {
    background-color: var(--accent-yellow);
    color: var(--dark-green);
    border: 2px solid var(--dark-yellow);
  }

  .btn-secondary:hover {
    background-color: var(--light-yellow);
    border-color: var(--dark-yellow);
    transform: translateY(-2px);
  }

  .btn-outline {
    background-color: transparent;
    color: var(--primary-green);
    border: 2px solid var(--primary-green);
  }

  .btn-outline:hover {
    background-color: var(--pale-green);
    transform: translateY(-2px);
  }

  .btn-ghost {
    background-color: transparent;
    color: var(--dark-green);
    border: none;
  }

  .btn-ghost:hover {
    background-color: var(--pale-green);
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

  /* Global styles for non-component buttons and links */
  :global(a.btn),
  :global(button.btn) {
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

  :global(a.btn::before),
  :global(button.btn::before) {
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

  :global(a.btn:hover::before),
  :global(button.btn:hover::before) {
    left: 100%;
  }

  :global(a.btn-primary),
  :global(button.btn-primary) {
    background-color: var(--primary-green);
    color: white;
    border: 2px solid var(--primary-green);
  }

  :global(a.btn-primary:hover),
  :global(button.btn-primary:hover) {
    background-color: var(--light-green);
    border-color: var(--light-green);
    transform: translateY(-2px);
  }

  :global(a.btn-secondary),
  :global(button.btn-secondary) {
    background-color: var(--accent-yellow);
    color: var(--dark-green);
    border: 2px solid var(--dark-yellow);
  }

  :global(a.btn-secondary:hover),
  :global(button.btn-secondary:hover) {
    background-color: var(--light-yellow);
    border-color: var(--dark-yellow);
    transform: translateY(-2px);
  }

  :global(a.btn-outline),
  :global(button.btn-outline) {
    background-color: transparent;
    color: var(--primary-green);
    border: 2px solid var(--primary-green);
  }

  :global(a.btn-outline:hover),
  :global(button.btn-outline:hover) {
    background-color: var(--pale-green);
    transform: translateY(-2px);
  }

  :global(a.btn-ghost),
  :global(button.btn-ghost) {
    background-color: transparent;
    color: var(--dark-green);
    border: none;
  }

  :global(a.btn-ghost:hover),
  :global(button.btn-ghost:hover) {
    background-color: var(--pale-green);
    transform: translateY(-1px);
  }

  :global(a.btn-large),
  :global(button.btn-large) {
    padding: 1.25rem 2.75rem;
    font-size: 1.125rem;
    border-radius: var(--border-radius-large);
  }

  :global(a.btn-small),
  :global(button.btn-small) {
    padding: 0.75rem 1.5rem;
    font-size: 0.9rem;
  }

  :global(a.btn-xl),
  :global(button.btn-xl) {
    padding: 1.5rem 3rem;
    font-size: 1.25rem;
    border-radius: var(--border-radius-large);
  }
</style>
