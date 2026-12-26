import { mountTopology } from './iso.js';
import { mountStack } from './stack.js';
import { mountEncap } from './encap.js';
import { mountSubnet } from './subnet.js';
import { mountSequence } from './sequence.js';
import { mountCwnd } from './cwnd.js';
import { mountHttpRace } from './httprace.js';
import { mountBalancer } from './balancer.js';
import { mountCdnMap } from './cdnmap.js';
import { mountDijkstra } from './dijkstra.js';
import { mountAirtime } from './airtime.js';
import { mountFirewall } from './firewall.js';
import { mountThroughput } from './throughput.js';

/** Mounts one declarative scene into `container` and returns { update(t), duration, animated }. */
export function mountScene(container, scene) {
  const spec = typeof scene === 'string' ? { type: scene } : (scene || { type: 'topology', nodes: [] });
  const type = spec.type || 'topology';
  switch (type) {
    case 'topology': return mountTopology(container, spec);
    case 'stack': return mountStack(container, spec);
    case 'encap': return mountEncap(container, spec);
    case 'subnet': return mountSubnet(container, spec);
    case 'sequence': return mountSequence(container, spec);
    case 'cwnd': return mountCwnd(container, spec);
    case 'throughput': return mountThroughput(container, spec);
    case 'httprace': return mountHttpRace(container, spec);
    case 'balancer': return mountBalancer(container);
    case 'cdnmap': return mountCdnMap(container);
    case 'dijkstra': return mountDijkstra(container);
    case 'airtime': return mountAirtime(container);
    case 'firewall': return mountFirewall(container);
    default: return mountTopology(container, spec);
  }
}
