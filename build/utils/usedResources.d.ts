import type { AdapterInstance } from '../types/shared';
/**
 * Report a resource this instance uses to js-controller, which lists it per host and warns when it is used twice.
 * Does nothing on a js-controller without the registry.
 *
 * @param adapter the adapter instance
 * @param type the resource type
 * @param data the resource, e.g. { port: 8080, bind: '0.0.0.0' } or { port: '/dev/ttyUSB0' }
 * @returns true if js-controller registered it
 */
export declare function registerUsedResource(adapter: AdapterInstance, type: 'tcpPort' | 'udpPort' | 'serialPort', data: Record<string, string | number>): Promise<boolean>;
//# sourceMappingURL=usedResources.d.ts.map