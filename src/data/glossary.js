import { localize, forLang } from '../i18n/index.js';
import viGlossary from '../i18n/vi/glossary.js';

const referenceSource = [
  {
    id: 'ports', title: 'Common ports', icon: 'link', type: 'table',
    head: ['Port', 'Transport', 'Service', 'What it does'],
    rows: [
      ['20 / 21', 'TCP', 'FTP', 'File transfer — data / control'],
      ['22', 'TCP', 'SSH', 'Encrypted remote shell'],
      ['53', 'UDP / TCP', 'DNS', 'Name resolution'],
      ['67 / 68', 'UDP', 'DHCP', 'Automatic IP configuration'],
      ['80', 'TCP', 'HTTP', 'Web pages, plaintext'],
      ['110', 'TCP', 'POP3', 'Retrieve email'],
      ['143', 'TCP', 'IMAP', 'Sync email folders'],
      ['443', 'TCP / QUIC', 'HTTPS', 'Web pages over TLS'],
      ['3306', 'TCP', 'MySQL', 'Database access'],
      ['5432', 'TCP', 'PostgreSQL', 'Database access']
    ]
  },
  {
    id: 'cidr', title: 'CIDR quick reference', icon: 'network', type: 'table',
    head: ['Prefix', 'Mask', 'Addresses', 'Usable hosts'],
    rows: [
      ['/8', '255.0.0.0', '16,777,216', '16,777,214'],
      ['/16', '255.255.0.0', '65,536', '65,534'],
      ['/24', '255.255.255.0', '256', '254'],
      ['/25', '255.255.255.128', '128', '126'],
      ['/26', '255.255.255.192', '64', '62'],
      ['/27', '255.255.255.224', '32', '30'],
      ['/28', '255.255.255.240', '16', '14'],
      ['/29', '255.255.255.248', '8', '6'],
      ['/30', '255.255.255.252', '4', '2'],
      ['/32', '255.255.255.255', '1', '1 (host route)']
    ]
  },
  {
    id: 'models', title: 'OSI ↔ TCP/IP', icon: 'layers', type: 'table',
    head: ['OSI', 'TCP/IP', 'Protocols / hardware', 'PDU'],
    rows: [
      ['7 · Application', 'Application', 'HTTP, DNS, SMTP', 'Data'],
      ['6 · Presentation', 'Application', 'TLS, JPEG, gzip', 'Data'],
      ['5 · Session', 'Application', 'Sessions, cookies', 'Data'],
      ['4 · Transport', 'Transport', 'TCP, UDP, QUIC', 'Segment / datagram'],
      ['3 · Network', 'Internet', 'IP, ICMP, routers', 'Packet'],
      ['2 · Data Link', 'Network Access', 'Ethernet, Wi-Fi, switches', 'Frame'],
      ['1 · Physical', 'Network Access', 'Cables, fibre, radio', 'Bits']
    ]
  },
  {
    id: 'formulas', title: 'Useful formulas', icon: 'cpu', type: 'table',
    head: ['Question', 'Formula', 'Example'],
    rows: [
      ['Usable hosts', '2^(32 − prefix) − 2', '/24 → 2⁸ − 2 = 254'],
      ['Network address', 'IP AND mask', '192.168.1.42 AND /24 → 192.168.1.0'],
      ['Broadcast address', 'network OR NOT(mask)', '.0/24 → 192.168.1.255'],
      ['Block size', '256 − last mask octet', '/26 → mask .192 → block size 64'],
      ['Bandwidth-delay product', 'bandwidth × round-trip time', '1 Gbps × 100 ms = 12.5 MB'],
      ['MSS', 'MTU − IP header − TCP header', '1500 − 20 − 20 = 1460 bytes']
    ]
  },
  {
    id: 'commands', title: 'Command cheat sheet', icon: 'terminal', type: 'table',
    head: ['Command', 'Shows you'],
    rows: [
      ['ipconfig /all  ·  ip addr', 'Your IP address, mask, gateway and DNS servers'],
      ['ping host', 'Whether a host responds to ICMP echo requests'],
      ['traceroute host  ·  tracert host', 'The routers a packet passes through'],
      ['mtr host', 'Loss and delay at every hop, updated live'],
      ['iperf3 -c server', 'Real throughput between two machines'],
      ['arp -a', 'The local IP → MAC cache'],
      ['nslookup name  ·  dig name', 'DNS records and which server answered'],
      ['netstat -tuln  ·  ss -tuln', 'Listening ports and active connections'],
      ['curl -I https://host', 'HTTP response headers only']
    ]
  },
  {
    id: 'glossary', title: 'Glossary', icon: 'book-open', type: 'terms',
    items: [
      { term: 'Access point', text: 'Connects Wi-Fi devices to the wired network and forwards their frames.' },
      { term: 'Anycast', text: 'One address announced from many places; routing leads each packet to the nearest.' },
      { term: 'ARP spoofing', text: 'False ARP replies that redirect local traffic through an attacker.' },
      { term: 'Autonomous system', text: 'A network under one administration, identified by a number; BGP connects them.' },
      { term: 'Bandwidth', text: 'How much data a link can carry per second — usually bits per second.' },
      { term: 'BGP', text: 'Border Gateway Protocol — networks tell each other which addresses they can reach.' },
      { term: 'Broadcast', text: 'A frame sent to every device on a local network (MAC FF:FF:FF:FF:FF:FF).' },
      { term: 'CDN', text: 'Content Delivery Network — servers around the world that keep copies near the visitors.' },
      { term: 'CIDR', text: 'Classless Inter-Domain Routing — writes an address and prefix length, e.g. 192.168.1.0/24.' },
      { term: 'Collision domain', text: 'A set of devices whose simultaneous transmissions can interfere. A switch port is its own.' },
      { term: 'Congestion window', text: 'How much unacknowledged data a TCP sender dares to have on the way; shrinks when packets are lost.' },
      { term: 'CSMA/CA', text: 'Listen, wait a random time, then send — how Wi-Fi avoids collisions.' },
      { term: 'DDoS', text: 'Distributed denial of service — many machines overload one target at the same time.' },
      { term: 'Default gateway', text: 'The router a host sends packets to when the destination is off its local network.' },
      { term: 'DHCP', text: 'Dynamic Host Configuration Protocol — hands out address, mask, gateway and DNS server.' },
      { term: 'Dijkstra’s algorithm', text: 'Finds the cheapest path from one point to all others in a map with costs.' },
      { term: 'DMZ', text: 'A separate network zone for servers that the public may reach.' },
      { term: 'Encapsulation', text: 'Wrapping data in a header (and sometimes trailer) as it moves down the layers.' },
      { term: 'Firewall', text: 'Passes or drops packets according to an ordered list of rules.' },
      { term: 'Frame', text: 'A Layer 2 unit carrying a packet plus Ethernet header and checksum.' },
      { term: 'Full-duplex', text: 'Both ends can send and receive at the same time without collisions.' },
      { term: 'Head-of-line blocking', text: 'One delayed item holds up everything queued behind it, as in HTTP/1.1 and in TCP.' },
      { term: 'Hop', text: 'One router-to-router step on the path to a destination.' },
      { term: 'ICMP', text: 'Internet Control Message Protocol — diagnostics such as ping and Time Exceeded.' },
      { term: 'Jitter', text: 'How much the delay varies from packet to packet.' },
      { term: 'Latency', text: 'How long data takes to travel from source to destination.' },
      { term: 'Link-local address', text: 'An address valid only on one link: 169.254.0.0/16 or fe80::/10.' },
      { term: 'Load balancer', text: 'Shares incoming requests between several servers.' },
      { term: 'MAC address', text: 'A 48-bit hardware address used to deliver frames on one local link.' },
      { term: 'Man-in-the-middle', text: 'An attacker who secretly passes on, and can read or change, the traffic of two sides.' },
      { term: 'MSS', text: 'Maximum Segment Size — the most data one TCP segment may carry, usually 1460 bytes.' },
      { term: 'MTU', text: 'Maximum Transmission Unit — the largest frame a link will carry.' },
      { term: 'Multiplexing', text: 'Mixing the pieces of many messages on one connection.' },
      { term: 'NAT', text: 'Network Address Translation — rewriting addresses, usually private → public, at a router.' },
      { term: 'Neighbor Discovery', text: 'The ICMPv6 messages that replace ARP and announce routers.' },
      { term: 'OSPF', text: 'Open Shortest Path First — routers in one network share a map of all links.' },
      { term: 'Packet', text: 'A Layer 3 unit: an IP header plus its payload.' },
      { term: 'Port', text: 'A 16-bit number identifying a process or service at a host.' },
      { term: 'Port forwarding', text: 'A NAT rule that sends connections arriving at one public port to a device inside.' },
      { term: 'Prefix', text: 'The number of leading network bits in a CIDR address.' },
      { term: 'QUIC', text: 'An encrypted transport with independent streams on top of UDP; the basis of HTTP/3.' },
      { term: 'Reverse proxy', text: 'A server that takes requests on behalf of the servers behind it.' },
      { term: 'RTT', text: 'Round-trip time — how long a packet takes to reach a host and come back.' },
      { term: 'Segment', text: 'A Layer 4 unit produced by TCP; UDP produces datagrams.' },
      { term: 'SSID', text: 'The name of a Wi-Fi network.' },
      { term: 'Subnet mask', text: 'A 32-bit number marking which address bits are network and which are host.' },
      { term: 'Throughput', text: 'The data rate you really get; at most the bandwidth.' },
      { term: 'TTL', text: 'Time To Live — a hop counter that drops by one at each router.' },
      { term: 'VLAN', text: 'A virtual LAN: ports grouped into separate broadcast domains on one switch.' },
      { term: 'VPN', text: 'Virtual Private Network — encrypted packets inside other packets, joining distant networks.' },
      { term: 'WPA3', text: 'The current encryption for Wi-Fi; recorded traffic cannot be used to guess the password.' }
    ]
  }
];

export const referenceSections = localize(referenceSource, forLang(viGlossary));
