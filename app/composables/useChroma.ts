export const useChroma = () => {
  const colors = useState<Record<string, string>>('chroma-colors', () => ({}))

  const applyColors = async (newColors: Record<string, string>) => {
    for (const [key, value] of Object.entries(newColors)) {
      document.documentElement.style.setProperty(`--color-${key}`, value)
      colors.value[key] = value
    }
  }

  const fetchColors = async () => {
    return await $fetch('http://localhost:3001/api/colors')
  }

  async function saveColors(newColors: Record<string, string>) {
    await $fetch('http://localhost:3001/api/colors', { method: 'POST', body: newColors })
    await applyColors(newColors)
  }

  const init = async () => {
    const fetched = (await fetchColors()) as Record<string, string>
    await applyColors(fetched)
  }

  return { saveColors, fetchColors, applyColors, init, colors }
}
