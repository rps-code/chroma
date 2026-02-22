export const useChroma = () => {
  const colors = useState<Record<string, string>>('chroma-colors', () => ({
    primary: 'oklch(0.6 0.2 250)',
    secondary: 'oklch(0.65 0.15 200)',
    accent: 'oklch(0.75 0.18 85)'
  }))

  const applyColors = async (newColors: Record<string, string>) => {
    const newKeys = Object.keys(newColors).filter(key => !(key in colors.value))

    if (newKeys.length > 0) {
      await $fetch('http://localhost:3001/api/colors/register', {
        method: 'POST',
        body: { keys: newKeys, colors: newColors }
      })
    }

    for (const [key, value] of Object.entries(newColors)) {
      document.documentElement.style.setProperty(`--color-${key}`, value)
      colors.value[key] = value
    }
  }

  const fetchColors = async () => {
    return await $fetch('http://localhost:3001/api/colors')
  }

  const getNewKeys = (incoming: Record<string, string>) => Object.keys(incoming).filter(key => !(key in colors.value))

  async function saveColors(newColors: Record<string, string>) {
    console.log('newColors: ', newColors)
    const newKeys = getNewKeys(newColors)
    console.log('newKeys: ', newKeys)

    if (newKeys.length > 0) {
      await $fetch('http://localhost:3001/api/colors/register', {
        method: 'POST',
        body: { keys: newKeys, colors: newColors }
      })
    }

    await $fetch('http://localhost:3001/api/colors', { method: 'POST', body: newColors })
    await applyColors(newColors)
  }

  const init = async () => {
    const fetched = (await fetchColors()) as Record<string, string>
    await applyColors(fetched)
  }

  return { saveColors, fetchColors, applyColors, init, colors }
}
