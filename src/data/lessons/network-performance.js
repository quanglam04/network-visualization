/* Performance: Why Is It Slow? — Vietnamese: src/i18n/vi/lessons/network-performance.js */

export const networkPerformance = {
  id: 'network-performance',
  title: 'Performance: Why Is It Slow?',
  summary: 'Bandwidth, latency, loss and jitter are four different problems. Knowing which one you have is half of the solution.',
  minutes: 9,
  goals: [
    { text: 'Bandwidth is not speed', step: 1 },
    { text: 'Where delay comes from', step: 2 },
    { text: 'Which limit holds a connection back', step: 3 },
    { text: 'Why pages feel slow on a fast line', step: 4 },
    { text: 'What loss and jitter do', step: 5 },
    { text: 'Measuring it yourself', step: 6 }
  ],
  steps: [
    {
      short: 'Wide or fast',
      kind: 'concept',
      title: 'Bandwidth and latency',
      body: [
        '**Bandwidth** is how much fits through per second: the width of a road. **Latency** is how long one packet needs to arrive: the length of the road. A wider road lets more cars through, but no car arrives sooner.',
        '**Throughput** is what you really get. It is never above the bandwidth, and often far below it. When people say “my Internet is slow”, they may mean any of these.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Activity', 'Needs most'],
          rows: [
            ['Large downloads', 'Bandwidth'],
            ['Web pages, games', 'Low latency'],
            ['Voice and video calls', 'Low latency, little jitter and loss']
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**Bits and bytes:** links are sold in megabits (Mb), files are measured in megabytes (MB). 100 Mbps is at best 12.5 MB per second.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A fast link to a distant server still has a long delay',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'You', sub: 'Hanoi', active: true },
          { id: 'router', type: 'router', at: [-75, 0], label: 'Router', sub: '1 Gbps' },
          { id: 'cloud', type: 'cloud', at: [90, -88], label: 'Undersea cable', sub: '13,000 km' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Server', sub: 'California', active: true }
        ],
        links: [
          { from: 'client', to: 'router' },
          { from: 'router', to: 'cloud', kind: 'fiber' },
          { from: 'cloud', to: 'server', kind: 'fiber' }
        ],
        flows: [
          {
            route: ['client', 'router', 'cloud', 'server'],
            label: 'one packet',
            kind: 'data',
            dur: 3,
            every: 5,
            delay: 0.2
          }
        ],
        notes: [
          { at: 'router', text: 'wide road: 1 Gbps', tone: 'green' },
          { at: 'server', text: 'long road: 90 ms', tone: 'warn' }
        ]
      }
    },
    {
      short: 'Four delays',
      kind: 'depth',
      title: 'Where the milliseconds go',
      body: [
        'At every hop, four things take time: the router **processes** the packet, it waits in a **queue**, its bits are **transmitted** onto the link, and they **propagate** to the other end.',
        'Transmission shrinks with a faster link. Propagation does not: in glass fibre, light covers about 200,000 km per second, so 1000 km cost at least 5 ms each way. **No amount of money buys a faster speed of light.**'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Kind of delay', 'Depends on', 'Example'],
          rows: [
            ['Processing', 'The router', 'Microseconds'],
            ['Queueing', 'How busy the link is', '0 to hundreds of ms'],
            ['Transmission', 'Packet size ÷ bandwidth', '1500 B at 100 Mbps: 0.12 ms'],
            ['Propagation', 'Distance ÷ speed of light in fibre', '13,000 km: 65 ms']
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: 'Queueing is the only delay that changes from moment to moment. If your latency jumps around, look for a full queue.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Delay adds up along the path from queueing, transmission and propagation',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'You', sub: 'Hanoi', active: true },
          { id: 'router', type: 'router', at: [-75, 0], label: 'Router', sub: '1 Gbps' },
          { id: 'cloud', type: 'cloud', at: [90, -88], label: 'Undersea cable', sub: '13,000 km' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Server', sub: 'California', active: true }
        ],
        links: [
          { from: 'client', to: 'router' },
          { from: 'router', to: 'cloud', kind: 'fiber' },
          { from: 'cloud', to: 'server', kind: 'fiber' }
        ],
        flows: [
          { route: ['client', 'router'], label: '0.1 ms', kind: 'ok', dur: 0.8, every: 6, delay: 0.2 },
          {
            route: ['router', 'cloud', 'server'],
            label: '65 ms and more',
            kind: 'warn',
            dur: 3.4,
            every: 6,
            delay: 1.3
          }
        ],
        notes: [
          { at: 'router', text: 'queue: varies', tone: 'accent' },
          { at: 'cloud', text: 'distance: fixed', tone: 'blue', dy: -122 }
        ]
      }
    },
    {
      short: 'Three limits',
      kind: 'how',
      title: 'What decides the real speed',
      body: [
        'One TCP connection faces three limits: the **bandwidth** of the slowest link, the **window** it may have in flight per round trip, and the **losses** that keep cutting that window. The lowest one wins.',
        'To fill a path, the window must be as large as the **bandwidth-delay product**: the amount of data that fits “into the wire” during one round trip. On long, fast paths that is many megabytes.'
      ],
      blocks: [
        {
          type: 'formula',
          text: '1 Gbps × 180 ms = 22.5 MB in flight',
          note: 'With a 1 MB window the same line delivers only about 47 Mbps.'
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**Try it:** choose “Another continent” and raise the bandwidth. Nothing changes. Then raise the window.'
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'The loss limit uses a well-known estimate for classic TCP. CUBIC and BBR cope better, so treat it as a trend, not an exact value.'
        }
      ],
      scene: { type: 'throughput', preset: 0 }
    },
    {
      short: 'Fast line, slow page',
      kind: 'problem',
      title: 'Why 1 Gbps can still feel slow',
      body: [
        'Loading a page is mostly **waiting**. Before the first byte arrives, the browser needs one round trip for TCP, one for TLS and one for the request itself, plus a DNS lookup. At 180 ms per round trip, that is over half a second, on any line.',
        'So the cures are not more megabits, but **fewer round trips and shorter ones**: keep connections open, combine requests, cache, and put copies of the content near the user.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Cure', 'What it saves'],
          rows: [
            ['Content delivery network (CDN)', 'Shorter round trips'],
            ['Keeping connections open', 'TCP and TLS setup'],
            ['HTTP/3 over QUIC', 'One round trip: transport and TLS start together'],
            ['Browser cache', 'The whole request']
          ]
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'THREE ROUND TRIPS BEFORE THE FIRST BYTE',
        ariaLabel: 'TCP, TLS and the request each cost one round trip',
        left: { name: 'Browser', sub: 'waiting', icon: 'browser' },
        right: { name: 'Server', sub: '180 ms round trip', icon: 'server' },
        events: [
          { dir: 'r', label: 'SYN', detail: '0 ms', kind: 'syn' },
          { dir: 'l', label: 'SYN-ACK', detail: '180 ms', kind: 'syn' },
          { dir: 'r', label: 'ACK + ClientHello', detail: 'TLS starts', kind: 'tls' },
          { dir: 'l', label: 'ServerHello, certificate', detail: '360 ms', kind: 'tls' },
          { dir: 'r', label: 'GET /', detail: 'finally the question', kind: 'http' },
          { dir: 'l', label: 'first bytes of the page', detail: '540 ms', kind: 'ok' }
        ],
        foot: 'Half a second has passed, and bandwidth has not mattered yet.'
      }
    },
    {
      short: 'Loss and jitter',
      kind: 'depth',
      title: 'Uneven is worse than slow',
      body: [
        '**Jitter** is how much the delay varies. A call with a steady 80 ms is fine; one that swings between 20 and 200 ms is not. Apps hide it with a **jitter buffer** that holds sound back a little, which adds delay of its own.',
        '**Loss** hurts TCP and calls differently. TCP repairs everything but slows down. A call never looks back: up to about 1% goes unnoticed, more makes voices crackle.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Use', 'Delay', 'Jitter', 'Loss'],
          rows: [
            ['Voice call', '< 150 ms', '< 30 ms', '< 1%'],
            ['Online game', '< 50 ms', '< 15 ms', '< 1%'],
            ['Streaming a film', 'hardly matters', 'hidden by buffering', 'repaired by TCP']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'These are rules of thumb for a pleasant experience, not hard limits.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'JITTER',
        ariaLabel: 'Voice packets are sent evenly but arrive with varying delay, and one is lost',
        left: { name: 'Caller', sub: 'sends every 20 ms', icon: 'phone' },
        right: { name: 'Listener', sub: 'plays every 20 ms', icon: 'phone' },
        events: [
          { dir: 'r', label: 'voice 1', detail: 'took 42 ms', kind: 'udp' },
          { dir: 'r', label: 'voice 2', detail: 'took 45 ms', kind: 'udp' },
          { dir: 'r', label: 'voice 3', detail: 'took 130 ms — too late to play', kind: 'warn' },
          { dir: 'r', label: 'voice 4', detail: 'lost, never resent', kind: 'udp', lost: true },
          { dir: 'r', label: 'voice 5', detail: 'took 44 ms', kind: 'udp' }
        ],
        foot: 'For the listener, late and lost sound the same.'
      }
    },
    {
      short: 'Measure it',
      kind: 'example',
      title: 'Finding out which problem you have',
      body: [
        'Guessing costs time; measuring takes a minute. Run `ping` for a while: the average shows latency, the spread shows jitter, and the summary shows loss. Then repeat it **during a large upload**. If the time explodes, you have found bufferbloat.',
        'Always compare: with cable instead of Wi-Fi, to the gateway instead of a distant server, at night instead of in the evening. The difference points to the cause.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Command', 'Shows'],
          rows: [
            ['ping 192.168.1.1', 'Is the Wi-Fi the problem?'],
            ['ping example.com', 'Latency, jitter and loss to the Internet'],
            ['mtr example.com', 'Where on the path the delay starts'],
            ['iperf3 -c server', 'Real throughput between two of your machines']
          ]
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**A quick diagnosis:** ping to the gateway already unsteady → Wi-Fi. Gateway fine, Internet slow only in the evening → a busy provider. Only one site slow → that site.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Measuring to the gateway and to a distant server shows where the delay starts',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'You', sub: 'Hanoi', active: true },
          { id: 'router', type: 'router', at: [-75, 0], label: 'Router', sub: '1 Gbps' },
          { id: 'cloud', type: 'cloud', at: [90, -88], label: 'Undersea cable', sub: '13,000 km' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Server', sub: 'California', active: true }
        ],
        links: [
          { from: 'client', to: 'router', kind: 'wireless' },
          { from: 'router', to: 'cloud', kind: 'fiber' },
          { from: 'cloud', to: 'server', kind: 'fiber' }
        ],
        flows: [
          {
            route: ['client', 'router', 'client'],
            label: 'ping 1 · 3 ms',
            kind: 'ok',
            dur: 1.8,
            every: 7,
            delay: 0.2
          },
          {
            route: ['client', 'router', 'cloud', 'server', 'cloud', 'router', 'client'],
            label: 'ping 2 · 180 ms',
            kind: 'info',
            dur: 4,
            every: 7,
            delay: 2.4
          }
        ],
        notes: [{ at: 'router', text: 'test this first', tone: 'green' }]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'Performance, wrapped up',
      body: [
        'Bandwidth decides large downloads, round trips decide small pages, and loss and jitter decide calls. A connection runs at the lowest of its three limits, so raising another one changes nothing.',
        'You now know how data travels, and how fast. Next we reach the top of the stack and the first question of every visit: what is the address behind this name?'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'Bandwidth is the width, latency the length of the road',
            'Distance sets a minimum delay that nothing can remove',
            'Bandwidth × round-trip time must fit into the window',
            'Small pages are mostly waiting for round trips',
            'Measure near and far to find the slow part'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A request and its response cross a long distance',
        nodes: [
          { id: 'client', type: 'laptop', at: [-235, 88], label: 'You', sub: 'Hanoi', active: true },
          { id: 'router', type: 'router', at: [-75, 0], label: 'Router', sub: '1 Gbps' },
          { id: 'cloud', type: 'cloud', at: [90, -88], label: 'Undersea cable', sub: '13,000 km' },
          { id: 'server', type: 'server', at: [250, 80], label: 'Server', sub: 'California', active: true }
        ],
        links: [
          { from: 'client', to: 'router' },
          { from: 'router', to: 'cloud', kind: 'fiber' },
          { from: 'cloud', to: 'server', kind: 'fiber' }
        ],
        flows: [
          {
            route: ['client', 'router', 'cloud', 'server'],
            label: 'request',
            kind: 'req',
            dur: 2.5,
            every: 6,
            delay: 0.2
          },
          {
            route: ['server', 'cloud', 'router', 'client'],
            label: 'response',
            kind: 'ok',
            dur: 2.5,
            every: 6,
            delay: 3
          }
        ],
        notes: [{ at: 'client', text: 'one round trip', tone: 'accent' }]
      }
    }
  ]
};
