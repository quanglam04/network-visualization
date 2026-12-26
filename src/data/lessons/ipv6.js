/* IPv6: Room for Everyone — Vietnamese: src/i18n/vi/lessons/ipv6.js */

export const ipv6 = {
  id: 'ipv6',
  title: 'IPv6: Room for Everyone',
  summary: 'Four billion addresses were not enough. IPv6 brings vastly more, and lets devices configure themselves.',
  minutes: 8,
  goals: [
    { text: 'Why IPv4 ran out', step: 1 },
    { text: 'Reading and shortening an IPv6 address', step: 2 },
    { text: 'The kinds of IPv6 address', step: 3 },
    { text: 'Self-configuration without ARP', step: 4 },
    { text: 'How IPv4 and IPv6 live side by side', step: 5 }
  ],
  steps: [
    {
      short: 'IPv4 ran out',
      kind: 'problem',
      title: 'Too many devices, too few addresses',
      body: [
        'IPv4 has about 4.3 billion addresses, fewer than there are people. The last large blocks were handed out in **2011**. Since then the Internet has kept growing mainly by sharing addresses through NAT.',
        '**IPv6** solves this at the root with 128-bit addresses. Every device can have its own public address again, and direct connections become simple.'
      ],
      blocks: [
        {
          type: 'formula',
          text: '2³² ≈ 4.3 × 10⁹    →    2¹²⁸ ≈ 3.4 × 10³⁸',
          note: 'Each extra bit doubles the number, and IPv6 adds 96 of them.'
        },
        {
          type: 'callout',
          tone: 'insight',
          text: 'You may be using it right now: many mobile and home networks already give every device an IPv6 address.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A laptop with its own public IPv6 address talks directly to a server',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-240, 88], label: 'Laptop', sub: '2001:db8:1::10', active: true },
          { id: 'router', type: 'router', at: [-75, -5], label: 'Router', sub: '2001:db8:1::/64', active: true },
          { id: 'cloud', type: 'cloud', at: [90, -90], label: 'Internet', sub: 'IPv4 + IPv6' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Web server', sub: '2001:db8:9::80', active: true }
        ],
        links: [{ from: 'laptop', to: 'router' }, { from: 'router', to: 'cloud' }, { from: 'cloud', to: 'server' }],
        flows: [
          {
            route: ['laptop', 'router', 'cloud', 'server'],
            label: 'no NAT needed',
            kind: 'ok',
            dur: 2.6,
            every: 5,
            delay: 0.2
          }
        ],
        notes: [
          { at: 'laptop', text: 'its own public address', tone: 'green' },
          { at: 'router', text: 'only forwards', tone: 'blue' }
        ]
      }
    },
    {
      short: 'Reading an address',
      kind: 'concept',
      title: 'Eight groups, two shortcuts',
      body: [
        'An IPv6 address is written as **eight groups of four hex digits**. Two rules make it shorter: leave out leading zeros in a group, and replace **one** run of all-zero groups with `::`.',
        'The prefix works as in IPv4. In a normal network the first **64 bits** name the network and the last 64 the interface, so there is no more counting hosts per subnet.'
      ],
      blocks: [
        {
          type: 'code',
          lang: 'Shortening',
          lines: [
            '2001:0db8:0001:0000:0000:0000:0000:0010',
            '2001:db8:1:0:0:0:0:10          ← no leading zeros',
            '2001:db8:1::10                 ← zeros become ::'
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**`::` only once.** With two of them, nobody could tell how many zero groups each one stands for.'
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'In a URL the address goes in brackets, `http://[2001:db8:1::10]:8080/`, because the colons would clash with the port.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'The first 64 bits name the network, the last 64 bits the interface',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-240, 88], label: 'Laptop', sub: '2001:db8:1::10', active: true },
          { id: 'router', type: 'router', at: [-75, -5], label: 'Router', sub: '2001:db8:1::/64', active: true },
          { id: 'cloud', type: 'cloud', at: [90, -90], label: 'Internet', sub: 'IPv4 + IPv6' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Web server', sub: '2001:db8:9::80', active: true }
        ],
        links: [{ from: 'laptop', to: 'router' }, { from: 'router', to: 'cloud' }, { from: 'cloud', to: 'server' }],
        flows: [],
        notes: [
          { at: 'laptop', text: '2001:db8:1: · :10', tone: 'accent' },
          { at: 'router', text: 'one network = one /64', tone: 'blue' }
        ]
      }
    },
    {
      short: 'Kinds of address',
      kind: 'depth',
      title: 'One interface, several addresses',
      body: [
        'An IPv6 interface normally has at least two addresses. The **link-local** one, starting with `fe80`, exists as soon as the interface is up and works only on the local link. The **global** one is reachable from the Internet.',
        'There is **no broadcast** any more. Messages for many devices use **multicast**: only those that joined the group listen.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Starts with', 'Kind', 'IPv4 counterpart'],
          rows: [
            ['2 or 3', 'Global — public', 'Public address'],
            ['fe80', 'Link-local', '169.254.0.0/16'],
            ['fc or fd', 'Unique local — private', '192.168.0.0/16 and others'],
            ['ff', 'Multicast', 'Multicast and broadcast'],
            ['::1', 'Loopback', '127.0.0.1']
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'The laptop has a link-local and a global IPv6 address',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-240, 88], label: 'Laptop', sub: '2001:db8:1::10', active: true },
          { id: 'router', type: 'router', at: [-75, -5], label: 'Router', sub: '2001:db8:1::/64', active: true },
          { id: 'cloud', type: 'cloud', at: [90, -90], label: 'Internet', sub: 'IPv4 + IPv6' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Web server', sub: '2001:db8:9::80', active: true }
        ],
        links: [{ from: 'laptop', to: 'router' }, { from: 'router', to: 'cloud' }, { from: 'cloud', to: 'server' }],
        flows: [
          { route: ['laptop', 'router'], label: 'fe80::…', kind: 'info', dur: 1.4, every: 6, delay: 0.2 },
          {
            route: ['laptop', 'router', 'cloud', 'server'],
            label: '2001:db8:1::10',
            kind: 'data',
            dur: 2.6,
            every: 6,
            delay: 2
          }
        ],
        notes: [
          { at: 'router', text: 'link-local ends here', tone: 'warn' },
          { at: 'server', text: 'global reaches this far', tone: 'green' }
        ]
      }
    },
    {
      short: 'Self-configuration',
      kind: 'how',
      title: 'Building an address without a server',
      body: [
        'With **SLAAC** (stateless address autoconfiguration), the laptop asks for a router, and the router announces the network’s prefix. The laptop adds 64 bits of its own, usually random and changed regularly for privacy, and the address is ready.',
        'It then asks whether anyone already uses that address. The same **Neighbor Discovery** messages, part of ICMPv6, also replace ARP: they find the MAC address for an IPv6 address by multicast.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Job', 'IPv4', 'IPv6'],
          rows: [
            ['Get an address', 'DHCP', 'SLAAC or DHCPv6'],
            ['IP → MAC', 'ARP · broadcast', 'Neighbor Discovery · multicast'],
            ['Find the gateway', 'From DHCP', 'From the router’s announcement']
          ]
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'SLAAC · ADDRESS WITHOUT A SERVER',
        ariaLabel: 'A laptop builds its own IPv6 address from the prefix announced by the router',
        left: { name: 'Laptop', sub: 'fe80::a1 · link-local', icon: 'client' },
        right: { name: 'Router', sub: 'fe80::1', icon: 'cloud' },
        events: [
          { dir: 'r', label: 'Router Solicitation', detail: '“Any routers here?” · multicast', kind: 'query' },
          {
            dir: 'l',
            label: 'Router Advertisement',
            detail: 'prefix 2001:db8:1::/64 · “I am the gateway”',
            kind: 'answer'
          },
          { dir: 'r', label: 'anyone using ::10?', detail: 'silence means the address is free', kind: 'query' },
          { dir: 'r', label: 'who is fe80::1?', detail: 'Neighbor Solicitation — the new ARP', kind: 'query' },
          { dir: 'l', label: 'my MAC is 9C:3D:…', detail: 'Neighbor Advertisement', kind: 'ok' }
        ],
        foot: 'The router gives the street; the laptop picks its own house number.'
      }
    },
    {
      short: 'Side by side',
      kind: 'tradeoff',
      title: 'Living with two versions',
      body: [
        'IPv4 and IPv6 **cannot talk to each other directly**. A device with only IPv6 cannot reach an IPv4-only server without help. That is why the change is taking decades.',
        'The usual answer is **dual stack**: run both. DNS returns an `A` record for IPv4 and `AAAA` for IPv6. Browsers try IPv6 first and switch to IPv4 after a fraction of a second if it does not answer.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Approach', 'Idea'],
          rows: [
            ['Dual stack', 'Every device has both addresses'],
            ['Tunnel', 'IPv6 packets travel inside IPv4 packets'],
            ['NAT64', 'A gateway translates for IPv6-only devices']
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**No NAT does not mean no protection.** NAT hid your devices by accident. With IPv6 a firewall has to do that on purpose, so check that your router blocks incoming connections.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A dual-stack laptop tries IPv6 first and falls back to IPv4',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-240, 88], label: 'Laptop', sub: 'IPv4 + IPv6', active: true },
          { id: 'router', type: 'router', at: [-75, -5], label: 'Router', sub: 'dual stack', active: true },
          { id: 'cloud', type: 'cloud', at: [90, -90], label: 'Internet', sub: 'IPv4 + IPv6' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Web server', sub: 'A + AAAA', active: true }
        ],
        links: [{ from: 'laptop', to: 'router' }, { from: 'router', to: 'cloud' }, { from: 'cloud', to: 'server' }],
        flows: [
          {
            route: ['laptop', 'router', 'cloud', 'server'],
            label: 'IPv6 first',
            kind: 'ok',
            dur: 2.4,
            every: 6,
            delay: 0.2
          },
          {
            route: ['laptop', 'router', 'cloud', 'server'],
            label: 'IPv4 if needed',
            kind: 'data',
            dur: 2.4,
            every: 6,
            delay: 3
          }
        ],
        notes: [{ at: 'server', text: 'reachable both ways', tone: 'green' }]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'IPv6, wrapped up',
      body: [
        'IPv6 changes the address, not the principle: prefixes, routing tables and hop limits work as you already know. It adds room, drops broadcast and lets devices configure themselves.',
        'That completes the network layer: packets can now reach any host. Next we climb to Layer 4 and ask which *program* on that host should get them.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            '128 bits, written as eight hex groups; `::` replaces one run of zeros',
            'A normal network is a /64',
            'fe80 is link-local; 2 and 3 are global',
            'SLAAC and Neighbor Discovery take over from DHCP and ARP',
            'Dual stack keeps both versions running side by side'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'An IPv6 packet travels end to end without address translation',
        nodes: [
          { id: 'laptop', type: 'laptop', at: [-240, 88], label: 'Laptop', sub: '2001:db8:1::10', active: true },
          { id: 'router', type: 'router', at: [-75, -5], label: 'Router', sub: '2001:db8:1::/64', active: true },
          { id: 'cloud', type: 'cloud', at: [90, -90], label: 'Internet', sub: 'IPv4 + IPv6' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Web server', sub: '2001:db8:9::80', active: true }
        ],
        links: [{ from: 'laptop', to: 'router' }, { from: 'router', to: 'cloud' }, { from: 'cloud', to: 'server' }],
        flows: [
          {
            route: ['laptop', 'router', 'cloud', 'server'],
            label: 'request',
            kind: 'req',
            dur: 2.4,
            every: 6,
            delay: 0.2
          },
          {
            route: ['server', 'cloud', 'router', 'laptop'],
            label: 'response',
            kind: 'ok',
            dur: 2.4,
            every: 6,
            delay: 3
          }
        ],
        notes: [{ at: 'router', text: 'addresses stay the same', tone: 'accent' }]
      }
    }
  ]
};
