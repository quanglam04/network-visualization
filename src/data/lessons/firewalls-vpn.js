/* Firewalls & VPNs — Vietnamese: src/i18n/vi/lessons/firewalls-vpn.js */

export const firewallsVpn = {
  id: 'firewalls-vpn',
  title: 'Firewalls & VPNs',
  summary: 'A firewall decides which packets may pass. A VPN builds a private, encrypted road through a network you do not trust.',
  minutes: 9,
  goals: [
    { text: 'How firewall rules are read', step: 1 },
    { text: 'Building a rule list yourself', step: 2 },
    { text: 'Why firewalls remember connections', step: 3 },
    { text: 'Separating a network into zones', step: 4 },
    { text: 'How a VPN tunnel works', step: 5 },
    { text: 'What a VPN does not do', step: 6 }
  ],
  steps: [
    {
      short: 'A list of rules',
      kind: 'concept',
      title: 'A doorman with a list',
      body: [
        'A **firewall** sits where traffic has to pass and compares each packet with a list of rules. A rule looks at the fields you already know: source and destination address, protocol and port.',
        'The list is read **from top to bottom, and the first match decides**. At the end stands the most important rule of all: **deny everything else**. That way anything you forgot stays closed rather than open.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['#', 'From', 'To', 'Action'],
          rows: [
            ['1', 'anywhere', 'web server : 443', 'allow'],
            ['2', 'office', 'web server : 22', 'allow'],
            ['3', 'anywhere', 'anything', 'deny']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'Many firewalls differ in detail. Linux `iptables` and cloud network ACLs read in order, while cloud *security groups* contain only “allow” rules, so their order does not matter.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A firewall lets web traffic through and drops a connection to the database',
        nodes: [
          { id: 'net', type: 'cloud', at: [-250, 10], label: 'Internet', sub: 'anyone' },
          { id: 'fw', type: 'firewall', at: [-55, 10], label: 'Firewall', sub: 'checks every packet', active: true },
          { id: 'web', type: 'server', at: [150, -95], label: 'Web server', sub: 'DMZ · :443', active: true },
          { id: 'db', type: 'database', at: [150, 125], label: 'Database', sub: 'internal · :5432' }
        ],
        links: [{ from: 'net', to: 'fw' }, { from: 'fw', to: 'web' }, { from: 'fw', to: 'db' }],
        flows: [
          { route: ['net', 'fw', 'web'], label: '→ :443 ✓', kind: 'ok', dur: 2, every: 5, delay: 0.2 },
          { route: ['net', 'fw'], label: '→ :5432 ✕', kind: 'err', dur: 1.2, every: 5, delay: 2.6 }
        ],
        notes: [{ at: 'fw', text: 'first match decides', tone: 'accent' }]
      }
    },
    {
      short: 'Try the rules',
      kind: 'how',
      title: 'Build the list yourself',
      body: [
        'Below are five packets and a rule list. Turn rules on and off or move them, and watch which packets get through and which rule decided.',
        'The usual mistakes are easy to reproduce: a “deny all” that stands too high blocks everything below it, and an “allow all” for a quick test makes every later rule useless.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Move “deny all” to the top. Who can still get in?',
            'Turn on “allow all”. What happens to the database?',
            'Turn off “replies”. Why does the update fail now?'
          ]
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**Allow only what is needed.** For every open rule you should be able to say who needs it.'
        }
      ],
      scene: { type: 'firewall' }
    },
    {
      short: 'Remembering',
      kind: 'depth',
      title: 'Stateful: which packets are replies?',
      body: [
        'Your server fetches an update. The answer arrives from outside, on some random port. Must you open all ports for it? No: a **stateful** firewall remembers the outgoing connection and lets exactly its replies back in.',
        'It keeps a table much like the one NAT uses: addresses, ports and the state of the connection. A packet that claims to be a reply but matches no entry is dropped.'
      ],
      blocks: [
        {
          type: 'compare',
          cols: [
            {
              title: 'Stateless',
              items: ['Judges every packet alone', 'Needs separate rules for replies', 'Very fast, used in routers']
            },
            {
              title: 'Stateful',
              items: [
                'Knows which connection a packet belongs to',
                'Replies are allowed automatically',
                'The usual kind today'
              ]
            }
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: '**Next-generation** firewalls and web application firewalls also look inside the traffic, for example for known attack patterns. For encrypted traffic they need to end the TLS connection themselves.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'A STATEFUL FIREWALL IN BETWEEN',
        ariaLabel: 'Replies to an outgoing connection pass, an uninvited packet is dropped',
        left: { name: 'Your server', sub: 'behind the firewall', icon: 'server' },
        right: { name: 'Internet', sub: 'outside', icon: 'cloud' },
        events: [
          { dir: 'r', label: 'SYN → update server', detail: 'firewall notes: 50112 → 443', kind: 'syn' },
          { dir: 'l', label: 'SYN-ACK', detail: 'matches the entry — let in', kind: 'ok' },
          { dir: 'l', label: 'update data', detail: 'still the same connection', kind: 'ok' },
          { dir: 'l', label: 'SYN from a stranger', detail: 'no entry, no rule — dropped', kind: 'err', lost: true }
        ],
        foot: 'You may call out; strangers may not call in.'
      }
    },
    {
      short: 'Zones',
      kind: 'tradeoff',
      title: 'Do not trust the inside either',
      body: [
        'One wall around everything has a weakness: whoever gets in once can go anywhere. So networks are divided into **zones**, with a firewall between them. Servers that the public reaches stand in their own zone, the **DMZ**.',
        'If the web server is broken into, the attacker still faces a second barrier: from the DMZ, only one port on the database is open. At home, a guest Wi-Fi for visitors and smart devices follows the same idea.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['From', 'To', 'Allowed'],
          rows: [
            ['Internet', 'DMZ', 'Only 443'],
            ['DMZ', 'Internal', 'Only the database port'],
            ['Internet', 'Internal', 'Nothing']
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**Zero trust** takes this to the end: no network counts as safe, and every access must prove who it is, even from the office.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'The Internet reaches only the web server; only the web server reaches the database',
        nodes: [
          { id: 'net', type: 'cloud', at: [-250, 10], label: 'Internet', sub: 'anyone' },
          { id: 'fw', type: 'firewall', at: [-55, 10], label: 'Firewall', sub: 'between all zones', active: true },
          { id: 'web', type: 'server', at: [150, -95], label: 'Web server', sub: 'DMZ · :443', active: true },
          { id: 'db', type: 'database', at: [150, 125], label: 'Database', sub: 'internal · :5432', active: true }
        ],
        links: [{ from: 'net', to: 'fw' }, { from: 'fw', to: 'web' }, { from: 'fw', to: 'db' }],
        flows: [
          { route: ['net', 'fw', 'web'], label: '→ :443', kind: 'ok', dur: 1.9, every: 6, delay: 0.2 },
          { route: ['web', 'fw', 'db'], label: '→ :5432', kind: 'data', dur: 1.9, every: 6, delay: 2.4 },
          { route: ['net', 'fw'], label: '→ :5432 ✕', kind: 'err', dur: 1.1, every: 6, delay: 4.5 }
        ],
        notes: [
          { at: 'web', text: 'DMZ · public', tone: 'warn' },
          { at: 'db', text: 'internal only', tone: 'green', dx: 170, dy: -30 }
        ]
      }
    },
    {
      short: 'The VPN tunnel',
      kind: 'how',
      title: 'A VPN: a letter inside a letter',
      body: [
        'You sit in a hotel and need a file from the office, whose server has only a private address. A **VPN** (virtual private network) encrypts your whole packet and puts it **inside another packet** addressed to the office’s VPN gateway.',
        'It is encapsulation, which you know, with encryption added. The hotel and every router on the way see only the outer packet. The gateway unpacks it and forwards the inner one as if you were sitting in the office.'
      ],
      blocks: [
        {
          type: 'code',
          lang: 'One packet inside another',
          lines: [
            'outside:  192.168.1.10 → 203.0.113.9   UDP     ← visible to all',
            '  🔒 inside:  10.8.0.2 → 10.0.0.20   TCP :445   ← encrypted'
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'The extra headers need room. That is why VPN tunnels have a smaller **MTU**, often around 1400.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'An encrypted tunnel leads from the hotel through the Internet to the office',
        nodes: [
          { id: 'you', type: 'laptop', at: [-290, 95], label: 'Your laptop', sub: '10.8.0.2 · VPN', active: true },
          { id: 'wifi', type: 'accesspoint', at: [-130, 5], label: 'Hotel Wi-Fi', sub: 'not trusted' },
          { id: 'cloud', type: 'cloud', at: [30, -85], label: 'Internet', sub: 'sees only the tunnel' },
          { id: 'gw', type: 'lock', at: [190, 5], label: 'VPN gateway', sub: '203.0.113.9', active: true },
          { id: 'files', type: 'server', at: [340, 108], label: 'File server', sub: '10.0.0.20', active: true }
        ],
        links: [
          { from: 'you', to: 'wifi', kind: 'secure' },
          { from: 'wifi', to: 'cloud', kind: 'secure' },
          { from: 'cloud', to: 'gw', kind: 'secure' },
          { from: 'gw', to: 'files' }
        ],
        flows: [
          { route: ['you', 'wifi', 'cloud', 'gw'], label: '🔒🔒🔒', kind: 'tls', dur: 2.3, every: 7, delay: 0.2 },
          { route: ['gw', 'files'], label: '→ 10.0.0.20', kind: 'ok', dur: 1, every: 7, delay: 2.6 },
          { route: ['files', 'gw'], label: 'file', kind: 'ok', dur: 1, every: 7, delay: 3.8 },
          { route: ['gw', 'cloud', 'wifi', 'you'], label: '🔒🔒🔒', kind: 'tls', dur: 1.9, every: 7, delay: 4.9 }
        ],
        notes: [{ at: 'wifi', text: 'sees only 🔒', tone: 'warn' }, { at: 'gw', text: 'unpacks', tone: 'green' }]
      }
    },
    {
      short: 'Limits of a VPN',
      kind: 'tradeoff',
      title: 'What a VPN does not do',
      body: [
        'Advertised “privacy VPNs” work the same way, only that the gateway belongs to a company. The Wi-Fi and your provider then see less, but the VPN company sees what they saw before. **You do not remove trust, you move it.**',
        'After the gateway the tunnel ends, so HTTPS stays necessary. And no VPN protects against a fake website you log in to yourself, a weak password or malware on your computer.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Technology', 'Runs over', 'Typical use'],
          rows: [
            ['WireGuard', 'UDP', 'Modern, small and fast'],
            ['IPsec', 'IP · UDP 500, 4500', 'Linking offices, built into phones'],
            ['OpenVPN', 'UDP or TCP', 'Works almost everywhere']
          ]
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**When it is worth it:** to reach private networks, and on Wi-Fi you do not trust. For normal browsing, HTTPS already does most of the work.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Beyond the VPN gateway the traffic travels without the tunnel',
        nodes: [
          { id: 'you', type: 'laptop', at: [-245, 90], label: 'You', sub: 'any Wi-Fi', active: true },
          { id: 'gw', type: 'lock', at: [-60, 0], label: 'VPN provider', sub: 'sees your traffic', active: true },
          { id: 'cloud', type: 'cloud', at: [115, -85], label: 'Internet', sub: 'no tunnel here' },
          { id: 'site', type: 'server', at: [275, 85], label: 'Website', sub: 'sees the VPN’s address', active: true }
        ],
        links: [{ from: 'you', to: 'gw', kind: 'secure' }, { from: 'gw', to: 'cloud' }, { from: 'cloud', to: 'site' }],
        flows: [
          { route: ['you', 'gw'], label: '🔒 tunnel', kind: 'tls', dur: 1.4, every: 5.4, delay: 0.2 },
          { route: ['gw', 'cloud', 'site'], label: 'HTTP readable!', kind: 'warn', dur: 2.2, every: 5.4, delay: 1.8 }
        ],
        notes: [{ at: 'gw', text: 'the tunnel ends here', tone: 'red' }]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'Defence in layers',
      body: [
        'No single measure is enough. A firewall limits who can knock, zones limit how far a break-in reaches, TLS and VPNs protect data on the way, and updates close the holes in the programs behind the open ports.',
        'You now have all the pieces. In the last lesson they come together: we follow one web request from pressing Enter to the finished page.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'Rules are read from the top; the first match decides',
            'End with “deny everything else”',
            'Stateful firewalls let replies back in by themselves',
            'Zones keep one break-in from spreading',
            'A VPN is an encrypted packet inside another packet'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Firewall, zones and encryption work together',
        nodes: [
          { id: 'net', type: 'cloud', at: [-250, 10], label: 'Internet', sub: 'anyone' },
          { id: 'fw', type: 'firewall', at: [-55, 10], label: 'Firewall', sub: 'checks every packet', active: true },
          { id: 'web', type: 'server', at: [150, -95], label: 'Web server', sub: 'DMZ · :443', active: true },
          { id: 'db', type: 'database', at: [150, 125], label: 'Database', sub: 'internal · :5432', active: true }
        ],
        links: [{ from: 'net', to: 'fw' }, { from: 'fw', to: 'web' }, { from: 'fw', to: 'db' }],
        flows: [
          { route: ['net', 'fw', 'web'], label: '🔒 :443', kind: 'tls', dur: 1.9, every: 6, delay: 0.2 },
          { route: ['web', 'fw', 'db'], label: '→ :5432', kind: 'data', dur: 1.8, every: 6, delay: 2.3 },
          { route: ['web', 'fw', 'net'], label: '🔒 200 OK', kind: 'ok', dur: 1.7, every: 6, delay: 4.2 }
        ],
        notes: [{ at: 'fw', text: 'only what is needed ✓', tone: 'green' }]
      }
    }
  ]
};
