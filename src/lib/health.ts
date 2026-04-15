import { checkDbConnection, disconnectDb } from './db';
import { checkQueueConnection, closeQueues } from './queue';
import { checkIntegrationHealth } from './integrations';
import { logger } from './logging';

export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  services: Record<string, { status: boolean; message?: string }>;
}

export async function checkSystemHealth(): Promise<HealthStatus> {
  const log = logger.child({ context: 'health' });
  const services: Record<string, { status: boolean; message?: string }> = {};

  try {
    // Check database
    const dbOk = await checkDbConnection();
    services.database = { status: dbOk, message: dbOk ? 'Connected' : 'Connection failed' };
  } catch (err) {
    log.error('DB health check failed:', err);
    services.database = { status: false, message: 'Error during check' };
  }

  try {
    // Check queue/Redis
    const queueOk = await checkQueueConnection();
    services.queue = { status: queueOk, message: queueOk ? 'Connected' : 'Connection failed' };
  } catch (err) {
    log.error('Queue health check failed:', err);
    services.queue = { status: false, message: 'Error during check' };
  }

  try {
    // Check integrations
    const integrationsHealth = await checkIntegrationHealth();
    services.integrations = {
      status: Object.values(integrationsHealth).every((v) => v),
      message: 'All configured',
    };
  } catch (err) {
    log.error('Integration health check failed:', err);
    services.integrations = { status: false, message: 'Error during check' };
  }

  const allHealthy = Object.values(services).every((s) => s.status);
  const status = allHealthy ? 'healthy' : 'degraded';

  const health: HealthStatus = {
    status,
    timestamp: new Date().toISOString(),
    services,
  };

  log.info('System health check complete', health);

  return health;
}

export async function gracefulShutdown() {
  const log = logger.child({ context: 'shutdown' });

  log.info('Starting graceful shutdown...');

  try {
    await disconnectDb();
    log.info('Database disconnected');
  } catch (err) {
    log.error('Error disconnecting database:', err);
  }

  try {
    await closeQueues();
    log.info('Queues closed');
  } catch (err) {
    log.error('Error closing queues:', err);
  }

  log.info('Graceful shutdown complete');
}
