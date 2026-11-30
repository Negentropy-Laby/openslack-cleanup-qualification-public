export function greetName(name) {
  if (typeof name !== 'string' || name.trim() === '') {
    return 'Hello, guest!';
  }

  return `Hello, ${name.trim()}!`;
}
