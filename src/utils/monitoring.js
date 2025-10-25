/**
 * Application monitoring utilities
 * Supports multiple monitoring solutions
 */

// Simple performance tracking
export const trackPerformance = (metricName, startTime) => {
  const duration = Date.now() - startTime;
  console.log(`[Performance] ${metricName}: ${duration}ms`);
  
  // If New Relic is available
  if (window.newrelic) {
    window.newrelic.addPageAction(metricName, { duration });
  }
  
  return duration;
};

// Track user actions
export const trackUserAction = (actionName, attributes = {}) => {
  console.log(`[Action] ${actionName}`, attributes);
  
  if (window.newrelic) {
    window.newrelic.addPageAction(actionName, attributes);
  }
  
  // You can also add Google Analytics, Mixpanel, etc. here
  if (window.gtag) {
    window.gtag('event', actionName, attributes);
  }
};

// Track errors
export const trackError = (error, context = {}) => {
  console.error('[Error]', error, context);
  
  if (window.newrelic) {
    window.newrelic.noticeError(error, context);
  }
  
  // Could also send to your own error tracking service
};

// Simple analytics
export class PerformanceMonitor {
  constructor() {
    this.metrics = new Map();
  }
  
  start(metricName) {
    this.metrics.set(metricName, Date.now());
  }
  
  end(metricName) {
    const startTime = this.metrics.get(metricName);
    if (startTime) {
      const duration = Date.now() - startTime;
      this.metrics.delete(metricName);
      trackPerformance(metricName, startTime);
      return duration;
    }
    return null;
  }
  
  measure(metricName, fn) {
    this.start(metricName);
    const result = fn();
    this.end(metricName);
    return result;
  }
  
  async measureAsync(metricName, fn) {
    this.start(metricName);
    const result = await fn();
    this.end(metricName);
    return result;
  }
}

export const monitor = new PerformanceMonitor();