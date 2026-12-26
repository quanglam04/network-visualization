/* Network Attacks: When Trust Is Abused — Vietnamese: src/i18n/vi/lessons/network-attacks.js */

export const networkAttacks = {
  id: 'network-attacks',
  title: 'Network Attacks: When Trust Is Abused',
  summary: 'The early Internet assumed that everyone was honest. See what goes wrong when someone is not, and what protects you.',
  minutes: 9,
  goals: [
    { text: 'What attackers are after', step: 1 },
    { text: 'Getting in the middle with false ARP replies', step: 2 },
    { text: 'How a forged DNS answer misleads you', step: 3 },
    { text: 'What a port scan reveals', step: 4 },
    { text: 'Overwhelming a service', step: 5 },
    { text: 'Amplification and how it is stopped', step: 6 }
  ],
  steps: [
    {
      short: 'Three things to protect',
      kind: 'concept',
      title: 'What can go wrong on a network?',
      body: [
        'Security protects three things: **confidentiality** (nobody else reads it), **integrity** (nobody changes it) and **availability** (it works when you need it). Every attack breaks at least one of them.',
        'Many protocols you have met were built on trust. ARP believes any reply, classic DNS sends plain text, and IP never checks whether the source address is true. Knowing these gaps tells you what the defences are for.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Goal', 'Typical attack', 'Main defence'],
          rows: [
            ['Confidentiality', 'Eavesdropping', 'Encryption (TLS, VPN)'],
            ['Integrity', 'Forged answers, changed data', 'Signatures and certificates'],
            ['Availability', 'Flooding a service', 'Spare capacity and filtering']
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'An attacker shares the same open Wi-Fi as you',
        nodes: [
          { id: 'you', type: 'laptop', at: [-255, 88], label: 'Your laptop', sub: '192.168.1.10', active: true },
          { id: 'switch', type: 'accesspoint', at: [-85, 0], label: 'Café Wi-Fi', sub: 'open to everyone' },
          { id: 'evil', type: 'laptop', at: [80, 110], label: 'Attacker', sub: '192.168.1.66', active: true },
          { id: 'router', type: 'router', at: [80, -88], label: 'Router', sub: '192.168.1.1' },
          { id: 'cloud', type: 'cloud', at: [260, -5], label: 'Internet', sub: 'your bank, your mail' }
        ],
        links: [
          { from: 'you', to: 'switch', kind: 'wireless' },
          { from: 'evil', to: 'switch', kind: 'wireless' },
          { from: 'switch', to: 'router' },
          { from: 'router', to: 'cloud' }
        ],
        flows: [
          {
            route: ['you', 'switch', 'router', 'cloud'],
            label: 'unencrypted',
            kind: 'http',
            dur: 2.4,
            every: 5,
            delay: 0.2
          },
          { route: ['switch', 'evil'], label: 'heard too', kind: 'err', dur: 1.2, every: 5, delay: 1.1 }
        ],
        notes: [{ at: 'evil', text: 'listening', tone: 'red', dx: 185, dy: 62 }]
      }
    },
    {
      short: 'ARP spoofing',
      kind: 'how',
      title: '“I am the router”: ARP spoofing',
      body: [
        'ARP has no way to check who is answering. An attacker on the same network keeps sending replies nobody asked for: “`192.168.1.1` is at *my* MAC address.” Your laptop dutifully updates its ARP cache.',
        'From now on, everything you send to the Internet passes through the attacker first, who quietly forwards it. This is a **man-in-the-middle** position: read, change or drop, as they like.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'TLS still protects the content: the attacker sees only encrypted data',
            'Managed switches can check ARP replies against the DHCP leases',
            'On networks you do not trust, a VPN hides everything'
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**It only works locally.** ARP never leaves the link, so the attacker has to be in the same network: the café, the hotel, the office.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'False ARP replies make the laptop send its traffic through the attacker',
        nodes: [
          { id: 'you', type: 'laptop', at: [-255, 88], label: 'Your laptop', sub: '192.168.1.10', active: true },
          { id: 'switch', type: 'accesspoint', at: [-85, 0], label: 'Café Wi-Fi', sub: 'open to everyone' },
          { id: 'evil', type: 'laptop', at: [80, 110], label: 'Attacker', sub: '192.168.1.66', active: true },
          { id: 'router', type: 'router', at: [80, -88], label: 'Router', sub: '192.168.1.1' },
          { id: 'cloud', type: 'cloud', at: [260, -5], label: 'Internet', sub: 'your bank, your mail' }
        ],
        links: [
          { from: 'you', to: 'switch', kind: 'wireless' },
          { from: 'evil', to: 'switch', kind: 'wireless' },
          { from: 'switch', to: 'router' },
          { from: 'router', to: 'cloud' }
        ],
        flows: [
          {
            route: ['evil', 'switch', 'you'],
            label: '.1 is at my MAC',
            kind: 'err',
            dur: 1.8,
            every: 7.5,
            delay: 0.2
          },
          {
            route: ['you', 'switch', 'evil'],
            label: 'to the “router”',
            kind: 'data',
            dur: 1.7,
            every: 7.5,
            delay: 2.4
          },
          {
            route: ['evil', 'switch', 'router', 'cloud'],
            label: 'passed on',
            kind: 'warn',
            dur: 2.4,
            every: 7.5,
            delay: 4.3
          }
        ],
        notes: [
          { at: 'you', text: 'ARP cache: .1 → wrong MAC', tone: 'red' },
          { at: 'evil', text: 'man in the middle', tone: 'red', dx: 190, dy: 62 }
        ]
      }
    },
    {
      short: 'False DNS answers',
      kind: 'how',
      title: 'The wrong address for the right name',
      body: [
        'Classic DNS over UDP takes the **first matching answer**. Whoever sits on the path can answer faster than the real server and send you to a copy of your bank’s website. If a *resolver* is fooled, the lie is cached and reaches all its users: **cache poisoning**.',
        'Here TLS saves you: the fake server has no valid certificate for that name, so the browser shows a warning. **Take that warning seriously.**'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Defence', 'What it does'],
          rows: [
            ['DNSSEC', 'Signs the records, so a resolver can spot forgeries'],
            ['DoT and DoH', 'Encrypt the way between you and the resolver'],
            ['TLS certificate', 'Exposes the fake server, even if DNS lied']
          ]
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'A FORGED ANSWER',
        ariaLabel: 'A forged DNS answer arrives before the real one, but the certificate check fails',
        left: { name: 'Laptop', sub: 'looks up bank.example', icon: 'client' },
        right: { name: 'The network', sub: 'attacker and real servers', icon: 'cloud' },
        events: [
          { dir: 'r', label: 'bank.example?', detail: 'plain DNS over UDP', kind: 'query' },
          { dir: 'l', label: '198.51.100.66', detail: 'forged — and first', kind: 'err' },
          { dir: 'l', label: '203.0.113.80', detail: 'the real answer comes too late', kind: 'answer' },
          { dir: 'r', label: 'TLS to 198.51.100.66', detail: '“prove that you are bank.example”', kind: 'tls' },
          { dir: 'l', label: 'wrong certificate ✕', detail: 'the browser stops and warns you', kind: 'warn' }
        ],
        foot: 'DNS can be fooled; the certificate check is the second lock.'
      }
    },
    {
      short: 'Port scans',
      kind: 'how',
      title: 'Trying every door: port scans',
      body: [
        'Before attacking a server, one looks for open doors. A **port scan** sends a SYN to many ports and reads the reactions: SYN-ACK means open, RST means closed, and silence usually means a firewall dropped it.',
        'Automated scanners visit every public IPv4 address many times a day. Administrators use the same method to check their own systems: the best defence is to know what is open, and to close what is not needed.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Answer to SYN', 'Port is', 'Meaning'],
          rows: [
            ['SYN-ACK', 'open', 'A program is listening'],
            ['RST', 'closed', 'Reachable, but nothing there'],
            ['Nothing', 'filtered', 'A firewall dropped the packet']
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**Scan only your own systems,** or ones you have permission for. Elsewhere it may be illegal. To see what your computer offers, `ss -tuln` is enough.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'THREE KINDS OF ANSWER',
        ariaLabel: 'A scanner sees an open, a closed and a filtered port',
        left: { name: 'Scanner', sub: 'knocks on ports', icon: 'client' },
        right: { name: 'Server', sub: '203.0.113.80', icon: 'server' },
        events: [
          { dir: 'r', label: 'SYN → :443', detail: 'web server', kind: 'syn' },
          { dir: 'l', label: 'SYN-ACK', detail: 'open', kind: 'ok' },
          { dir: 'r', label: 'SYN → :25', detail: 'mail', kind: 'syn' },
          { dir: 'l', label: 'RST', detail: 'closed', kind: 'fin' },
          { dir: 'r', label: 'SYN → :5432', detail: 'database — no answer at all', kind: 'syn', lost: true }
        ],
        foot: 'Every open port is a program that must be kept up to date.'
      }
    },
    {
      short: 'Flooding',
      kind: 'problem',
      title: 'DDoS: too much of everything',
      body: [
        'A **denial-of-service** attack does not break in; it blocks the door. In a **distributed** one (DDoS), thousands of hijacked computers, cameras and routers, a **botnet**, send traffic at the same time.',
        'It can fill the line, exhaust the server’s memory or keep the application busy with expensive requests. Blocking one address does not help, because the next thousand are already there.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Target', 'How', 'Defence'],
          rows: [
            ['The line', 'More data than it can carry', 'Filtering at the provider or a CDN'],
            ['Connection memory', 'SYNs that are never completed', 'SYN cookies: store nothing until the ACK'],
            ['The application', 'Many slow, costly requests', 'Rate limits, caching']
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A botnet floods a web server so that a real customer cannot get through',
        nodes: [
          { id: 'b1', type: 'pc', at: [-285, -100], label: 'Infected PC', sub: 'botnet', active: true },
          { id: 'b2', type: 'router', at: [-285, 105], label: 'Hijacked router', sub: 'botnet', active: true },
          { id: 'b3', type: 'phone', at: [-70, 160], label: 'Customer', sub: 'cannot get in' },
          { id: 'cloud', type: 'cloud', at: [-60, -20], label: 'Internet', sub: 'carries it all' },
          { id: 'server', type: 'server', at: [165, 10], label: 'Web server', sub: 'overloaded', active: true }
        ],
        links: [
          { from: 'b1', to: 'cloud' },
          { from: 'b2', to: 'cloud' },
          { from: 'b3', to: 'cloud', kind: 'wireless' },
          { from: 'cloud', to: 'server' }
        ],
        flows: [
          { route: ['b1', 'cloud', 'server'], label: 'junk', kind: 'err', dur: 1.5, every: 1.9, delay: 0.1 },
          { route: ['b2', 'cloud', 'server'], label: 'junk', kind: 'err', dur: 1.5, every: 1.9, delay: 0.7 },
          { route: ['b1', 'cloud', 'server'], label: 'junk', kind: 'err', dur: 1.5, every: 1.9, delay: 1.1 },
          { route: ['b3', 'cloud'], label: 'GET /', kind: 'req', dur: 1.4, every: 4, delay: 0.6 }
        ],
        notes: [{ at: 'server', text: '503 ✕', tone: 'red' }]
      }
    },
    {
      short: 'Amplification',
      kind: 'depth',
      title: 'A small question, a huge answer',
      body: [
        'IP does not check the **source address**, and UDP has no handshake. So an attacker can send a tiny question to an open DNS or NTP server and put the *victim’s* address as the sender. The much larger answer goes to the victim.',
        'TCP is safe from this trick, because its handshake proves that the sender really has the address. The cure lies with the providers: they should drop packets whose source address cannot be right. This is called **ingress filtering**.'
      ],
      blocks: [
        {
          type: 'formula',
          text: '60 bytes asked → 3000 bytes answered = 50 ×',
          note: '10 Mbps of questions become 500 Mbps at the victim'
        },
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'Providers drop packets with forged source addresses',
            'DNS resolvers answer only their own customers',
            'Large networks spread the load over many places (anycast)'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Spoofed questions make an open resolver send large answers to the victim',
        nodes: [
          { id: 'evil', type: 'laptop', at: [-245, 90], label: 'Attacker', sub: 'forges the sender', active: true },
          { id: 'dns', type: 'dns', at: [-20, -80], label: 'Open resolver', sub: 'answers anyone', active: true },
          { id: 'victim', type: 'server', at: [210, 90], label: 'Victim', sub: '203.0.113.80', active: true }
        ],
        links: [{ from: 'evil', to: 'dns' }, { from: 'dns', to: 'victim' }],
        flows: [
          { route: ['evil', 'dns'], label: '60 B', kind: 'query', dur: 1.2, every: 3.4, delay: 0.2 },
          {
            route: ['dns', 'victim'],
            label: '3000 bytes · 3000 bytes',
            kind: 'err',
            dur: 1.6,
            every: 3.4,
            delay: 1.5
          }
        ],
        notes: [
          { at: 'evil', text: 'from: 203.0.113.80 (a lie)', tone: 'red' },
          { at: 'victim', text: 'never asked', tone: 'warn' }
        ]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'Attacks, wrapped up',
      body: [
        'Most of these attacks use a protocol exactly as designed, just dishonestly. That is why modern defences do not rely on the network being friendly: they encrypt, they check signatures and they verify who is speaking.',
        'Next we build two of the most common protections: a firewall that decides who may enter, and a VPN that makes an unsafe network safe to use.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'Security means confidentiality, integrity and availability',
            'ARP spoofing puts an attacker between you and the router',
            'Forged DNS answers are exposed by DNSSEC and by TLS certificates',
            'A port scan shows what is open: close what you do not need',
            'DDoS overwhelms; it is fought with capacity and filtering'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'With encryption, the attacker in the middle sees only unreadable data',
        nodes: [
          { id: 'you', type: 'laptop', at: [-255, 88], label: 'Your laptop', sub: '192.168.1.10', active: true },
          { id: 'switch', type: 'accesspoint', at: [-85, 0], label: 'Café Wi-Fi', sub: 'open to everyone' },
          { id: 'evil', type: 'laptop', at: [80, 110], label: 'Attacker', sub: '192.168.1.66', active: true },
          { id: 'router', type: 'router', at: [80, -88], label: 'Router', sub: '192.168.1.1' },
          { id: 'cloud', type: 'cloud', at: [260, -5], label: 'Internet', sub: 'your bank, your mail' }
        ],
        links: [
          { from: 'you', to: 'switch', kind: 'wireless' },
          { from: 'evil', to: 'switch', kind: 'wireless' },
          { from: 'switch', to: 'router' },
          { from: 'router', to: 'cloud' }
        ],
        flows: [
          {
            route: ['you', 'switch', 'router', 'cloud'],
            label: '🔒 TLS',
            kind: 'tls',
            dur: 2.4,
            every: 5,
            delay: 0.2
          },
          { route: ['switch', 'evil'], label: '🔒 ???', kind: 'info', dur: 1.2, every: 5, delay: 1.1 }
        ],
        notes: [{ at: 'evil', text: 'cannot read it', tone: 'green', dx: 190, dy: 62 }]
      }
    }
  ]
};
