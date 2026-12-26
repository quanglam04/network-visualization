/* CDNs & Load Balancing — Vietnamese: src/i18n/vi/lessons/cdn-load-balancing.js */

export const cdnLoadBalancing = {
  id: 'cdn-load-balancing',
  title: 'CDNs & Load Balancing',
  summary: 'A big website is never just one server. See how work is shared out, how failures stay invisible, and how content moves close to its visitors.',
  minutes: 9,
  goals: [
    { text: 'Three problems of a single server', step: 1 },
    { text: 'What a reverse proxy does', step: 2 },
    { text: 'Sharing requests between servers', step: 3 },
    { text: 'Surviving a broken server', step: 4 },
    { text: 'Hits and misses at a CDN', step: 5 },
    { text: 'What distance costs, and what a CDN saves', step: 6 },
    { text: 'What may be cached, and for how long', step: 7 }
  ],
  steps: [
    {
      short: 'One server alone',
      kind: 'problem',
      title: 'Too far, too busy, or broken',
      body: [
        'So far, one web server has answered every request. That works for a small site, but it has three weak points. It is **far away** for most of the world, it can handle **only so much**, and if it **fails**, everything is gone.',
        'A faster machine helps a little with the second problem and not at all with the others. The answer to all three is the same: **more than one server**, and something in front that hides this from the visitor.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Problem', 'Answer'],
          rows: [
            ['Too much work', 'Load balancing'],
            ['Server fails', 'Health checks and spare servers'],
            ['Too far away', 'Copies near the visitors (CDN)']
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Visitors from everywhere depend on one overloaded server',
        nodes: [
          { id: 'a', type: 'laptop', at: [-270, -75], label: 'Paris', sub: '9,500 km', active: true },
          { id: 'b', type: 'phone', at: [-270, 125], label: 'Tokyo', sub: '3,700 km', active: true },
          { id: 'cloud', type: 'cloud', at: [-60, 25], label: 'Internet', sub: 'every request takes the long way' },
          { id: 'server', type: 'server', at: [160, 25], label: 'The only server', sub: 'Hanoi', active: true }
        ],
        links: [{ from: 'a', to: 'cloud' }, { from: 'b', to: 'cloud', kind: 'wireless' }, { from: 'cloud', to: 'server' }],
        flows: [
          { route: ['a', 'cloud', 'server'], label: 'GET', kind: 'http', dur: 2, every: 3.2, delay: 0.2 },
          { route: ['b', 'cloud', 'server'], label: 'GET', kind: 'http', dur: 2, every: 3.2, delay: 1 }
        ],
        notes: [{ at: 'server', text: 'far · busy · alone', tone: 'red' }]
      }
    },
    {
      short: 'The reverse proxy',
      kind: 'concept',
      title: 'A receptionist for your servers',
      body: [
        'A **reverse proxy** takes every request in the name of the website and passes it to a server behind it. The visitor knows only the proxy’s address; the servers can have private ones and stay out of reach.',
        'Because everything passes through it, it is a good place for shared jobs: ending TLS, speaking HTTP/3 to browsers, sending `/api` to one program and pictures to another, limiting greedy visitors.'
      ],
      blocks: [
        {
          type: 'compare',
          cols: [
            {
              title: 'Forward proxy',
              items: ['Stands in front of the *users*', 'Hides who is asking', 'Example: a company’s web filter']
            },
            {
              title: 'Reverse proxy',
              items: ['Stands in front of the *servers*', 'Hides who is answering', 'Example: nginx, HAProxy, Envoy']
            }
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: '**Whose address is it?** The servers now see every request coming from the proxy. It therefore adds the visitor’s address in a header, `X-Forwarded-For`. Trust that header only if your own proxy wrote it.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A reverse proxy passes requests to different servers behind it',
        nodes: [
          { id: 'users', type: 'laptop', at: [-275, 20], label: 'Visitors', sub: 'one address to call', active: true },
          { id: 'proxy', type: 'router', at: [-75, 20], label: 'Reverse proxy', sub: '203.0.113.80', active: true },
          { id: 'a', type: 'server', at: [140, -110], label: 'Server A', sub: '10.0.0.11', active: true },
          { id: 'b', type: 'server', at: [265, 25], label: 'Server B', sub: '10.0.0.12', active: true },
          { id: 'c', type: 'server', at: [140, 160], label: 'Server C', sub: '10.0.0.13', active: true }
        ],
        links: [
          { from: 'users', to: 'proxy' },
          { from: 'proxy', to: 'a' },
          { from: 'proxy', to: 'b' },
          { from: 'proxy', to: 'c' }
        ],
        flows: [
          { route: ['users', 'proxy', 'a'], label: '/api', kind: 'http', dur: 1.9, every: 6, delay: 0.2 },
          { route: ['users', 'proxy', 'c'], label: '/photo.jpg', kind: 'data', dur: 1.9, every: 6, delay: 2.2 },
          { route: ['c', 'proxy', 'users'], label: '200 OK', kind: 'ok', dur: 1.7, every: 6, delay: 4.2 }
        ],
        notes: [{ at: 'proxy', text: 'TLS ends here', tone: 'accent' }]
      }
    },
    {
      short: 'Sharing the work',
      kind: 'how',
      title: 'Load balancing: who is next?',
      body: [
        'If several servers can give the same answer, the proxy becomes a **load balancer**. The simplest method is **round robin**: one after the other. It is fair only if all servers and all requests are alike.',
        '**Least connections** gives the next request to the server with the least to do, which copes with slow servers and long requests. A **hash** of the visitor or the address sends the same visitor to the same server every time.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Works at', 'Sees', 'Good for'],
          rows: [
            ['Layer 4', 'Addresses and ports', 'Any protocol, very fast'],
            ['Layer 7', 'The HTTP request itself', 'Deciding by path, header or cookie']
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**Servers should not remember anything.** If a login is stored only in server A, the visitor is a stranger to server B. Keep such data in a shared database, and any server can answer.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Requests go to servers A, B and C in turn',
        nodes: [
          { id: 'users', type: 'laptop', at: [-275, 20], label: 'Visitors', sub: 'one address to call', active: true },
          { id: 'proxy', type: 'router', at: [-75, 20], label: 'Load balancer', sub: 'round robin', active: true },
          { id: 'a', type: 'server', at: [140, -110], label: 'Server A', sub: '10.0.0.11', active: true },
          { id: 'b', type: 'server', at: [265, 25], label: 'Server B', sub: '10.0.0.12', active: true },
          { id: 'c', type: 'server', at: [140, 160], label: 'Server C', sub: '10.0.0.13', active: true }
        ],
        links: [
          { from: 'users', to: 'proxy' },
          { from: 'proxy', to: 'a' },
          { from: 'proxy', to: 'b' },
          { from: 'proxy', to: 'c' }
        ],
        flows: [
          { route: ['users', 'proxy', 'a'], label: '1', kind: 'http', dur: 1.7, every: 5, delay: 0.2 },
          { route: ['users', 'proxy', 'b'], label: '2', kind: 'http', dur: 1.7, every: 5, delay: 1 },
          { route: ['users', 'proxy', 'c'], label: '3', kind: 'http', dur: 1.7, every: 5, delay: 1.8 },
          { route: ['users', 'proxy', 'a'], label: '4', kind: 'http', dur: 1.7, every: 5, delay: 2.6 }
        ],
        notes: [{ at: 'proxy', text: 'A, B, C, A, B, C…', tone: 'accent' }]
      }
    },
    {
      short: 'Break a server',
      kind: 'example',
      title: 'Failures nobody notices',
      body: [
        'The balancer regularly asks each server “are you well?”. This is a **health check**. A server that does not answer is taken out of the list, and one that recovers is put back.',
        'Between the failure and the next check, some requests still go wrong. That is why many balancers simply try another server when a harmless request like GET fails.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Break server A. How many requests fail before the balancer notices?',
            'Repair it, then raise the load to 6 per second. Why does only server C have a queue?',
            'Now switch to “Least busy”. What happens to the response time?'
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: '**And if the balancer fails?** Then it must not be alone either. Usually a second one stands by and takes over its address within seconds.'
        }
      ],
      scene: { type: 'balancer' }
    },
    {
      short: 'The CDN',
      kind: 'how',
      title: 'A CDN: copies all over the world',
      body: [
        'A **content delivery network** (CDN) runs reverse proxies in hundreds of cities. These **edge servers** keep copies of your files. If the copy is there, the visitor gets it from around the corner: a **cache hit**.',
        'If not, a **miss**, the edge fetches it from your **origin server**, passes it on and keeps a copy for the next visitor. So only the first one in each region pays for the long way.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['', 'Miss', 'Hit'],
          rows: [
            ['Way', 'visitor → edge → origin', 'visitor → edge'],
            ['Wait', 'long, once', 'short'],
            ['Work for the origin', 'one request', 'none']
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**Useful side effects:** the origin has far less to do, and a DDoS attack is spread over the whole network of the CDN instead of hitting one server.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'FIRST A MISS, THEN HITS',
        ariaLabel: 'The edge fetches a file once from the origin and then answers by itself',
        left: { name: 'Edge in Paris', sub: 'serves the visitors', icon: 'server' },
        right: { name: 'Origin', sub: 'Hanoi', icon: 'server' },
        events: [
          { dir: 'r', label: 'GET photo.jpg', detail: '1st visitor · miss', kind: 'http' },
          {
            dir: 'l',
            label: '200 OK · max-age=86400',
            detail: 'kept for a day — the next 9999 visitors are hits',
            kind: 'ok'
          },
          { dir: 'r', label: 'changed since then?', detail: 'after a day · If-None-Match', kind: 'query' },
          { dir: 'l', label: '304 Not Modified', detail: 'keep your copy', kind: 'ok' }
        ],
        foot: 'Ten thousand visitors, two small conversations with the origin.'
      }
    },
    {
      short: 'Distance',
      kind: 'example',
      title: 'Bringing the page closer',
      body: [
        'Remember that the first byte needs three round trips. With a CDN these go to a nearby edge, **even on a miss**: only one trip crosses the ocean, over a connection the edge already has open.',
        'How does a visitor find the nearest edge? Either DNS gives everyone a different address depending on where they are, or all edges share **one address** and BGP leads each packet to the closest. The latter is called **anycast**.'
      ],
      blocks: [
        {
          type: 'callout',
          tone: 'tip',
          text: '**Try it:** switch the CDN on and look at São Paulo. Then set the cache to 0% and see that it still helps.'
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'The times are estimated from the distance along typical cable routes. Real values vary with the route and the provider.'
        }
      ],
      scene: { type: 'cdnmap' }
    },
    {
      short: 'What to cache',
      kind: 'tradeoff',
      title: 'Copies grow old',
      body: [
        'The server decides with the header `Cache-Control` who may keep an answer and for how long. A picture can stay for a year. A bank statement must not be kept by a CDN at all, or the next visitor might see it.',
        'What if a file changes before its time is up? The best trick is a **new name for every version**, such as `app.3f9a.js`. The old copy may live on, because nobody asks for it any more.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Content', 'Cache-Control', 'Meaning'],
          rows: [
            ['app.3f9a.js', 'max-age=31536000, immutable', 'keep for a year, never ask'],
            ['HTML page', 'no-cache', 'keep it, but ask before each use'],
            ['News list', 'max-age=60', 'may be a minute old'],
            ['Your account', 'private, no-store', 'never keep it']
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**`no-cache` does not mean “do not cache”.** It means “check first”. Only `no-store` forbids keeping a copy.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A picture is answered at the edge, a personal page goes to the origin',
        nodes: [
          { id: 'u1', type: 'laptop', at: [-300, -70], label: 'Visitor in Paris', sub: '10 ms away', active: true },
          { id: 'e1', type: 'server', at: [-110, -70], label: 'Edge in Paris', sub: 'keeps copies', active: true },
          { id: 'u2', type: 'phone', at: [-300, 135], label: 'Visitor in Tokyo', sub: '10 ms away', active: true },
          { id: 'e2', type: 'server', at: [-110, 135], label: 'Edge in Tokyo', sub: 'keeps copies', active: true },
          { id: 'cloud', type: 'cloud', at: [95, 30], label: 'Internet', sub: 'long distance' },
          { id: 'origin', type: 'database', at: [290, 30], label: 'Origin server', sub: 'Hanoi', active: true }
        ],
        links: [
          { from: 'u1', to: 'e1' },
          { from: 'u2', to: 'e2' },
          { from: 'e1', to: 'cloud', kind: 'fiber' },
          { from: 'e2', to: 'cloud', kind: 'fiber' },
          { from: 'cloud', to: 'origin', kind: 'fiber' }
        ],
        flows: [
          { route: ['u1', 'e1', 'u1'], label: 'photo.jpg', kind: 'ok', dur: 1.7, every: 6.5, delay: 0.2 },
          { route: ['u2', 'e2', 'cloud', 'origin'], label: '/account', kind: 'tls', dur: 2, every: 6.5, delay: 1.8 },
          { route: ['origin', 'cloud', 'e2', 'u2'], label: 'private', kind: 'tls', dur: 2, every: 6.5, delay: 4 }
        ],
        notes: [
          { at: 'e1', text: 'hit ✓', tone: 'green' },
          { at: 'origin', text: 'only what must be fresh', tone: 'accent' }
        ]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'Many servers, one website',
      body: [
        'A reverse proxy hides many servers behind one address. A load balancer shares the work and leaves out broken servers. A CDN does the same worldwide and keeps copies close to the visitors.',
        'Your website is now fast and hard to knock over by accident. But what about on purpose? Next we look at what attackers try on a network, and how firewalls and VPNs stop them.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'A reverse proxy answers in the name of the servers behind it',
            'Least connections copes better with unequal servers than round robin',
            'Health checks take broken servers out of service',
            'A CDN shortens every round trip and relieves the origin',
            '`Cache-Control` says who may keep what, and how long'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Visitors on two continents are served by nearby edges',
        nodes: [
          { id: 'u1', type: 'laptop', at: [-300, -70], label: 'Visitor in Paris', sub: '10 ms away', active: true },
          { id: 'e1', type: 'server', at: [-110, -70], label: 'Edge in Paris', sub: 'keeps copies', active: true },
          { id: 'u2', type: 'phone', at: [-300, 135], label: 'Visitor in Tokyo', sub: '10 ms away', active: true },
          { id: 'e2', type: 'server', at: [-110, 135], label: 'Edge in Tokyo', sub: 'keeps copies', active: true },
          { id: 'cloud', type: 'cloud', at: [95, 30], label: 'Internet', sub: 'long distance' },
          { id: 'origin', type: 'database', at: [290, 30], label: 'Origin server', sub: 'Hanoi' }
        ],
        links: [
          { from: 'u1', to: 'e1' },
          { from: 'u2', to: 'e2' },
          { from: 'e1', to: 'cloud', kind: 'fiber' },
          { from: 'e2', to: 'cloud', kind: 'fiber' },
          { from: 'cloud', to: 'origin', kind: 'fiber' }
        ],
        flows: [
          { route: ['u1', 'e1', 'u1'], label: 'hit', kind: 'ok', dur: 1.6, every: 3.4, delay: 0.2 },
          { route: ['u2', 'e2', 'u2'], label: 'hit', kind: 'ok', dur: 1.6, every: 3.4, delay: 1.4 }
        ],
        notes: [{ at: 'origin', text: 'can relax', tone: 'green' }]
      }
    }
  ]
};
