<script lang="ts">
  let {
    name = "Aryan Kumar Chowdhury",
    id = "RCIN2379328980",
    imageUrl = "https://api.dicebear.com/7.x/avataaars/svg?seed=AryanKc&backgroundColor=f0f1f4",
  } = $props();
</script>

<div class="flex flex-col items-center p-8 pt-16">
  <img
    src={imageUrl}
    alt={name}
    class="w-32 aspect-3/4 mb-4 object-cover rounded-sm border border-border bg-white"
  />
  <h3 class="text-[1.3rem] font-bold text-black text-center leading-tight">
    {name}
  </h3>
  <p class="text-[0.95rem] text-[#8e959f] mt-1">{id}</p>
</div>
