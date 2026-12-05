// Strict authorization list for Multi-Language & i18n Control
// Controlled exclusively by Dhiraj Gaikwad, Vivek Pawar, and Kaustubh Ronge

export const LANGUAGE_CONTROLLER_EMAILS = new Set([
  'dhirajgaikwad3399@gmail.com',
  'vivekpawar932564@gmail.com',
  'kaustubhronge25@gmail.com',
]);

export const LANGUAGE_CONTROLLER_IDS = new Set([
  'dhiraj-gaikwad',
  'vivek-pawar',
  'kaustubh-ronge',
]);

const CONTROLLER_FIRST_NAMES = new Set(['dhiraj', 'vivek', 'kaustubh']);

export function isLanguageControllerEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return LANGUAGE_CONTROLLER_EMAILS.has(email.toLowerCase().trim());
}

export function isLanguageControllerUser(user) {
  if (!user || typeof user !== 'object') return false;

  if (user.email && isLanguageControllerEmail(user.email)) {
    return true;
  }

  if (user.id && LANGUAGE_CONTROLLER_IDS.has(String(user.id).toLowerCase().trim())) {
    return true;
  }

  if (user.name && typeof user.name === 'string') {
    const firstWord = user.name.trim().toLowerCase().split(/\s+/)[0];
    if (CONTROLLER_FIRST_NAMES.has(firstWord)) {
      return true;
    }
  }

  return false;
}
