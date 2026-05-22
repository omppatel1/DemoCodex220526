const { getOptionalEnv, getRequiredEnv } = require('../utils/env');

const users = {
  standardUser: {
    username: getRequiredEnv('USER_EMAIL'),
    password: getRequiredEnv('USER_PASSWORD')
  },
  lockedOutUser: {
    username: getOptionalEnv('LOCKED_OUT_USER_EMAIL'),
    password: getOptionalEnv('LOCKED_OUT_USER_PASSWORD') || getOptionalEnv('USER_PASSWORD')
  },
  problemUser: {
    username: getOptionalEnv('PROBLEM_USER_EMAIL'),
    password: getOptionalEnv('PROBLEM_USER_PASSWORD') || getOptionalEnv('USER_PASSWORD')
  },
  performanceGlitchUser: {
    username: getOptionalEnv('PERFORMANCE_GLITCH_USER_EMAIL'),
    password: getOptionalEnv('PERFORMANCE_GLITCH_USER_PASSWORD') || getOptionalEnv('USER_PASSWORD')
  },
  errorUser: {
    username: getOptionalEnv('ERROR_USER_EMAIL'),
    password: getOptionalEnv('ERROR_USER_PASSWORD') || getOptionalEnv('USER_PASSWORD')
  },
  visualUser: {
    username: getOptionalEnv('VISUAL_USER_EMAIL'),
    password: getOptionalEnv('VISUAL_USER_PASSWORD') || getOptionalEnv('USER_PASSWORD')
  },
  invalidUser: {
    username: getOptionalEnv('INVALID_USER_EMAIL') || `invalid-user-${Date.now()}`,
    password: getOptionalEnv('INVALID_USER_PASSWORD') || `invalid-password-${Date.now()}`
  }
};

module.exports = { users };
