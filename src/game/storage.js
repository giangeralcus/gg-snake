const STORAGE_KEY = "gg-snake:profile:v1";

export const DEFAULT_SETTINGS = Object.freeze({
  startingSpeed: 3,
  autoRamp: true,
  sound: true,
});

export const DEFAULT_PROFILE = Object.freeze({
  bestScore: 0,
  settings: DEFAULT_SETTINGS,
});

function sanitizeSettings(value = {}) {
  const parsedSpeed = Number(value.startingSpeed);

  return {
    startingSpeed:
      Number.isInteger(parsedSpeed) && parsedSpeed >= 1 && parsedSpeed <= 5
        ? parsedSpeed
        : DEFAULT_SETTINGS.startingSpeed,
    autoRamp:
      typeof value.autoRamp === "boolean"
        ? value.autoRamp
        : DEFAULT_SETTINGS.autoRamp,
    sound:
      typeof value.sound === "boolean" ? value.sound : DEFAULT_SETTINGS.sound,
  };
}
function sanitizeProfile(value = {}) {
  return {
    bestScore:
      Number.isFinite(value.bestScore) && value.bestScore >= 0
        ? Math.floor(value.bestScore)
        : 0,
    settings: sanitizeSettings(value.settings),
  };
}

export function loadProfile(storage) {
  try {
    const targetStorage = storage ?? globalThis.localStorage;
    const saved = targetStorage?.getItem(STORAGE_KEY);
    return saved ? sanitizeProfile(JSON.parse(saved)) : sanitizeProfile();
  } catch {
    return sanitizeProfile();
  }
}

export function saveProfile(profile, storage) {
  const safeProfile = sanitizeProfile(profile);

  try {
    const targetStorage = storage ?? globalThis.localStorage;
    targetStorage?.setItem(STORAGE_KEY, JSON.stringify(safeProfile));
  } catch {
    // The game remains playable if storage is blocked or full.
  }

  return safeProfile;
}
