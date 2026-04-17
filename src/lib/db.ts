import '../styles/global.css';

export interface DbConfig {
  url: string;
  provider: 'postgresql' | 'mysql' | 'sqlite' | 'mongodb';
}

let dbClient: unknown = null;

export async function connectDb(config?: DbConfig): Promise<unknown> {
  if (dbClient) return dbClient;

  if (!config) {
    console.warn('[DB] Configuración no proporcionada. Usa connectDb() con tu ORM favorito.');
    return null;
  }

  console.log(`[DB] Conectando a ${config.provider}:${config.url}`);
  return dbClient;
}

export async function disconnectDb(): Promise<void> {
  dbClient = null;
  console.log('[DB] Desconectado');
}

export function getDb(): unknown {
  return dbClient;
}

export {};
