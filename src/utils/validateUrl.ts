export function validateUrl(value: string): { valid: boolean; error?: string } {
  const trimmed = value.trim()
  if (!trimmed) {
    return { valid: false, error: 'URL obligatoire.' }
  }
  if (!/^https?:\/\//i.test(trimmed)) {
    return { valid: false, error: "L'URL doit commencer par http:// ou https://." }
  }
  try {
    // eslint-disable-next-line no-new
    new URL(trimmed)
  } catch {
    return { valid: false, error: "Le format de l'URL est invalide." }
  }
  return { valid: true }
}

