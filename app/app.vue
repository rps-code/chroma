<template>
  <div class="p-8 space-y-8">
    <div class="border-2 border-red-500 p-3 flex flex-col items-start gap-3">
      <p class="text-red-500 text-2xl font-bold">Karl's Chroma Admin Menu</p>
      <button
        class="underline"
        @click="saveColors({ primary: 'oklch(0.7 0.22 25)', secondary: 'oklch(0.65 0.2 145)', accent: 'oklch(0.75 0.18 75)' })"
      >
        Simulate changing colours from Admin
      </button>
      <button
        class="underline"
        @click="fetchColors().then(colors => applyColors(colors))"
      >
        Simulate getting colours from API
      </button>
    </div>
    <section>
      <p class="font-bold mb-2">Background</p>
      <div class="flex gap-2">
        <div class="bg-primary p-4 text-white">bg-primary</div>
        <div class="bg-secondary p-4 text-white">bg-secondary</div>
        <div class="bg-accent p-4 text-white">bg-accent</div>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Background Opacity</p>
      <div class="flex gap-2">
        <div class="bg-primary/25 p-4">bg-primary/25</div>
        <div class="bg-primary/50 p-4">bg-primary/50</div>
        <div class="bg-primary/75 p-4">bg-primary/75</div>
        <div class="bg-primary p-4">bg-primary/100</div>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Text</p>
      <div class="flex gap-4">
        <p class="text-primary text-xl font-bold">text-primary</p>
        <p class="text-secondary text-xl font-bold">text-secondary</p>
        <p class="text-accent text-xl font-bold">text-accent</p>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Text Opacity</p>
      <div class="flex gap-4">
        <p class="text-primary/25 text-xl font-bold">text-primary/25</p>
        <p class="text-primary/50 text-xl font-bold">text-primary/50</p>
        <p class="text-primary/75 text-xl font-bold">text-primary/75</p>
        <p class="text-primary text-xl font-bold">text-primary/100</p>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Border</p>
      <div class="flex gap-2">
        <div class="border-4 border-primary p-4">border-primary</div>
        <div class="border-4 border-secondary p-4">border-secondary</div>
        <div class="border-4 border-accent p-4">border-accent</div>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Border Opacity</p>
      <div class="flex gap-2">
        <div class="border-4 border-primary/25 p-4">border-primary/25</div>
        <div class="border-4 border-primary/50 p-4">border-primary/50</div>
        <div class="border-4 border-primary/75 p-4">border-primary/75</div>
        <div class="border-4 border-primary p-4">border-primary/100</div>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Hover</p>
      <div class="flex gap-2">
        <button class="bg-primary/50 hover:bg-primary p-4 transition-colors">hover:bg-primary</button>
        <button class="text-primary/50 hover:text-primary p-4 transition-colors font-bold">hover:text-primary</button>
        <button class="border-4 border-primary/50 hover:border-primary p-4 transition-colors">hover:border-primary</button>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Ring</p>
      <div class="flex gap-2">
        <div class="ring-4 ring-primary p-4">ring-primary</div>
        <div class="ring-4 ring-secondary p-4">ring-secondary</div>
        <div class="ring-4 ring-accent p-4">ring-accent</div>
      </div>
    </section>
  </div>
</template>

<script setup>
  const { applyColors, init, fetchColors } = useChroma()

  // We NEED to initialise Chroma on app load to apply the saved colors from the API
  onMounted(() => init())

  async function saveColors(newColors) {
    applyColors(newColors)
  }
</script>
