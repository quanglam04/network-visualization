/* One gettext-style dictionary per lesson, keyed by lesson id. A lesson without one stays in English. */
import whatIsANetwork from './what-is-a-network.js';
import osiTcpIpModels from './osi-tcp-ip-models.js';
import packetsFramesEncapsulation from './packets-frames-encapsulation.js';
import ethernetSwitching from './ethernet-switching.js';
import arp from './arp.js';
import ipAddressingSubnets from './ip-addressing-subnets.js';
import routing from './routing.js';
import tcpVsUdp from './tcp-vs-udp.js';
import tcpHandshakeReliability from './tcp-handshake-reliability.js';
import dns from './dns.js';
import httpTls from './http-tls.js';
import lifeOfAWebRequest from './life-of-a-web-request.js';

export default {
  'what-is-a-network': whatIsANetwork,
  'osi-tcp-ip-models': osiTcpIpModels,
  'packets-frames-encapsulation': packetsFramesEncapsulation,
  'ethernet-switching': ethernetSwitching,
  'arp': arp,
  'ip-addressing-subnets': ipAddressingSubnets,
  'routing': routing,
  'tcp-vs-udp': tcpVsUdp,
  'tcp-handshake-reliability': tcpHandshakeReliability,
  'dns': dns,
  'http-tls': httpTls,
  'life-of-a-web-request': lifeOfAWebRequest
};
