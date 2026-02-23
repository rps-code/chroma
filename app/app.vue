<template>
  <div class="p-8 space-y-8">
    <div class="border-2 border-red-500 p-3 flex flex-col items-start gap-3">
      <p class="text-red-500 text-2xl font-bold">Chroma Admin Menu</p>

      <div class="flex flex-col gap-3 w-full">
        <div
          v-for="(color, key) in colors"
          :key="key"
          class="flex items-center gap-3"
        >
          <label class="w-24 text-sm">{{ key }}</label>
          <input
            type="color"
            :value="oklchToHex(color.oklch)"
            @input="e => updateColor(key, e.target)"
            class="w-10 h-10 cursor-pointer rounded border"
          />
          <div class="flex flex-col">
            <span class="text-xs text-black">{{ color.name }}</span>
            <span class="text-xs text-gray-800">{{ color.description }}</span>
            <span class="text-xs text-gray-500">{{ color.oklch }}</span>
          </div>
        </div>
        <button
          class="underline text-left"
          @click="saveColors(colors)"
        >
          Save Colours to API
        </button>
      </div>

      <hr class="w-full border-red-500" />

      <button
        class="underline"
        @click="simulateAdditionalColors"
      >
        Simulate adding additional colours from palette editor
      </button>
    </div>

    <section>
      <p class="font-bold mb-2">Background</p>
      <div class="flex gap-2">
        <div class="bg-primary p-4 text-white">bg-primary</div>
        <div class="bg-secondary p-4 text-white">bg-secondary</div>
        <div class="bg-accent p-4 text-white">bg-accent</div>
        <div class="bg-tertiary p-4 text-slate-300">bg-tertiary</div>
        <div class="bg-clear-inverse p-4 text-slate-300">bg-clear-inverse</div>
      </div>
    </section>

    <section>
      <p class="font-bold mb-2">Opacity</p>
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
        <p class="text-tertiary text-xl font-bold">text-tertiary</p>
        <p class="text-clear-inverse text-xl font-bold">text-clear-inverse</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
  import type { ChromaColorSet } from '~/types/types'
  // @ts-ignore
  import { formatHex, oklch, parse } from 'culori'

  const { saveColors, init, applyColors, colors } = useChroma()

  // Convert oklch string to hex for the color input.. just temp because native colour picker doesn't support oklch :(
  const oklchToHex = (value: string) => {
    return formatHex(parse(value))
  }

  const updateColor = (key: string, hex: HTMLInputElement) => {
    if (!hex) return

    const converted = oklch(parse(hex.value))

    const str = `oklch(${converted.l.toFixed(2)} ${converted.c.toFixed(2)} ${converted.h?.toFixed(0) ?? 0})`

    applyColors({
      [key]: { ...colors.value[key], oklch: str }
    } as ChromaColorSet)
  }

  const simulateAdditionalColors = () => {
    const newColors: ChromaColorSet = {
      tertiary: {
        oklch: 'oklch(0.7 0.1 300)',
        name: 'Tertiary',
        description: 'Used for tertiary elements and accents.'
      },
      'clear-inverse': {
        oklch: 'oklch(0.8 0.05 50)',
        name: 'Clear Inverse',
        description: 'Used for clear inverse elements and accents.'
      }
    }

    applyColors(newColors)
  }

  onMounted(async () => {
    await init()
  })
</script>
