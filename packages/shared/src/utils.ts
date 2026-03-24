/**
 * Get the extension display name.
 * This is a shared utility that can be used across all packages.
 */
export function getExtensionName(): string {
  return 'My VSCode Extension';
}

/**
 * Format a message with a prefix.
 * Example shared helper to demonstrate cross-package usage.
 */
export function formatMessage(message: string): string {
  return `[${getExtensionName()}] ${message}`;
}
