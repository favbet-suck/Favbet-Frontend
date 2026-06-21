type RedisEvent = 'connect' | 'error';

export class FakeRedis {
  private cache: Map<string, string>;

  private expireTimes: Map<string, number>;

  private isConnected: boolean;

  private handleError: ((error?: string) => void) | null = null;

  private handleConnect: (() => void) | null = null;

  constructor() {
    this.cache = new Map();
    this.expireTimes = new Map();
    this.isConnected = false;

    // Simulate async connection
    setTimeout(() => {
      if (!this.isConnected && this.handleConnect) {
        this.isConnected = true;
        this.handleConnect();
      }
    }, 0);
  }

  /* eslint-disable-next-line class-methods-use-this */
  async ping(): Promise<string> {
    return Promise.resolve('PONG');
  }

  async get(key: string): Promise<string | null> {
    const item = this.cache.get(key);
    if (item) {
      const currentTime = Date.now();
      const expireTime = this.expireTimes.get(key) || 0;
      if (expireTime === 0 || currentTime < expireTime) {
        return item;
      }
      this.cache.delete(key);
      this.expireTimes.delete(key);
      return null;
    }
    return null;
  }

  async set(
    key: string,
    value: string,
    _?: string,
    duration?: number
  ): Promise<string> {
    this.cache.set(key, value);
    if (duration) {
      const currentTime = Date.now();
      const expireTime = currentTime + duration;
      this.expireTimes.set(key, expireTime);
    }
    return 'OK';
  }

  async flushall(): Promise<string> {
    this.cache.clear();
    this.expireTimes.clear();
    return 'OK';
  }

  async keys(): Promise<string[]> {
    return Array.from(this.cache.keys());
  }

  async dbsize(): Promise<number> {
    return this.cache.size;
  }

  async del(key: string): Promise<number> {
    const deleted = this.cache.delete(key);
    this.expireTimes.delete(key);
    return deleted ? 1 : 0;
  }

  on(event: RedisEvent, callback: (error?: string) => void): void {
    if (event === 'connect') {
      this.handleConnect = callback;
      if (this.isConnected) {
        callback();
      }
    }
    if (event === 'error') {
      this.handleError = callback;
    }
  }

  simulateError(): void {
    if (this.handleError) {
      this.handleError('An error occurred in FakeRedis');
    }
  }
}
