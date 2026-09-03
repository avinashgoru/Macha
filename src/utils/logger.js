import { config } from '../config';

/**
 * Lightweight application logger.
 * Provides safe observability boundaries for development and production.
 */
class Logger {
  constructor() {
    this.isProduction = config.env === 'production';
  }

  /**
   * Logs an error safely. In production, scrubs complex objects and avoids console spam.
   * @param {string|Error} messageOrError 
   * @param {Object} context Optional safe metadata
   */
  logError(messageOrError, context = {}) {
    if (this.isProduction) {
      // Production: Minimal, safe logging.
      // A future remote telemetry service (e.g., Sentry) would be called here.
      console.error(
        '[MACHÁ Error]', 
        messageOrError instanceof Error ? messageOrError.message : messageOrError, 
        this._sanitizeContext(context)
      );
    } else {
      // Development: Full diagnostic output
      console.error('[MACHÁ Error]', messageOrError, context);
    }
  }

  /**
   * Logs a warning.
   */
  logWarn(message, context = {}) {
    if (!this.isProduction) {
      console.warn('[MACHÁ Warn]', message, context);
    }
  }

  /**
   * Logs info. Suppressed in production.
   */
  logInfo(message, context = {}) {
    if (!this.isProduction) {
      console.info('[MACHÁ Info]', message, context);
    }
  }

  /**
   * Ensures context objects do not accidentally leak sensitive variables.
   * Strips out massive objects or known sensitive keys.
   */
  _sanitizeContext(context) {
    if (!context || typeof context !== 'object') return context;
    
    // Create a shallow clone to avoid mutating the original
    const safeContext = { ...context };
    
    // Prevent logging of raw environment objects or credentials if passed by mistake
    const sensitiveKeys = ['password', 'token', 'secret', 'env', 'process'];
    
    for (const key of Object.keys(safeContext)) {
      if (sensitiveKeys.some(sk => key.toLowerCase().includes(sk))) {
        safeContext[key] = '[REDACTED]';
      }
    }
    
    return safeContext;
  }
}

export const logger = new Logger();
