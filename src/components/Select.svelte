<script lang="ts">
  let { options = ['English'], value = $bindable('English') } = $props();
</script>

<div class="flex items-center space-x-3">
  <span class="text-sm text-gray-500">view in:</span>
  <select 
    bind:value 
    class="border border-border rounded-lg text-sm text-body-text py-1.5 px-3 bg-primary outline-none focus:border-[#4e6f5c] min-w-30 cursor-pointer"
  >
    {#each options as option}
      <option value={option}>{option}</option>
    {/each}
  </select>
</div>