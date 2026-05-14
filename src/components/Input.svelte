<script lang="ts">
  import type { Component } from 'svelte';
  import { Eye, EyeOff } from '@lucide/svelte/icons';

  let {
    type = 'text',
    placeholder = '',
    value = $bindable(''),
    Icon,
    ...rest
  }: {
    type?: 'text' | 'password' | 'email' | 'number' | string;
    placeholder?: string;
    value: string;
    Icon?: Component;
    [key: string]: any;
  } = $props();

  let showPassword = $state(false);
  let currentType = $derived(type === 'password' ? (showPassword ? 'text' : 'password') : type);

  function togglePassword() {
    showPassword = !showPassword;
  }
</script>

<div class="flex border border-border rounded-sub-lg overflow-hidden focus-within:border-accent transition-colors bg-white">
  <!-- Leading Icon -->
  {#if Icon}
    <div class="min-w-14 text-accent border-r border-border grid place-items-center">
      <Icon size={16} strokeWidth={2} />
    </div>
  {/if}

  <!-- Input Field -->
  <input
    type={currentType}
    {placeholder}
    bind:value
    class="w-full py-3 px-4 outline-none text-gray-700 placeholder-[#b4b8bf] text-[0.95rem]"
    {...rest}
  />

  <!-- Trailing Password Toggle -->
  {#if type === 'password'}
    <button
      type="button"
      class="w-14 grid place-items-center text-accent"
      onclick={togglePassword}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      {#if showPassword}
        <EyeOff class="w-[1.2rem] h-[1.2rem]" strokeWidth={1.5} />
      {:else}
        <Eye class="w-[1.2rem] h-[1.2rem]" strokeWidth={1.5} />
      {/if}
    </button>
  {/if}
</div>