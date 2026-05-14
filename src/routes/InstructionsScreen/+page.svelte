<script lang="ts">
  import { ChevronLeft, ChevronRight } from "@lucide/svelte";

  import Card from "../../components/Card.svelte";
  import ProfileSnippet from "../../components/ProfileSnippet.svelte";
  import Select from "../../components/Select.svelte";
  import StatusIndicator from "../../components/StatusIndicator.svelte";
  import StepBadge from "../../components/StepBadge.svelte";

  import Button from "../../components/Button.svelte";
  import InstructionManual from "../../components/InstructionManual.svelte";
  import { generalInstructions, paletteGuide } from "../../data";

  let currentStep = $state(1);

  function handleNext() {
    currentStep = 2;
  }
</script>

<div class="h-screen p-8 flex justify-center gap-8">
  <!-- Instruction Section -->
  <div class="flex-1 flex flex-col gap-8">
    <!-- Instruction Header -->
    <Card
      class="p-5 px-6 flex justify-between items-center z-10 relative bg-white"
    >
      <h1 class="text-[1.6rem] font-bold text-[#4e6f5c]">Instructions</h1>
      <Select />
    </Card>

    <!-- Instruction Manuals -->

    {#if currentStep === 1}
      {#snippet generalInstructionSnip()}
        <h2 class="text-[1.3rem] font-bold text-[#5d7c6b] mb-6">
          General Instructions
        </h2>

        <div class="flex flex-col pl-8 space-y-6">
          {#each generalInstructions as instruction, index}
            {#if index > 0}
              <hr class="border-border" />
            {/if}

            <div class="flex gap-4">
              <StepBadge number={instruction.id} />
              <div class="flex-1">
                <h3 class="font-bold text-gray-800 text-[1rem] mb-2">
                  {instruction.title}
                </h3>
                <p class="text-gray-600 text-[0.95rem] leading-relaxed mb-4">
                  {@html instruction.content}
                </p>

                {#if instruction.hasPalette}
                  <div class="flex flex-col gap-3 my-5">
                    {#each paletteGuide as item}
                      <div class="flex items-center gap-4">
                        <StatusIndicator {...item} />
                        <span class="text-gray-600 text-[0.95rem]">
                          {@html item.text}
                        </span>
                      </div>
                    {/each}
                  </div>
                  {#if instruction.postContent}
                    <p class="text-gray-600 text-[0.95rem] leading-relaxed">
                      {@html instruction.postContent}
                    </p>
                  {/if}
                {/if}
              </div>
            </div>
          {/each}
        </div>
      {/snippet}
      {#snippet generalInstructionActionSnip()}
        <Button
          onclick={handleNext}
          class="bg-[#5d7c6b] hover:bg-[#4d6b5a] text-white px-6 py-2 rounded-sm font-medium transition-colors flex items-center gap-2 shadow-sm"
        >
          next <ChevronRight class="w-4 h-4" />
        </Button>
      {/snippet}
      <InstructionManual
        instruction={generalInstructionSnip}
        instructionAction={generalInstructionActionSnip}
      />
    {/if}
    {#if currentStep === 2}
      {#snippet otherInstructionSnip()}
        <h2 class="text-[1.3rem] font-bold text-[#5d7c6b] mb-6">
          Other Instructions
        </h2>
        <p class="text-gray-600">
          Please read the specific subject instructions carefully...
        </p>
      {/snippet}
      {#snippet otherInstructionActionSnip()}
        <Button
          onclick={() => (currentStep = 1)}
          class="bg-[#5d7c6b] hover:bg-[#4d6b5a] text-white px-6 py-2 rounded-sm font-medium transition-colors flex items-center gap-2 shadow-sm
          mr-4"
        >
          prev <ChevronLeft size={16} />
        </Button>
        <Button
          onclick={handleNext}
          class="bg-[#5d7c6b] hover:bg-[#4d6b5a] text-white px-6 py-2 rounded-sm font-medium transition-colors flex items-center gap-2 shadow-sm
          mr-4"
        >
          next <ChevronRight size={16} />
        </Button>
        <label class="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" class="w-5 h-5 accent-[#5d7c6b]" />
          <span class="text-gray-700 font-medium text-sm"
            >I have read and understood the instructions.</span
          >
        </label>
      {/snippet}
      <InstructionManual
        instruction={otherInstructionSnip}
        instructionAction={otherInstructionActionSnip}
      />
    {/if}
  </div>

  <!-- Profile Section -->
  <div class="w-sm">
    <Card class="h-[calc(100dvh-64px)]">
      <ProfileSnippet />
    </Card>
  </div>
</div>
