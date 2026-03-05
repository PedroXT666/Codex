class CooldownManager {
  constructor(defaultSeconds = 8) {
    this.defaultMs = defaultSeconds * 1000;
    this.cache = new Map();
  }

  check(userId, commandName, seconds = null) {
    const key = `${userId}:${commandName}`;
    const now = Date.now();
    const duration = (seconds ? seconds * 1000 : this.defaultMs);
    const expiresAt = this.cache.get(key) || 0;

    if (now < expiresAt) {
      return {
        onCooldown: true,
        remainingSeconds: Math.ceil((expiresAt - now) / 1000)
      };
    }

    this.cache.set(key, now + duration);
    return { onCooldown: false, remainingSeconds: 0 };
  }
}

module.exports = CooldownManager;
