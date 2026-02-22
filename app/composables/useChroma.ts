export const useChroma = () => {
  const applyColors = (colors: Record<string, string>) => {
    for (const [key, oklch] of Object.entries(colors)) {
      document.documentElement.style.setProperty(`--color-${key}`, oklch)
    }
  }

  const fetchColors = async () => {
    // This will be an actual API call in a real app, but we'll hardcode it for this demo

    return {
      primary: 'oklch(0.6 0.2 250)',
      secondary: 'oklch(0.65 0.15 200)',
      accent: 'oklch(0.75 0.18 85)'
    }
  }

  const init = async () => {
    const colors = await fetchColors()
    applyColors(colors)
  }

  return { applyColors, fetchColors, init }
}
