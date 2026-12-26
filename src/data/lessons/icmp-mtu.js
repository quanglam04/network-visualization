/* ICMP, Ping, Traceroute & MTU — Vietnamese: src/i18n/vi/lessons/icmp-mtu.js */

export const icmpMtu = {
  id: 'icmp-mtu',
  title: 'ICMP, Ping, Traceroute & MTU',
  summary: 'IP does not promise delivery, but it does report trouble. Two everyday tools and one hidden size limit are built on those reports.',
  minutes: 8,
  goals: [
    { text: 'What ICMP reports', step: 1 },
    { text: 'What ping measures', step: 2 },
    { text: 'How traceroute uses TTL', step: 3 },
    { text: 'What MTU and MSS mean', step: 4 },
    { text: 'What happens to packets that are too big', step: 5 }
  ],
  steps: [
    {
      short: 'Reporting trouble',
      kind: 'concept',
      title: 'ICMP: how the network talks back',
      body: [
        'IP is **best effort**: a router may drop a packet, and IP itself will not try again. But whoever drops it can tell the sender why, using **ICMP** (Internet Control Message Protocol).',
        'ICMP messages travel inside IP packets. They have a **type** and a **code** instead of ports, because they are meant for the operating system, not for one program.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Type', 'Message', 'Meaning'],
          rows: [
            ['8 / 0', 'Echo request / reply', '“Are you there?” / “Yes”'],
            ['3', 'Destination unreachable', 'No route, no host, or closed UDP port'],
            ['3 · code 4', 'Fragmentation needed', 'Packet too big for the next link'],
            ['11', 'Time exceeded', 'TTL reached zero']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'ICMP reports problems; it does not fix them. Resending is still the job of TCP or the application.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A router drops a packet and reports it to the sender with an ICMP message',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-275, 90], label: 'Laptop', sub: '192.168.1.10', active: true },
          { id: 'r1', type: 'router', at: [-125, 0], label: 'Home router', sub: '192.168.1.1', active: true },
          { id: 'r2', type: 'router', at: [30, -88], label: 'ISP router', sub: '10.0.0.1' },
          { id: 'r3', type: 'router', at: [185, 0], label: 'Backbone', sub: '203.0.113.9', active: true },
          { id: 'server', type: 'server', at: [340, 112], label: 'Server', sub: '93.184.216.34', dim: true }
        ],
        links: [
          { from: 'laptop', to: 'r1' },
          { from: 'r1', to: 'r2' },
          { from: 'r2', to: 'r3' },
          { from: 'r3', to: 'server' }
        ],
        flows: [
          { route: ['laptop', 'r1', 'r2', 'r3'], label: 'packet', kind: 'data', dur: 2.2, every: 6, delay: 0.2 },
          {
            route: ['r3', 'r2', 'r1', 'laptop'],
            label: 'ICMP: unreachable',
            kind: 'err',
            dur: 2.2,
            every: 6,
            delay: 2.7
          }
        ],
        notes: [{ at: 'r3', text: 'cannot deliver ✕', tone: 'red' }]
      }
    },
    {
      short: 'Ping',
      kind: 'how',
      title: 'Ping: are you there, and how far?',
      body: [
        '`ping` sends an **echo request** and waits for the **echo reply**. The time in between is the **round-trip time**, or RTT. Missing replies show up as packet loss.',
        'A successful ping proves that Layers 1 to 3 work in both directions. It says nothing about the web server itself. And a failed ping is not proof of a dead host: many firewalls simply ignore echo requests.'
      ],
      blocks: [
        {
          type: 'code',
          lang: 'ping example.com',
          lines: [
            '64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=19.7 ms',
            '64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=20.1 ms',
            '',
            '4 packets transmitted, 3 received, 25% packet loss',
            'rtt min/avg/max = 19.7/20.3/21.1 ms'
          ]
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**Work outwards:** ping the gateway first, then an address on the Internet, then a name. The first failure tells you where to look.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'PING · ECHO REQUEST AND REPLY',
        ariaLabel: 'Three ping requests, one of which gets lost',
        left: { name: 'Laptop', sub: 'measures time', icon: 'client' },
        right: { name: 'Server', sub: '93.184.216.34', icon: 'server' },
        events: [
          { dir: 'r', label: 'echo request · seq=1', detail: 'the clock starts', kind: 'query' },
          { dir: 'l', label: 'echo reply · seq=1', detail: 'RTT 19.7 ms', kind: 'ok' },
          { dir: 'r', label: 'echo request · seq=2', detail: 'lost on the way', kind: 'query', lost: true },
          { dir: 'r', label: 'echo request · seq=3', detail: 'one second later', kind: 'query' },
          { dir: 'l', label: 'echo reply · seq=3', detail: 'RTT 20.4 ms', kind: 'ok' }
        ],
        foot: 'Two answers out of three: 33% loss, about 20 ms away.'
      }
    },
    {
      short: 'Traceroute',
      kind: 'how',
      title: 'Traceroute: a clever use of TTL',
      body: [
        'IP has no command to ask for the path. `traceroute` gets it by *causing* errors: it sends a packet with **TTL 1**, which the first router must drop. That router replies “time exceeded”, and so reveals its address.',
        'Next comes TTL 2, which dies at the second router, then TTL 3, and so on until the destination itself answers.'
      ],
      blocks: [
        {
          type: 'code',
          lang: 'traceroute example.com',
          lines: [
            ' 1  192.168.1.1       1.2 ms',
            ' 2  10.0.0.1          8.4 ms',
            ' 3  * * *',
            ' 4  93.184.216.34    19.7 ms'
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**`* * *` does not mean broken.** That router just does not answer such probes. If later hops do answer, packets are passing through it.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'TRACEROUTE · ONE HOP AT A TIME',
        ariaLabel: 'Traceroute sends packets with increasing TTL and collects the replies',
        left: { name: 'Laptop', sub: 'raises TTL each time', icon: 'client' },
        right: { name: 'Routers and server', sub: 'along the path', icon: 'cloud' },
        events: [
          { dir: 'r', label: 'TTL = 1', detail: 'dies at the home router', kind: 'query' },
          { dir: 'l', label: 'time exceeded · 192.168.1.1', detail: 'hop 1 found', kind: 'warn' },
          { dir: 'r', label: 'TTL = 2', detail: 'dies one router later', kind: 'query' },
          { dir: 'l', label: 'time exceeded · 10.0.0.1', detail: 'hop 2 found', kind: 'warn' },
          { dir: 'r', label: 'TTL = 4', detail: 'survives the whole way', kind: 'query' },
          { dir: 'l', label: 'answer · 93.184.216.34', detail: 'destination reached', kind: 'ok' }
        ],
        foot: 'Every error message is one line of the map.'
      }
    },
    {
      short: 'MTU and MSS',
      kind: 'depth',
      title: 'How big may a packet be?',
      body: [
        'Every link has an **MTU** (Maximum Transmission Unit): the largest IP packet it carries in one frame. On Ethernet it is normally **1500 bytes**.',
        'The headers use up part of that. What is left for data in one TCP segment is the **MSS** (Maximum Segment Size). Both sides announce theirs in the SYN, so TCP normally never builds a packet that is too big for either end.'
      ],
      blocks: [
        {
          type: 'formula',
          text: 'MSS = 1500 − 20 (IP) − 20 (TCP) = 1460 bytes',
          note: 'With IPv6 the header is 40 bytes, so the MSS is 1440.'
        },
        {
          type: 'table',
          head: ['Link', 'Usual MTU'],
          rows: [
            ['Ethernet, Wi-Fi', '1500'],
            ['PPPoE (many DSL and fibre lines)', '1492'],
            ['VPN tunnel', 'about 1400'],
            ['Jumbo frames in data centres', '9000']
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A path where one link has a smaller MTU than the others',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-275, 90], label: 'Laptop', sub: '192.168.1.10', active: true },
          { id: 'r1', type: 'router', at: [-125, 0], label: 'Home router', sub: '192.168.1.1', active: true },
          { id: 'r2', type: 'router', at: [30, -88], label: 'ISP router', sub: '10.0.0.1', active: true },
          { id: 'r3', type: 'router', at: [185, 0], label: 'Backbone', sub: '203.0.113.9', active: true },
          { id: 'server', type: 'server', at: [340, 112], label: 'Server', sub: '93.184.216.34', active: true }
        ],
        links: [
          { from: 'laptop', to: 'r1' },
          { from: 'r1', to: 'r2' },
          { from: 'r2', to: 'r3', kind: 'secure' },
          { from: 'r3', to: 'server' }
        ],
        flows: [
          {
            route: ['laptop', 'r1', 'r2', 'r3', 'server'],
            label: '1400 fits',
            kind: 'ok',
            dur: 2.8,
            every: 5,
            delay: 0.2
          }
        ],
        notes: [
          { at: 'laptop', text: 'MTU 1500', tone: 'blue' },
          { at: 'r2', text: 'tunnel · MTU 1400', tone: 'warn' },
          { at: 'server', text: 'MTU 1500', tone: 'blue' }
        ]
      }
    },
    {
      short: 'Too big',
      kind: 'problem',
      title: 'When a packet does not fit',
      body: [
        'The two ends may both use 1500 while a link in the middle allows only 1400. An IPv4 router can **fragment** the packet, but then losing one piece loses it all. So modern systems set the **Don’t Fragment** flag instead.',
        'The router then drops the packet and sends back “fragmentation needed, MTU 1400”. The sender remembers this and uses smaller packets. This is **Path MTU Discovery**. IPv6 routers never fragment, so there it is the rule.'
      ],
      blocks: [
        {
          type: 'callout',
          tone: 'warn',
          text: '**A classic mystery:** small pages load, large ones hang. Often a firewall blocks all ICMP, so the sender never learns that its big packets are being dropped.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'PATH MTU DISCOVERY',
        ariaLabel: 'A router reports that a packet is too big, and the sender uses a smaller one',
        left: { name: 'Sender', sub: 'MTU 1500', icon: 'client' },
        right: { name: 'Tunnel router', sub: 'next link: 1400', icon: 'cloud' },
        events: [
          { dir: 'r', label: '1500 bytes · Don’t Fragment', detail: 'does not fit into the tunnel', kind: 'data' },
          { dir: 'l', label: 'ICMP: too big, use 1400', detail: 'the packet was dropped', kind: 'err' },
          { dir: 'r', label: '1400 bytes', detail: 'the same data in smaller packets', kind: 'ok' }
        ],
        foot: 'One error message saves every packet that follows.'
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'ICMP and MTU, wrapped up',
      body: [
        'ICMP is the feedback channel of IP. Ping asks for an answer, traceroute provokes errors on purpose, and Path MTU Discovery listens for “too big”.',
        'That completes the network layer: packets reach the right host, and you hear about it if they do not. Next we climb to Layer 4 and ask which *program* on that host should get them.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'ICMP reports problems; it does not resend anything',
            'Ping measures RTT and loss',
            'Traceroute raises TTL step by step to reveal each router',
            'MTU limits the packet, MSS limits the data in a segment',
            'Blocking all ICMP breaks Path MTU Discovery'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'An echo request travels to the server and the reply comes back',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-275, 90], label: 'Laptop', sub: '192.168.1.10', active: true },
          { id: 'r1', type: 'router', at: [-125, 0], label: 'Home router', sub: '192.168.1.1', active: true },
          { id: 'r2', type: 'router', at: [30, -88], label: 'ISP router', sub: '10.0.0.1', active: true },
          { id: 'r3', type: 'router', at: [185, 0], label: 'Backbone', sub: '203.0.113.9', active: true },
          { id: 'server', type: 'server', at: [340, 112], label: 'Server', sub: '93.184.216.34', active: true }
        ],
        links: [
          { from: 'laptop', to: 'r1' },
          { from: 'r1', to: 'r2' },
          { from: 'r2', to: 'r3' },
          { from: 'r3', to: 'server' }
        ],
        flows: [
          {
            route: ['laptop', 'r1', 'r2', 'r3', 'server'],
            label: 'echo request',
            kind: 'query',
            dur: 2.5,
            every: 6,
            delay: 0.2
          },
          {
            route: ['server', 'r3', 'r2', 'r1', 'laptop'],
            label: 'echo reply',
            kind: 'ok',
            dur: 2.5,
            every: 6,
            delay: 3
          }
        ],
        notes: [{ at: 'laptop', text: 'RTT ≈ 20 ms', tone: 'green' }]
      }
    }
  ]
};
