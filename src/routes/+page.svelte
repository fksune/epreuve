<script lang="ts">
  import { User, Lock } from "@lucide/svelte/icons";
  import Button from "../components/Button.svelte";
  import CreditBanner from "../components/CreditBanner.svelte";
  import Input from "../components/Input.svelte";
  import { goto } from "$app/navigation";

  let registrationNo = $state("");
  let password = $state("");
  let showPassword = $state(false);

  function togglePassword() {
    showPassword = !showPassword;
  }

  function handleLogin(e: Event) {
    e.preventDefault();
    console.log("Logging in with:", { registrationNo, password });
  }
</script>

<!-- Main Container: Light grey background, full height -->
<div class="min-h-screen flex flex-col bg-[#f4f5f7] font-sans">
  <!-- Top Banner -->
  <header
    class="bg-white border border-border mx-4 mt-4 p-2 flex justify-center items-center rounded-lg"
  >
    <img
      src="https://placehold.co/400x50/white/e2e8f0?text=Tamil+Nadu+Public+Service+Commission"
      alt="TNPSC Logo"
      class="h-full object-contain"
    />
  </header>

  <!-- Candidate Information Bar -->
  <section
    class="bg-white border border-border mx-4 mt-3 p-4 flex justify-between items-center rounded-lg"
  >
    <!-- Left Side: System Details -->
    <div class="pl-2">
      <div class="text-[#c1c5cb] text-sm font-medium">System Name</div>
      <div class="text-[2.75rem] leading-none font-bold text-[#4e6f5c] mt-1">
        C041
      </div>
      <div class="text-[#9ca3af] text-xs italic mt-3">
        Kindly contact the invigilator in case of any discrepancies in the
        displayed Name or Photograph
      </div>
    </div>

    <!-- Right Side: Candidate Details & Avatar -->
    <div class="flex items-center gap-4 pr-2">
      <div class="text-right">
        <div class="font-bold text-accent text-nowrap text-[1.1rem]">
          Aryan Kumar Chowdhury
        </div>
        <div class="text-[#a5aab1] text-sm italic my-0.5">appearing in</div>
        <div class="font-bold text-accent text-nowrap text-[1.1rem]">
          National Qualifier Test (NQT)
        </div>
      </div>

      <!-- Avatar Outline & Image -->
      <img
        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aryan&backgroundColor=f0f1f4"
        alt="Candidate Avatar"
        class="h-32 w-full object-cover border border-border rounded-lg bg-white"
      />
    </div>
  </section>

  <!-- Main Login Area -->
  <main class="flex-1 flex items-center justify-center p-4">
    <div class="bg-white border border-border rounded-lg p-8 w-full max-w-105">
      <h2 class="text-[1.4rem] font-bold text-[#4e6f5c] mb-6">Log In</h2>

      <form onsubmit={handleLogin} class="space-y-5">
        <!-- Registration No Input -->
        <Input
          Icon={User}
          placeholder="registration no."
          bind:value={registrationNo}
        />

        <!-- Password Input -->
        <Input
          Icon={Lock}
          type="password"
          placeholder="password"
          bind:value={password}
        />

        <!-- Log In Button -->
        <Button onclick={() => goto("/InstructionsScreen")} class="w-full">
          Log In
        </Button>
      </form>
    </div>
  </main>

  <!-- Footer -->
  <CreditBanner />
</div>
