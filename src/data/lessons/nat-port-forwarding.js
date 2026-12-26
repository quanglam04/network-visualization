/* NAT: Many Devices, One Address — Vietnamese: src/i18n/vi/lessons/nat-port-forwarding.js */

export const natPortForwarding = {
  id: 'nat-port-forwarding',
  title: 'NAT: Many Devices, One Address',
  summary: 'Your whole home shares a single public IP address. Port numbers are what keeps everyone’s traffic apart.',
  minutes: 7,
  goals: [
    { text: 'Why changing the address is not enough', step: 1 },
    { text: 'How the translation table works', step: 2 },
    { text: 'How replies find their way back', step: 3 },
    { text: 'Letting connections in with port forwarding', step: 4 },
    { text: 'The price of NAT', step: 5 }
  ],
  steps: [
    {
      short: 'One address for all',
      kind: 'problem',
      title: 'Ten devices, one public address',
      body: [
        'You already know that private addresses such as `192.168.1.10` never appear on the Internet, and that the router replaces them with its own public address. But that raises a question.',
        'Two laptops open the same website at the same moment. To the server, both requests come from `203.0.113.7`. When two answers arrive at that address, **which laptop gets which?**'
      ],
      blocks: [
        {
          type: 'callout',
          tone: 'insight',
          text: 'An IP address names a house. To deliver to the right person inside, you need something more — and every TCP and UDP header already carries it: the **port**.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Two laptops behind one router send requests to the same web server',
        nodes: [
          { id: 'a', type: 'laptop', at: [-265, -55], label: 'Laptop A', sub: '192.168.1.10', active: true },
          { id: 'b', type: 'laptop', at: [-265, 115], label: 'Laptop B', sub: '192.168.1.11', active: true },
          { id: 'router', type: 'router', at: [-70, 30], label: 'Home router', sub: '203.0.113.7', active: true },
          { id: 'cloud', type: 'cloud', at: [115, -45], label: 'Internet', sub: 'public addresses' },
          {
            id: 'server',
            type: 'server',
            at: [290, 60],
            label: 'Web server',
            sub: '93.184.216.34 : 443',
            active: true
          }
        ],
        links: [
          { from: 'a', to: 'router' },
          { from: 'b', to: 'router' },
          { from: 'router', to: 'cloud' },
          { from: 'cloud', to: 'server' }
        ],
        flows: [
          { route: ['a', 'router', 'cloud', 'server'], label: 'from A', kind: 'req', dur: 2.2, every: 6, delay: 0.2 },
          { route: ['b', 'router', 'cloud', 'server'], label: 'from B', kind: 'data', dur: 2.2, every: 6, delay: 0.9 },
          {
            route: ['server', 'cloud', 'router'],
            label: 'to 203.0.113.7 — A or B?',
            kind: 'warn',
            dur: 1.9,
            every: 6,
            delay: 3.6
          }
        ],
        notes: [{ at: 'router', text: 'who gets the answer?', tone: 'red', dy: -120 }]
      }
    },
    {
      short: 'The table',
      kind: 'how',
      title: 'The router rewrites the port too',
      body: [
        'When a packet leaves, the router replaces the source address **and picks a free source port**. It writes both versions into its **translation table**. This is NAPT, often called PAT or simply NAT.',
        'Here both laptops happen to use port `51234`. That is no problem: outside, they become `40001` and `40002`, so every conversation stays unique.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Inside', 'Outside', 'Talking to'],
          rows: [
            ['192.168.1.10 : 51234', '203.0.113.7 : 40001', '93.184.216.34 : 443'],
            ['192.168.1.11 : 51234', '203.0.113.7 : 40002', '93.184.216.34 : 443']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'Many routers keep the original port when it is free, and change it only if two devices collide.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'The router gives each laptop’s connection its own public port',
        nodes: [
          { id: 'a', type: 'laptop', at: [-265, -55], label: 'Laptop A', sub: '192.168.1.10', active: true },
          { id: 'b', type: 'laptop', at: [-265, 115], label: 'Laptop B', sub: '192.168.1.11', active: true },
          { id: 'router', type: 'router', at: [-70, 30], label: 'Home router', sub: '203.0.113.7', active: true },
          { id: 'cloud', type: 'cloud', at: [115, -45], label: 'Internet', sub: 'public addresses' },
          {
            id: 'server',
            type: 'server',
            at: [290, 60],
            label: 'Web server',
            sub: '93.184.216.34 : 443',
            active: true
          }
        ],
        links: [
          { from: 'a', to: 'router' },
          { from: 'b', to: 'router' },
          { from: 'router', to: 'cloud' },
          { from: 'cloud', to: 'server' }
        ],
        flows: [
          { route: ['a', 'router'], label: ':51234', kind: 'req', dur: 1.1, every: 6, delay: 0.2 },
          { route: ['router', 'cloud', 'server'], label: ':40001', kind: 'req', dur: 1.9, every: 6, delay: 1.3 },
          { route: ['b', 'router'], label: ':51234', kind: 'data', dur: 1.1, every: 6, delay: 1.6 },
          { route: ['router', 'cloud', 'server'], label: ':40002', kind: 'data', dur: 1.9, every: 6, delay: 2.7 }
        ],
        notes: [{ at: 'router', text: '.10→40001 · .11→40002', tone: 'accent', dy: -120 }]
      }
    },
    {
      short: 'The way back',
      kind: 'how',
      title: 'Replies are looked up in the table',
      body: [
        'The server answers to `203.0.113.7:40002`. The router finds port 40002 in its table, writes `192.168.1.11:51234` back in as the destination, and passes the packet to laptop B.',
        'Neither the laptop nor the server notices anything. Entries that stay unused are removed: after hours for TCP, but often after only a minute or so for UDP.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Packet arrives for 203.0.113.7 : 40002',
            'Look up 40002 → 192.168.1.11 : 51234',
            'Rewrite the destination, recompute the checksums',
            'Forward to laptop B'
          ]
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**Why apps send “keep-alives”:** chat apps and games send a tiny packet every few seconds so that their entry in the table does not disappear.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A reply to port 40002 is translated back to laptop B',
        nodes: [
          { id: 'a', type: 'laptop', at: [-265, -55], label: 'Laptop A', sub: '192.168.1.10', dim: true },
          { id: 'b', type: 'laptop', at: [-265, 115], label: 'Laptop B', sub: '192.168.1.11', active: true },
          { id: 'router', type: 'router', at: [-70, 30], label: 'Home router', sub: '203.0.113.7', active: true },
          { id: 'cloud', type: 'cloud', at: [115, -45], label: 'Internet', sub: 'public addresses' },
          {
            id: 'server',
            type: 'server',
            at: [290, 60],
            label: 'Web server',
            sub: '93.184.216.34 : 443',
            active: true
          }
        ],
        links: [
          { from: 'a', to: 'router' },
          { from: 'b', to: 'router' },
          { from: 'router', to: 'cloud' },
          { from: 'cloud', to: 'server' }
        ],
        flows: [
          { route: ['server', 'cloud', 'router'], label: '→ :40002', kind: 'ok', dur: 1.9, every: 5, delay: 0.2 },
          { route: ['router', 'b'], label: '→ .11:51234', kind: 'ok', dur: 1.3, every: 5, delay: 2.2 }
        ],
        notes: [{ at: 'router', text: '40002 = laptop B ✓', tone: 'green', dy: -120 }]
      }
    },
    {
      short: 'Letting others in',
      kind: 'problem',
      title: 'What if the outside starts?',
      body: [
        'You run a game server at home on `192.168.1.20`. A friend connects to your public address, but no entry in the table matches, because nobody inside started this conversation. The router has no idea where to send the packet, and drops it.',
        '**Port forwarding** is an entry you write by hand: “whatever arrives on port 25565 goes to `192.168.1.20`”. Give that machine a fixed address, or the rule will point at the wrong device one day.'
      ],
      blocks: [
        { type: 'code', lang: 'Port forwarding rule', lines: ['TCP  203.0.113.7:25565  →  192.168.1.20:25565'] },
        {
          type: 'callout',
          tone: 'warn',
          text: '**An open port is open to everyone.** Scanners find it within hours. Forward only what you need, and keep that service up to date.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Port forwarding sends an incoming connection to a game server inside the home network',
        nodes: [
          { id: 'game', type: 'server', at: [-230, 90], label: 'Game server', sub: '192.168.1.20', active: true },
          { id: 'router', type: 'router', at: [-60, 0], label: 'Home router', sub: '203.0.113.7', active: true },
          { id: 'cloud', type: 'cloud', at: [110, -85], label: 'Internet', sub: 'anyone' },
          { id: 'friend', type: 'pc', at: [270, 80], label: 'Friend', sub: '198.51.100.23', active: true }
        ],
        links: [{ from: 'game', to: 'router' }, { from: 'router', to: 'cloud' }, { from: 'cloud', to: 'friend' }],
        flows: [
          { route: ['friend', 'cloud', 'router'], label: '→ :22', kind: 'err', dur: 1.9, every: 6.4, delay: 0.2 },
          {
            route: ['friend', 'cloud', 'router', 'game'],
            label: '→ :25565',
            kind: 'ok',
            dur: 2.6,
            every: 6.4,
            delay: 2.8
          }
        ],
        notes: [{ at: 'router', text: '25565 → .20 · others ✕', tone: 'accent' }]
      }
    },
    {
      short: 'The price',
      kind: 'tradeoff',
      title: 'A useful trick with side effects',
      body: [
        'NAT bought IPv4 decades of extra life. But two people behind two NATs cannot simply call each other. Video calls and games ask a helper server, using **STUN**, what they look like from outside, and then both send at once to create the table entries. If that fails, a relay carries the traffic.',
        'Many mobile and some home providers go further with **carrier-grade NAT**: hundreds of customers share one public address. Your router then gets a `100.64.x.x` address, and port forwarding at home no longer works.'
      ],
      blocks: [
        {
          type: 'compare',
          cols: [
            {
              title: 'What NAT gives',
              items: [
                'Many devices share one address',
                'Inside addresses can stay as they are',
                'Unasked-for connections are dropped'
              ]
            },
            {
              title: 'What NAT costs',
              items: [
                'No direct calls between two homes',
                'The router must remember every connection',
                'Harder to trace who did what'
              ]
            }
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: '**NAT is not a firewall.** It blocks by accident, not by policy. Real protection comes from firewall rules.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Two homes behind NAT need a helper server before they can talk directly',
        nodes: [
          { id: 'a', type: 'laptop', at: [-318, 112], label: 'You', sub: '192.168.1.10', active: true },
          { id: 'ra', type: 'router', at: [-140, 10], label: 'Your NAT', sub: '203.0.113.7' },
          {
            id: 'stun',
            type: 'server',
            at: [10, -85],
            label: 'STUN server',
            sub: 'tells you your address',
            active: true
          },
          { id: 'rb', type: 'router', at: [160, 10], label: 'Friend’s NAT', sub: '198.51.100.23' },
          { id: 'b', type: 'laptop', at: [338, 112], label: 'Friend', sub: '192.168.1.10', active: true }
        ],
        links: [
          { from: 'a', to: 'ra' },
          { from: 'ra', to: 'stun' },
          { from: 'stun', to: 'rb' },
          { from: 'rb', to: 'b' },
          { from: 'ra', to: 'rb', kind: 'wireless' }
        ],
        flows: [
          { route: ['a', 'ra', 'stun'], label: 'who am I?', kind: 'query', dur: 1.6, every: 7, delay: 0.2 },
          { route: ['b', 'rb', 'stun'], label: 'who am I?', kind: 'query', dur: 1.6, every: 7, delay: 0.2 },
          { route: ['a', 'ra', 'rb', 'b'], label: 'direct ✓', kind: 'ok', dur: 2.2, every: 7, delay: 2.8 },
          { route: ['b', 'rb', 'ra', 'a'], label: 'direct ✓', kind: 'ok', dur: 2.2, every: 7, delay: 3.2 }
        ],
        notes: []
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'NAT, wrapped up',
      body: [
        'NAT lets a whole network appear as one address. The translation table, keyed by port, keeps the conversations apart and brings each reply home.',
        'You have now seen ports do two jobs. Next we look inside TCP itself: how it opens a connection, keeps bytes in order and recovers from loss.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'The router rewrites source address and, if needed, source port',
            'A table maps each public port to one inside device',
            'Incoming connections need a port forwarding rule',
            'Two hosts behind NAT need help to connect directly',
            'NAT is not a replacement for a firewall'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Requests from two laptops leave through one address and the replies return correctly',
        nodes: [
          { id: 'a', type: 'laptop', at: [-265, -55], label: 'Laptop A', sub: '192.168.1.10', active: true },
          { id: 'b', type: 'laptop', at: [-265, 115], label: 'Laptop B', sub: '192.168.1.11', active: true },
          { id: 'router', type: 'router', at: [-70, 30], label: 'Home router', sub: '203.0.113.7', active: true },
          { id: 'cloud', type: 'cloud', at: [115, -45], label: 'Internet', sub: 'public addresses' },
          {
            id: 'server',
            type: 'server',
            at: [290, 60],
            label: 'Web server',
            sub: '93.184.216.34 : 443',
            active: true
          }
        ],
        links: [
          { from: 'a', to: 'router' },
          { from: 'b', to: 'router' },
          { from: 'router', to: 'cloud' },
          { from: 'cloud', to: 'server' }
        ],
        flows: [
          { route: ['a', 'router', 'cloud', 'server'], label: ':40001', kind: 'req', dur: 2, every: 7, delay: 0.2 },
          { route: ['b', 'router', 'cloud', 'server'], label: ':40002', kind: 'data', dur: 2, every: 7, delay: 0.9 },
          { route: ['server', 'cloud', 'router', 'a'], label: ':40001', kind: 'ok', dur: 2.2, every: 7, delay: 3.3 },
          { route: ['server', 'cloud', 'router', 'b'], label: ':40002', kind: 'ok', dur: 2.2, every: 7, delay: 4 }
        ],
        notes: [{ at: 'router', text: 'one address, many ports', tone: 'accent', dy: -120 }]
      }
    }
  ]
};
