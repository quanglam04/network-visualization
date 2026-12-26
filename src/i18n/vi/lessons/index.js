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
import wifi from './wifi.js';
import dhcp from './dhcp.js';
import routingAlgorithms from './routing-algorithms.js';
import icmpMtu from './icmp-mtu.js';
import ipv6 from './ipv6.js';
import natPortForwarding from './nat-port-forwarding.js';
import tcpCongestionControl from './tcp-congestion-control.js';
import networkPerformance from './network-performance.js';
import httpVersions from './http-versions.js';
import cdnLoadBalancing from './cdn-load-balancing.js';
import networkAttacks from './network-attacks.js';
import firewallsVpn from './firewalls-vpn.js';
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
  'wifi': wifi,
  'dhcp': dhcp,
  'routing-algorithms': routingAlgorithms,
  'icmp-mtu': icmpMtu,
  'ipv6': ipv6,
  'nat-port-forwarding': natPortForwarding,
  'tcp-congestion-control': tcpCongestionControl,
  'network-performance': networkPerformance,
  'http-versions': httpVersions,
  'cdn-load-balancing': cdnLoadBalancing,
  'network-attacks': networkAttacks,
  'firewalls-vpn': firewallsVpn,
  'dns': dns,
  'http-tls': httpTls,
  'life-of-a-web-request': lifeOfAWebRequest
};
