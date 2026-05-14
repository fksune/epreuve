<script lang="ts">
  import type { Snippet } from "svelte";
  import Card from "./Card.svelte";
  import { fade, fly } from "svelte/transition";

  interface Props {
    instruction: Snippet;
    instructionAction: Snippet;
  }

  let { instruction, instructionAction }: Props = $props();
</script>

<!-- in:fly={{ x: -50, duration: 400, delay: 400 }}
out:fly={{ x: 50, duration: 400 }} -->

<div
  class="flex flex-col min-h-0 scrolly"

  transition:fade
>
  <Card class="p-8 min-h-0 overflow-auto">
    {@render instruction()}
  </Card>

  <div class="flex justify-end mt-8 z-10 relative">
    {@render instructionAction()}
  </div>
</div>

<style>
  .scrolly {
    scrollbar-width: thin;
    scrollbar-color: #577568 transparent;
  }
</style>
