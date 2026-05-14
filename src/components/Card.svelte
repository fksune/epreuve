<script lang="ts">
  let { children, class: className = '' } = $props();
</script>

<div class={`bg-white border border-border rounded-md ${className}`}>
  {@render children()}
</div>