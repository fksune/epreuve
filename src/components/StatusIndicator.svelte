<script lang="ts">
  let { count, bgClass, textClass, borderClass = 'border-transparent' } = $props();
</script>

<div class={`flex-shrink-0 w-[2.1rem] h-[2.1rem] rounded-sm flex items-center justify-center text-[0.85rem] font-bold border ${bgClass} ${textClass} ${borderClass}`}>
  {count}
</div>