function getTypeToken(type) {
  return `--pokemon-type-${type.toLowerCase()}`
}

export function getTypeColor(type) {
  return `var(${getTypeToken(type)}, var(--color-neutral))`
}

export function getTypeTextColor(type) {
  return `var(${getTypeToken(type)}-text, var(--color-text-on-solid))`
}
