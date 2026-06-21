import fetch from 'node-fetch';
import { logger } from '../../../utils/logger';

let previousCpuTotal = 0;
let previousTime = Date.now();

const calculateCpuUsage = (currentCpuTotal: number): string => {
  const currentTime = Date.now();
  const deltaTime = (currentTime - previousTime) / 1000;

  const deltaCpu = currentCpuTotal - previousCpuTotal;

  const cpuUsage = (deltaCpu / deltaTime) * 100;

  previousCpuTotal = currentCpuTotal;
  previousTime = currentTime;
  return cpuUsage.toFixed(2);
};

export const updateCpuUsage = async (metricsPort: number): Promise<void> => {
  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Request timeout'));
      }, 5000);

      fetch(`http://localhost:${metricsPort}/metrics`)
        .then((response) => {
          const { url, ok, status } = response;
          if (!ok) {
            throw new Error(`http error - status: ${status}, url: ${url}`);
          }

          return response.text();
        })
        .then((metricsText) => {
          clearTimeout(timeout);

          const regex = /process_cpu_seconds_total\s+([\d.]+)/;
          const match = metricsText.match(regex);

          if (match) {
            const value = calculateCpuUsage(parseFloat(match[1]));
            global.CPU_USAGE_PERCENTAGE = Number(value) || 0;
            resolve();
          } else {
            reject(
              new Error(
                'CPU usage metric not found in Prometheus query result.'
              )
            );
          }
        })
        .catch((error) => {
          clearTimeout(timeout);
          reject(error);
        });
    });

    setTimeout(() => updateCpuUsage(metricsPort), 1000);
  } catch (error) {
    global.CPU_USAGE_PERCENTAGE = 0;
    logger.error('Failed to update CPU usage:', error);
    setTimeout(() => updateCpuUsage(metricsPort), 1000);
  }
};
