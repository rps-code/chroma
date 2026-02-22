export const useChroma = () => {
  interface ChromaColorSet {
    [title: string]: `oklch(${string})`
  }

  const colors = useState<ChromaColorSet>('chroma-colors', () => ({}))

  const applyColors = async (newColors: ChromaColorSet) => {
    for (const [key, value] of Object.entries(newColors)) {
      document.documentElement.style.setProperty(`--color-${key}`, value)
      colors.value[key] = value
    }
  }

  const fetchColors = async (): Promise<ChromaColorSet> => {
    return await $fetch('http://localhost:3001/api/colors')
  }

  async function saveColors(newColors: ChromaColorSet) {
    await $fetch('http://localhost:3001/api/colors', { method: 'POST', body: newColors })
    await applyColors(newColors)
  }

  const init = async () => {
    const fetchedColors = await fetchColors()
    await applyColors(fetchedColors)
  }

  return { saveColors, fetchColors, applyColors, init, colors }
}
