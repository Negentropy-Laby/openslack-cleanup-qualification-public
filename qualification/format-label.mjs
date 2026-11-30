export function formatLabel(value) {
  if (typeof value !== 'string') {
    return 'untitled';
  }

  const trimmed = value.trim();
  if (trimmed === '') {
    return 'untitled';
  }

  return trimmed.toLowerCase().replace(/\s+/g, ' ');
}
