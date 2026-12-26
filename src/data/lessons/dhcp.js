/* DHCP: Getting an Address — Vietnamese: src/i18n/vi/lessons/dhcp.js */

export const dhcp = {
  id: 'dhcp',
  title: 'DHCP: Getting an Address',
  summary: 'A device joins a network knowing nothing. Four short messages later it has an address, a mask, a gateway and a DNS server.',
  minutes: 7,
  goals: [
    { text: 'What a device needs before it can talk', step: 1 },
    { text: 'The four DHCP messages', step: 2 },
    { text: 'What a lease contains', step: 3 },
    { text: 'How leases are renewed', step: 4 },
    { text: 'When to use a fixed address, and what can go wrong', step: 5 }
  ],
  steps: [
    {
      short: 'Nothing configured',
      kind: 'problem',
      title: 'A new device knows nothing',
      body: [
        'You join the Wi-Fi in a café and it simply works. Yet a moment earlier your laptop had no IP address, did not know the subnet mask, and had never heard of the local router.',
        'Typing these settings by hand works for one computer, but not for a thousand, and two people could pick the same address. **DHCP** (Dynamic Host Configuration Protocol) hands them out automatically.'
      ],
      blocks: [
        {
          type: 'terms',
          items: [
            { term: 'IP address', text: 'Who am I on this network?' },
            { term: 'Subnet mask', text: 'Which addresses are local?' },
            { term: 'Default gateway', text: 'Who carries my packets to other networks?' },
            { term: 'DNS server', text: 'Who turns names into addresses?' }
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**The puzzle:** how do you ask for an address when you have no address to send from, and do not know whom to ask?'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A new laptop joins a home network without any IP configuration',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'New laptop', sub: 'no address yet', active: true },
          { id: 'switch', type: 'switch', at: [-80, 0], label: 'Switch', sub: 'home LAN' },
          {
            id: 'server',
            type: 'router',
            at: [85, -88],
            label: 'DHCP server',
            sub: 'inside the home router',
            active: true
          },
          { id: 'phone', type: 'phone', at: [100, 95], label: 'Phone', sub: '192.168.1.11' }
        ],
        links: [
          { from: 'client', to: 'switch' },
          { from: 'server', to: 'switch' },
          { from: 'phone', to: 'switch', kind: 'wireless' }
        ],
        flows: [],
        notes: [
          { at: 'client', text: 'IP? mask? gateway? DNS?', tone: 'red' },
          { at: 'server', text: 'has a pool of free addresses', tone: 'green' }
        ]
      }
    },
    {
      short: 'Discover to ACK',
      kind: 'how',
      title: 'Four messages: Discover, Offer, Request, ACK',
      body: [
        'The laptop shouts to the whole link, like ARP does. It sends a **Discover** from `0.0.0.0` to the broadcast address `255.255.255.255`: “Is there a DHCP server?” A server answers with an **Offer**.',
        'The laptop then broadcasts a **Request** for the address it chose. If two servers made offers, the other one sees this and takes its offer back. The server confirms with an **ACK**, and only now may the laptop use the address.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Discover — “Any DHCP server here?”',
            'Offer — “You could have 192.168.1.10.”',
            'Request — “I will take 192.168.1.10.”',
            'ACK — “It is yours for 24 hours.”'
          ]
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**Remember DORA:** Discover, Offer, Request, ACK. DHCP runs over UDP: the server listens on port 67, the client on port 68.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'DHCP · DORA',
        ariaLabel: 'Four DHCP messages between a laptop and a DHCP server',
        left: { name: 'Laptop', sub: '0.0.0.0 · UDP 68', icon: 'client' },
        right: { name: 'DHCP server', sub: '192.168.1.1 · UDP 67', icon: 'server' },
        events: [
          { dir: 'r', label: 'Discover', detail: 'broadcast to 255.255.255.255', kind: 'query' },
          {
            dir: 'l',
            label: 'Offer · 192.168.1.10',
            detail: 'address, mask, gateway, DNS, lease time',
            kind: 'answer'
          },
          {
            dir: 'r',
            label: 'Request · 192.168.1.10',
            detail: 'broadcast again, so other servers know',
            kind: 'query'
          },
          { dir: 'l', label: 'ACK', detail: 'the lease starts now', kind: 'ok' }
        ],
        foot: 'Ask everyone, get an offer, accept it, get it confirmed.'
      }
    },
    {
      short: 'Inside a lease',
      kind: 'depth',
      title: 'What the laptop received',
      body: [
        'An address from DHCP is not a gift but a **lease**: the laptop may use it for a limited time. The server keeps a table of who holds which address, so it never gives the same one to two devices.',
        'The other settings travel along as **options**. With them the laptop has everything the next lessons rely on: it can tell local from remote, reach the gateway and look up names.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Setting', 'Example', 'Used for'],
          rows: [
            ['IP address', '192.168.1.10', 'The laptop’s own address'],
            ['Subnet mask', '255.255.255.0', 'Deciding local or remote'],
            ['Default gateway', '192.168.1.1', 'Leaving the local network'],
            ['DNS server', '192.168.1.1', 'Looking up names'],
            ['Lease time', '86400 s', 'How long it may be used']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'See yours with `ipconfig /all` on Windows. On Linux, `ip addr` shows the address and its remaining lifetime.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'The laptop now has a complete configuration and can reach the Internet through its gateway',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'New laptop', sub: '192.168.1.10', active: true },
          { id: 'switch', type: 'switch', at: [-80, 0], label: 'Switch', sub: 'home LAN' },
          {
            id: 'server',
            type: 'router',
            at: [85, -88],
            label: 'DHCP server',
            sub: 'inside the home router',
            active: true
          },
          { id: 'phone', type: 'phone', at: [100, 95], label: 'Phone', sub: '192.168.1.11' }
        ],
        links: [
          { from: 'client', to: 'switch' },
          { from: 'server', to: 'switch' },
          { from: 'phone', to: 'switch', kind: 'wireless' }
        ],
        flows: [
          {
            route: ['client', 'switch', 'server'],
            label: 'to the gateway',
            kind: 'ok',
            dur: 1.9,
            every: 4,
            delay: 0.2
          }
        ],
        notes: [
          { at: 'client', text: '192.168.1.10/24 · gw .1', tone: 'green' },
          { at: 'server', text: '.10 → laptop · .11 → phone', tone: 'accent' }
        ]
      }
    },
    {
      short: 'Renewal',
      kind: 'how',
      title: 'Renewing before time runs out',
      body: [
        'Halfway through the lease, the laptop quietly asks the same server for more time. This needs only a Request and an ACK, sent directly, because both sides already know each other.',
        'If that server does not answer, the laptop tries again, and at 87.5% of the lease it broadcasts to *any* DHCP server. If the lease really expires, it must stop using the address and start over with a Discover.'
      ],
      blocks: [
        {
          type: 'formula',
          text: '24 h lease → renew at 12 h → ask anyone at 21 h',
          note: '50% and 87.5% of the lease time are the usual defaults.'
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**Why leases at all?** Guests leave without saying goodbye. When a lease runs out, the address returns to the pool by itself.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'LEASE RENEWAL',
        ariaLabel: 'A laptop renews its DHCP lease with one request and one acknowledgement',
        left: { name: 'Laptop', sub: '192.168.1.10', icon: 'client' },
        right: { name: 'DHCP server', sub: '192.168.1.1', icon: 'server' },
        events: [
          { dir: 'r', label: 'Request · keep .10?', detail: 'after 12 hours · unicast', kind: 'query' },
          { dir: 'l', label: 'ACK · 24 h more', detail: 'the clock starts again', kind: 'ok' },
          { dir: 'r', label: 'Release', detail: 'optional: “I am leaving”', kind: 'ctrl' }
        ],
        foot: 'As long as you stay, you usually keep the same address.'
      }
    },
    {
      short: 'Fixed or automatic',
      kind: 'tradeoff',
      title: 'Fixed addresses, and when DHCP fails',
      body: [
        'Servers and printers should not move around. Give them a **static** address outside the pool, or better a **reservation**: the DHCP server always hands the same address to the same MAC.',
        'If no server answers, most systems pick a random address in `169.254.0.0/16`. It works only on the local link, so seeing it is a reliable sign that DHCP failed.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Symptom', 'Likely cause'],
          rows: [
            ['Address starts with 169.254', 'No DHCP server answered'],
            ['Some devices get no address', 'The pool is used up'],
            ['“IP address conflict”', 'A static address inside the pool'],
            ['Wrong gateway or DNS', 'A second, unwanted DHCP server']
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**Routers do not forward broadcasts.** With many subnets, each router runs a **DHCP relay** that passes the requests on to one central server.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A laptop gets no answer from the DHCP server and falls back to a link-local address',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'New laptop', sub: '169.254.17.203', active: true },
          { id: 'switch', type: 'switch', at: [-80, 0], label: 'Switch', sub: 'home LAN' },
          { id: 'server', type: 'router', at: [85, -88], label: 'DHCP server', sub: 'not answering', dim: true },
          { id: 'printer', type: 'pc', at: [100, 95], label: 'Printer', sub: 'reserved: .50' }
        ],
        links: [{ from: 'client', to: 'switch' }, { from: 'server', to: 'switch' }, { from: 'printer', to: 'switch' }],
        flows: [{ route: ['client', 'switch'], label: 'Discover…', kind: 'err', dur: 1.3, every: 2.6, delay: 0.2 }],
        notes: [
          { at: 'client', text: '169.254 = DHCP failed', tone: 'red' },
          { at: 'printer', text: 'always the same address', tone: 'green', dx: 175, dy: -58 }
        ]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'DHCP, wrapped up',
      body: [
        'DHCP turns “plug in and it works” into four messages. The device broadcasts, a server offers, the device accepts, and the server confirms a lease with everything needed to join the network.',
        'The laptop now has an address and knows its gateway. Next: what does that gateway do with a packet for the other side of the world?'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'DHCP supplies address, mask, gateway and DNS server',
            'DORA: Discover, Offer, Request, ACK over UDP 67 and 68',
            'An address is leased and renewed at half time',
            'Reservations give a device the same address every time',
            '169.254.x.x means that no DHCP server answered'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A laptop receives its configuration from the DHCP server',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'New laptop', sub: '192.168.1.10', active: true },
          { id: 'switch', type: 'switch', at: [-80, 0], label: 'Switch', sub: 'home LAN' },
          {
            id: 'server',
            type: 'router',
            at: [85, -88],
            label: 'DHCP server',
            sub: 'inside the home router',
            active: true
          },
          { id: 'phone', type: 'phone', at: [100, 95], label: 'Phone', sub: '192.168.1.11' }
        ],
        links: [
          { from: 'client', to: 'switch' },
          { from: 'server', to: 'switch' },
          { from: 'phone', to: 'switch', kind: 'wireless' }
        ],
        flows: [
          { route: ['client', 'switch', 'server'], label: 'Discover', kind: 'query', dur: 1.4, every: 6, delay: 0.2 },
          { route: ['server', 'switch', 'client'], label: 'Offer', kind: 'info', dur: 1.2, every: 6, delay: 1.7 },
          { route: ['client', 'switch', 'server'], label: 'Request', kind: 'query', dur: 1.2, every: 6, delay: 3 },
          { route: ['server', 'switch', 'client'], label: 'ACK', kind: 'ok', dur: 1.4, every: 6, delay: 4.3 }
        ],
        notes: [{ at: 'client', text: 'ready to talk ✓', tone: 'green' }]
      }
    }
  ]
};
