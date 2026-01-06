<script lang="ts">
  export let onSubmit: (e: SubmitEvent) => void;
  export let id: string | undefined = undefined;
  export let noValidate: boolean = false;
</script>

<form
  on:submit|preventDefault={onSubmit}
  class="form"
  {id}
  novalidate={noValidate}
>
  <slot />
</form>

<style>
  .form {
    width: 100%;
  }
</style>
