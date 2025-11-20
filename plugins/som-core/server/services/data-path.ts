import path from 'path';
import fs from 'fs';
import { Logger } from 'opensearch-dashboards/server';

export interface DataPathConfig {
  path: {
    data: string;
  };
}

export interface IDataPathService {
  getDataPath(): string;
  getSomPath(): string;
  getConfigPath(): string;
  getDownloadsPath(): string;
  getConfigFilePath(): string;
  createDirectories(): void;
  createDataDirectoryIfNotExists(directory?: string): string;
  getDataDirectoryRelative(directory?: string): string;
  setup(): Promise<void>;
  start(): Promise<void>;
  stop(): Promise<void>;
}

export class DataPathService implements IDataPathService {
  private dataPath: string;

  constructor(private logger: Logger, globalConfig: DataPathConfig) {
    this.dataPath = globalConfig.path.data;
    this.logger.debug(
      `Initialized DataPathService with base path: ${this.dataPath}`,
    );
  }

  /**
   * Setup the service
   */
  async setup(): Promise<void> {
    this.logger.debug('Setup');
  }

  /**
   * Start the service
   */
  async start(): Promise<void> {
    try {
      this.logger.debug('Start');
      this.createDirectories();
      this.logger.debug('Directories created successfully');
    } catch (error) {
      this.logger.error(
        `Error starting: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      throw error;
    }
  }

  /**
   * Stop the service
   */
  async stop(): Promise<void> {
    this.logger.debug('Stop');
  }

  /**
   * Get the base data path
   */
  getDataPath(): string {
    return this.dataPath;
  }

  /**
   * Get the Som data directory path
   */
  getSomPath(): string {
    const somPath = path.join(this.dataPath, 'som');
    this.logger.debug(`Som path: ${somPath}`);
    return somPath;
  }

  /**
   * Get the Som config directory path
   */
  getConfigPath(): string {
    return path.join(this.getSomPath(), 'config');
  }

  /**
   * Get the Som downloads directory path
   */
  getDownloadsPath(): string {
    return path.join(this.getSomPath(), 'downloads');
  }

  /**
   * Get the Som config file path
   */
  getConfigFilePath(): string {
    return path.join(this.getConfigPath(), 'som.yml');
  }

  /**
   * Create all necessary Som directories
   */
  createDirectories(): void {
    this.logger.debug('Creating directories');
    const directories = [
      this.getSomPath(),
      this.getConfigPath(),
      this.getDownloadsPath(),
    ];

    directories.forEach(directory => {
      this.ensureDirectoryExists(directory);
    });
  }

  /**
   * Create data directory if not exists (compatibility method) and return the absolute path
   */
  createDataDirectoryIfNotExists(directory?: string): string {
    let absoluteRoute: string;

    if (!directory) {
      absoluteRoute = this.getSomPath();
    } else if (path.isAbsolute(directory)) {
      absoluteRoute = directory;
    } else {
      absoluteRoute = path.join(this.getSomPath(), directory);
    }

    this.logger.debug(`Creating directory if not exists: ${absoluteRoute}`);
    this.ensureDirectoryExists(absoluteRoute);
    return absoluteRoute;
  }

  /**
   * Get data directory relative path (compatibility method)
   */
  getDataDirectoryRelative(directory?: string): string {
    return path.join(this.getSomPath(), directory || '');
  }

  /**
   * Private method to ensure a directory exists, creating it if necessary
   */
  private ensureDirectoryExists(directoryPath: string): void {
    if (!fs.existsSync(directoryPath)) {
      this.logger.debug(`Creating directory [${directoryPath}]`);
      fs.mkdirSync(directoryPath, { recursive: true });
    } else {
      this.logger.debug(`Directory already exists [${directoryPath}]`);
    }
  }
}
