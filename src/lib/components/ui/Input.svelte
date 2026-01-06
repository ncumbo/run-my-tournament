<script lang="ts">
  export let type: "text" | "email" | "password" | "number" | "tel" | "date" =
    "text";
  export let id: string;
  export let name: string = id;
  export let value: string = "";
  export let placeholder: string = "";
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let error: string | null = null;
  export let min: string | number | null = null;
  export let max: string | number | null = null;
  export let pattern: string | null = null;
</script>

<div class="input-wrapper">
  <input
    {type}
    {id}
    {name}
    bind:value
    {placeholder}
    {required}
    {disabled}
    class:error={!!error}
    min={min !== null ? min : undefined}
    max={max !== null ? max : undefined}
    pattern={pattern !== null ? pattern : undefined}
  />
  {#if error}
    <div class="error-message">{error}</div>
  {/if}
</div>

<style>
  .input-wrapper {
    position: relative;
    width: 100%;
    margin-bottom: 0.5rem;
  }

  input {
    width: 100%;
    padding: 1rem;
    border: 2px solid var(--light-gray);
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-family: inherit;
    transition: var(--transition);
    background-color: var(--white);
  }

  input:focus {
    outline: none;
    border-color: var(--primary-green);
    box-shadow: 0 0 0 3px rgba(25, 128, 56, 0.1);
  }

  input.error {
    border-color: #dc3545;
  }

  .error-message {
    color: #dc3545;
    font-size: 0.9rem;
    margin-top: 0.5rem;
  }

  input:disabled {
    background-color: var(--light-gray);
    cursor: not-allowed;
    opacity: 0.7;
  }
</style>
