/* Routing Algorithms: OSPF & BGP — Vietnamese: src/i18n/vi/lessons/routing-algorithms.js */

export const routingAlgorithms = {
  id: 'routing-algorithms',
  title: 'Routing Algorithms: OSPF & BGP',
  summary: 'Routing tables do not fill themselves. Inside a network routers calculate the cheapest path; between networks, money and trust decide.',
  minutes: 10,
  goals: [
    { text: 'The network as a map with costs', step: 1 },
    { text: 'Two ways to learn routes', step: 2 },
    { text: 'How OSPF draws the map', step: 3 },
    { text: 'Dijkstra, step by step', step: 4 },
    { text: 'Why rumours can go in circles', step: 5 },
    { text: 'How BGP connects whole networks', step: 6 },
    { text: 'Policy, mistakes and hijacks', step: 7 }
  ],
  steps: [
    {
      short: 'A map with costs',
      kind: 'problem',
      title: 'Which way is best?',
      body: [
        'You know that a router looks into its table and picks the next hop. But where does the table come from? To answer that, treat the network as a **graph**: routers are points, links are lines, and every line has a **cost**.',
        'The cost is usually lower the faster the link is. The best route is then the one with the **lowest total cost**, which is not necessarily the one with the fewest hops: two fast links beat one slow one.'
      ],
      blocks: [
        {
          type: 'formula',
          text: 'cost = 100 Gbps ÷ link speed',
          note: '100 Gbps costs 1, 10 Gbps costs 10 — an example; the administrator sets the reference speed'
        },
        {
          type: 'callout',
          tone: 'insight',
          text: 'Administrators can steer traffic simply by changing a cost, for example to empty a link before repairing it.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Two routes lead from router A to router D, one over fast and one over slow links',
        nodes: [
          { id: 'a', type: 'router', at: [-270, 20], label: 'Router A', sub: 'wants to reach D', active: true },
          { id: 'b', type: 'router', at: [-60, -100], label: 'Router B', sub: 'fast link' },
          { id: 'c', type: 'router', at: [-60, 140], label: 'Router C', sub: 'slow link' },
          { id: 'd', type: 'router', at: [150, 20], label: 'Router D', sub: 'the destination', active: true }
        ],
        links: [
          { from: 'a', to: 'b', kind: 'fiber' },
          { from: 'b', to: 'd', kind: 'fiber' },
          { from: 'a', to: 'c' },
          { from: 'c', to: 'd' }
        ],
        flows: [
          { route: ['a', 'b', 'd'], label: 'cost 1 + 1', kind: 'ok', dur: 2.2, every: 6, delay: 0.2 },
          { route: ['a', 'c', 'd'], label: 'cost 10 + 10', kind: 'err', dur: 2.2, every: 6, delay: 3 }
        ],
        notes: [{ at: 'b', text: 'cheaper ✓', tone: 'green' }]
      }
    },
    {
      short: 'Rumours or a map',
      kind: 'concept',
      title: 'Two families of protocols',
      body: [
        'With **distance vector**, each router tells its neighbours only the result: “I reach D at cost 7.” Neighbours add the cost of the way to it and pass that on. Everyone knows distances, nobody knows the map.',
        'With **link state**, each router tells *everyone* about its own links: “I am connected to B at cost 1 and to C at cost 10.” All of them collect the same pieces, put together the same map, and work out their routes themselves.'
      ],
      blocks: [
        {
          type: 'compare',
          cols: [
            {
              title: 'Distance vector',
              items: [
                'Like asking the way in each village',
                'Little memory and calculation',
                'Learns about failures slowly',
                'Example: RIP'
              ]
            },
            {
              title: 'Link state',
              items: [
                'Like having the whole map',
                'More memory and calculation',
                'Reacts quickly to failures',
                'Example: OSPF, IS-IS'
              ]
            }
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Distance vector passes on results from neighbour to neighbour',
        nodes: [
          { id: 'a', type: 'router', at: [-240, 30], label: 'Router A', sub: 'D costs 3 via B', active: true },
          { id: 'b', type: 'router', at: [-20, 30], label: 'Router B', sub: 'D costs 2 via C', active: true },
          { id: 'c', type: 'router', at: [200, 30], label: 'Router C', sub: 'D costs 1', active: true }
        ],
        links: [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }],
        flows: [
          { route: ['c', 'b'], label: '“D: 1”', kind: 'info', dur: 1.6, every: 5, delay: 0.2 },
          { route: ['b', 'a'], label: '“D: 2”', kind: 'info', dur: 1.6, every: 5, delay: 2.2 }
        ],
        notes: [{ at: 'a', text: 'does not know the map', tone: 'warn' }]
      }
    },
    {
      short: 'OSPF',
      kind: 'how',
      title: 'OSPF: everyone gets the same map',
      body: [
        '**OSPF** (Open Shortest Path First) is the most common link-state protocol inside companies. Routers send their neighbours a **Hello** every few seconds. That is how they find each other, and how they notice that someone has gone quiet.',
        'Each router describes its links in a small message, and the others pass it on until everyone has it: **flooding**. A sequence number makes sure that the newest version wins and that no message circles forever.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Say Hello and get to know the neighbours',
            'Describe your own links to everyone',
            'Collect all descriptions into one map',
            'Calculate the cheapest routes from your own position',
            'If a link changes, announce it and calculate again'
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'Large networks are divided into **areas**, so that a change in one place does not make every router in the company calculate again.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Router B announces its links and the message is flooded to all routers',
        nodes: [
          { id: 'a', type: 'router', at: [-270, 20], label: 'Router A', sub: 'updates its map', active: true },
          { id: 'b', type: 'router', at: [-60, -100], label: 'Router B', sub: 'announces its links', active: true },
          { id: 'c', type: 'router', at: [-60, 140], label: 'Router C', sub: 'updates its map', active: true },
          { id: 'd', type: 'router', at: [150, 20], label: 'Router D', sub: 'updates its map', active: true }
        ],
        links: [
          { from: 'a', to: 'b', kind: 'fiber' },
          { from: 'b', to: 'd', kind: 'fiber' },
          { from: 'a', to: 'c' },
          { from: 'c', to: 'd' }
        ],
        flows: [
          { route: ['b', 'a'], label: 'B’s links', kind: 'info', dur: 1.4, every: 5.4, delay: 0.2 },
          { route: ['b', 'd'], label: 'B’s links', kind: 'info', dur: 1.4, every: 5.4, delay: 0.2 },
          { route: ['a', 'c'], label: 'B’s links', kind: 'info', dur: 1.4, every: 5.4, delay: 1.8 },
          { route: ['d', 'c'], label: 'known already', kind: 'ack', dur: 1.4, every: 5.4, delay: 2.6 }
        ],
        notes: [{ at: 'd', text: 'same map everywhere ✓', tone: 'green' }]
      }
    },
    {
      short: 'Dijkstra',
      kind: 'example',
      title: 'Dijkstra: always the nearest next',
      body: [
        'From the map, each router calculates its routes with **Dijkstra’s algorithm**. The idea fits in one sentence: *always finish the router that is cheapest to reach, then see whether the way through it improves others*.',
        'Why is a finished cost final? Every other open router is already at least as expensive, and costs are never negative. So no detour through them could be cheaper.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Click “Next step” and watch B: first it costs 4, then only 3. Why?',
            'Run to the end, then cut the link B–E. Which way do packets to G take now?',
            'Raise the cost of A–C to 5. What happens to all routes?'
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**What ends up in the routing table?** Only the first step of each path. Router A does not store “A → C → B → E → G”, just “to G: send it to C”.'
        }
      ],
      scene: { type: 'dijkstra' }
    },
    {
      short: 'Counting to infinity',
      kind: 'depth',
      title: 'When rumours go in circles',
      body: [
        'Distance vector has a weakness. Say C loses its link to D. Before it can report that, it hears B say “I reach D at cost 2”, not knowing that B’s way led **through C itself**. So C believes it: “then I need 3.”',
        'B now corrects itself to 4, C to 5, and so on: **counting to infinity**. Meanwhile packets for D bounce between the two until their TTL runs out.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Remedy', 'Idea'],
          rows: [
            ['Small infinity', 'In RIP, 16 already means unreachable'],
            ['Split horizon', 'Never tell a neighbour a route you learned from it'],
            ['Poisoned route', 'Announce a lost destination at once as unreachable'],
            ['Pass on the whole path', 'You see yourself in it: that is what BGP does']
          ]
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'D IS GONE, BUT THE RUMOUR LIVES ON',
        ariaLabel: 'Routers B and C keep raising the cost of a destination that no longer exists',
        left: { name: 'Router B', sub: 'reached D through C', icon: 'cloud' },
        right: { name: 'Router C', sub: 'link to D is broken', icon: 'cloud' },
        events: [
          { dir: 'r', label: '“I reach D at 2”', detail: 'old news, learned from C itself', kind: 'warn' },
          { dir: 'l', label: '“then I reach D at 3”', detail: '2 + 1', kind: 'warn' },
          { dir: 'r', label: '“then I need 4”', detail: '3 + 1', kind: 'warn' },
          { dir: 'l', label: '“then I need 5”', detail: '4 + 1', kind: 'warn' },
          { dir: 'r', label: '… 16 = unreachable', detail: 'RIP finally gives up', kind: 'err' }
        ],
        foot: 'Good news travels fast, bad news travels slowly.'
      }
    },
    {
      short: 'BGP',
      kind: 'how',
      title: 'BGP: networks talking to networks',
      body: [
        'The Internet consists of tens of thousands of independent networks, called **autonomous systems** (AS), each with a number. No map could hold them all, and no provider wants to show its inner workings. So between them runs **BGP**.',
        'An AS announces: “`203.0.113.0/24` can be reached through me.” Everyone who passes that on adds its own number in front. The result is the **AS path**. Whoever finds its own number in it throws the announcement away, and so there are no loops.'
      ],
      blocks: [
        {
          type: 'code',
          lang: 'What a distant network sees',
          lines: [
            '203.0.113.0/24   path: 64510 64502 64501',
            '203.0.113.0/24   path: 64520 64501',
            '                 the origin is on the right: AS 64501'
          ]
        },
        {
          type: 'table',
          head: ['', 'OSPF', 'BGP'],
          rows: [
            ['Where', 'inside one network', 'between networks'],
            ['Knows', 'every link and its cost', 'the networks on the way'],
            ['Chooses by', 'lowest cost', 'policy first, then path length']
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'An announcement travels from network to network and the path grows',
        nodes: [
          { id: 'o', type: 'cloud', at: [-300, 20], label: 'AS 64501', sub: 'owns 203.0.113.0/24', active: true },
          { id: 'p', type: 'cloud', at: [-90, -95], label: 'AS 64502', sub: 'provider' },
          { id: 'q', type: 'cloud', at: [-90, 145], label: 'AS 64520', sub: 'provider' },
          { id: 'x', type: 'cloud', at: [125, -95], label: 'AS 64510', sub: 'large network' },
          { id: 'v', type: 'cloud', at: [320, 40], label: 'AS 64530', sub: 'sees two paths', active: true }
        ],
        links: [
          { from: 'o', to: 'p', kind: 'fiber' },
          { from: 'o', to: 'q', kind: 'fiber' },
          { from: 'p', to: 'x', kind: 'fiber' },
          { from: 'x', to: 'v', kind: 'fiber' },
          { from: 'q', to: 'v', kind: 'fiber' }
        ],
        flows: [
          { route: ['o', 'p'], label: '64501', kind: 'info', dur: 1.2, every: 7, delay: 0.2 },
          { route: ['p', 'x'], label: '64502 64501', kind: 'info', dur: 1.2, every: 7, delay: 1.5 },
          { route: ['x', 'v'], label: '64510 64502 64501', kind: 'info', dur: 1.4, every: 7, delay: 2.8 },
          { route: ['o', 'q'], label: '64501', kind: 'ok', dur: 1.2, every: 7, delay: 0.2 },
          { route: ['q', 'v'], label: '64520 64501', kind: 'ok', dur: 2.2, every: 7, delay: 1.5 }
        ],
        notes: [{ at: 'v', text: 'shorter path: 64520', tone: 'green' }]
      }
    },
    {
      short: 'Money and trust',
      kind: 'tradeoff',
      title: 'The shortest path does not always win',
      body: [
        'For BGP, the rules of the operator come first. A network prefers the route through a **customer**, who pays, over one through a **peer**, which is free, and only then one through a **provider**, which costs money. That is why packets sometimes travel strange detours.',
        'BGP also believes what it is told. If a network announces addresses that are not its own, by mistake or on purpose, traffic goes there: a **route hijack**. In 2008 a provider accidentally took YouTube off the net worldwide for about two hours.'
      ],
      blocks: [
        {
          type: 'callout',
          tone: 'insight',
          text: '**Why such an error is so powerful:** the longest prefix wins. Whoever announces a more specific `/24` draws the traffic away from the rightful `/22`, however long the path is.'
        },
        {
          type: 'checklist',
          tone: 'green',
          items: [
            '**RPKI:** owners sign which AS may announce their addresses',
            'Providers accept from customers only the addresses that belong to them',
            'Encryption protects the content even if packets go astray'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A false, more specific announcement draws traffic to the wrong network',
        nodes: [
          { id: 'good', type: 'cloud', at: [-270, -80], label: 'Rightful owner', sub: '203.0.112.0/22', active: true },
          {
            id: 'bad',
            type: 'cloud',
            at: [-270, 130],
            label: 'Wrong network',
            sub: 'announces 203.0.113.0/24',
            active: true
          },
          { id: 'mid', type: 'cloud', at: [-20, 25], label: 'Provider', sub: 'believes both' },
          { id: 'user', type: 'laptop', at: [215, 25], label: 'Visitor', sub: 'wants 203.0.113.80', active: true }
        ],
        links: [
          { from: 'good', to: 'mid', kind: 'fiber' },
          { from: 'bad', to: 'mid', kind: 'fiber' },
          { from: 'mid', to: 'user' }
        ],
        flows: [
          { route: ['bad', 'mid'], label: '“/24 is here”', kind: 'err', dur: 1.4, every: 6, delay: 0.2 },
          { route: ['user', 'mid', 'bad'], label: 'to 203.0.113.80', kind: 'data', dur: 2.4, every: 6, delay: 2 }
        ],
        notes: [{ at: 'bad', text: '/24 beats /22', tone: 'red', dy: 130 }]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'From a map to a table',
      body: [
        'Inside a network, OSPF floods descriptions of all links, and every router runs Dijkstra on the same map. Between networks, BGP passes on complete paths, and each operator chooses by its own rules.',
        'So packets always know where to go next. But what happens when one cannot be delivered, or is simply too big? Next we listen to what the network reports back.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'The best route has the lowest total cost, not the fewest hops',
            'Link state: everyone has the map and calculates alone',
            'Dijkstra finishes the cheapest open router, then improves its neighbours',
            'Distance vector can count to infinity; BGP avoids it with the AS path',
            'BGP follows policy and trust; RPKI makes announcements verifiable'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'After a failure the routers calculate a new route',
        nodes: [
          { id: 'a', type: 'router', at: [-270, 20], label: 'Router A', sub: 'wants to reach D', active: true },
          { id: 'b', type: 'router', at: [-60, -100], label: 'Router B', sub: 'link lost', dim: true },
          { id: 'c', type: 'router', at: [-60, 140], label: 'Router C', sub: 'new route', active: true },
          { id: 'd', type: 'router', at: [150, 20], label: 'Router D', sub: 'the destination', active: true }
        ],
        links: [{ from: 'a', to: 'c' }, { from: 'c', to: 'd' }],
        flows: [{ route: ['a', 'c', 'd'], label: 'recalculated ✓', kind: 'ok', dur: 2.4, every: 4, delay: 0.2 }],
        notes: [{ at: 'a', text: 'new map → new table', tone: 'accent' }]
      }
    }
  ]
};
