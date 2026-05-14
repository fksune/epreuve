<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
    type?: "button" | "submit" | "reset";
    onclick?: (e: MouseEvent) => void;
    class?: string;
    disabled?: boolean;
  }

  let { 
    children, 
    type = "button", 
    onclick, 
    class: className = '', 
    disabled = false,
    ...rest 
  }: Props = $props();

  const shadowStyle = "box-shadow: 2px 3px 4px rgba(86, 117, 104, 0.24), inset 1px 2px 1px rgba(208, 220, 215, 0.24), inset -2px -2px 2px #506D61;";
</script>

<button
  {type}
  {onclick}
  {disabled}
  style={shadowStyle}
  class="
    flex items-center justify-center gap-2
    bg-[#5d7c6b] hover:bg-[#4d6b5a] active:scale-[0.98]
    text-white py-2.5 px-4 rounded-sub-lg 
    font-medium transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
    {className}
  "
  {...rest}
>
  {@render children()}
</button>