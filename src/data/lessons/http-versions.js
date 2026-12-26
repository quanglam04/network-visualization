/* HTTP/1.1, HTTP/2 & HTTP/3 — Vietnamese: src/i18n/vi/lessons/http-versions.js */

export const httpVersions = {
  id: 'http-versions',
  title: 'HTTP/1.1, HTTP/2 & HTTP/3',
  summary: 'The questions and answers have stayed the same since the 1990s. What changed is how many can travel at once, and what a lost packet can hold up.',
  minutes: 9,
  goals: [
    { text: 'Why one page needs many requests', step: 1 },
    { text: 'The queue in HTTP/1.1', step: 2 },
    { text: 'Streams in HTTP/2', step: 3 },
    { text: 'How one lost packet stops everything', step: 4 },
    { text: 'What QUIC does differently', step: 5 },
    { text: 'Comparing all three', step: 6 },
    { text: 'Choosing and negotiating a version', step: 7 }
  ],
  steps: [
    {
      short: 'One page, many files',
      kind: 'problem',
      title: 'A page is a pile of requests',
      body: [
        'You ask for one page, but the HTML mentions style sheets, scripts, fonts and pictures. Each is a request of its own, and a typical page needs **dozens** of them.',
        'You know from the lesson on performance that every question costs a round trip. If the browser asked one after another, 24 files over a 100 ms path would mean 2.4 seconds of waiting alone. So the real question is: **how do you ask many things at once?**'
      ],
      blocks: [
        { type: 'formula', text: '24 files × 100 ms = 2.4 s', note: 'one at a time, before counting the data itself' },
        {
          type: 'callout',
          tone: 'note',
          text: '**What does not change:** methods, status codes and headers mean the same in all three versions. A web application normally does not notice which one is used.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A browser needs many files from one web server',
        nodes: [
          { id: 'client', type: 'browser', at: [-225, 88], label: 'Browser', sub: 'needs 24 files', active: true },
          { id: 'net', type: 'cloud', at: [-15, -80], label: 'Internet', sub: 'round trip 100 ms' },
          { id: 'server', type: 'server', at: [195, 88], label: 'Web server', sub: 'has them all', active: true }
        ],
        links: [{ from: 'client', to: 'net' }, { from: 'net', to: 'server' }],
        flows: [
          { route: ['client', 'net', 'server'], label: 'GET /', kind: 'http', dur: 1.4, every: 9, delay: 0.2 },
          { route: ['server', 'net', 'client'], label: 'HTML', kind: 'ok', dur: 1.4, every: 9, delay: 1.7 },
          { route: ['client', 'net', 'server'], label: 'GET style.css', kind: 'http', dur: 1.4, every: 9, delay: 3.2 },
          { route: ['client', 'net', 'server'], label: 'GET app.js', kind: 'http', dur: 1.4, every: 9, delay: 3.8 },
          { route: ['client', 'net', 'server'], label: 'GET photo.jpg', kind: 'http', dur: 1.4, every: 9, delay: 4.4 },
          { route: ['server', 'net', 'client'], label: 'files…', kind: 'ok', dur: 1.8, every: 9, delay: 6 }
        ],
        notes: [{ at: 'client', text: '1 page = many requests', tone: 'accent' }]
      }
    },
    {
      short: 'HTTP/1.1',
      kind: 'how',
      title: 'HTTP/1.1: one at a time, please',
      body: [
        'In **HTTP/1.1** (1997) a connection can be reused, but it handles **one request at a time**. The next question has to wait until the previous answer has arrived completely. A slow answer blocks everything behind it: **head-of-line blocking**.',
        'Browsers help themselves by opening up to **six connections** per site. That means six handshakes, six separate congestion windows that all start small, and still only six files at a time.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'Many small files were glued into one',
            'Small icons were combined into one large picture',
            'Files were spread over several host names to get more connections'
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: 'These tricks were common for years. They were never good design, only a way around the queue.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'ONE HTTP/1.1 CONNECTION',
        ariaLabel: 'Each request waits until the previous answer is complete',
        left: { name: 'Browser', sub: 'three files, one queue', icon: 'browser' },
        right: { name: 'Web server', sub: 'answers in turn', icon: 'server' },
        events: [
          { dir: 'r', label: 'GET style.css', detail: '0 ms', kind: 'http' },
          { dir: 'l', label: 'style.css ✓', detail: '100 ms', kind: 'ok' },
          { dir: 'r', label: 'GET app.js', detail: 'only now', kind: 'http' },
          { dir: 'l', label: 'app.js ✓', detail: '200 ms', kind: 'ok' },
          { dir: 'r', label: 'GET photo.jpg', detail: 'still waiting its turn', kind: 'http' },
          { dir: 'l', label: 'photo.jpg ✓', detail: '300 ms', kind: 'ok' }
        ],
        foot: 'Three files, three round trips.'
      }
    },
    {
      short: 'HTTP/2',
      kind: 'how',
      title: 'HTTP/2: many streams, one connection',
      body: [
        '**HTTP/2** (2015) cuts messages into small **frames** and gives each one a **stream number**. Frames of many files can now be mixed on one connection, and the receiver sorts them by number. This is **multiplexing**.',
        'All questions can leave at once, so 24 files need barely more round trips than one. Headers, which repeat almost word for word, are compressed as well. And one connection means one handshake and one congestion window that has time to grow.'
      ],
      blocks: [
        {
          type: 'code',
          lang: 'Frames on one connection',
          lines: [
            'stream 1  style.css  [part 1]',
            'stream 3  app.js     [part 1]',
            'stream 1  style.css  [part 2, end]',
            'stream 5  photo.jpg  [part 1]',
            'stream 3  app.js     [part 2, end]'
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'These frames are not Ethernet frames. They live inside the TLS connection; only the name is the same.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'ONE HTTP/2 CONNECTION',
        ariaLabel: 'Three requests leave together and the answers come back mixed',
        left: { name: 'Browser', sub: 'asks for everything', icon: 'browser' },
        right: { name: 'Web server', sub: 'answers in small pieces', icon: 'server' },
        events: [
          { dir: 'r', label: 'GET 1, 3, 5', detail: 'three streams at once', kind: 'http' },
          { dir: 'l', label: '1: style.css · part 1', detail: '100 ms', kind: 'data' },
          { dir: 'l', label: '3: app.js · part 1', detail: 'mixed in', kind: 'warn' },
          { dir: 'l', label: '1: style.css · end ✓', detail: 'first file complete', kind: 'ok' },
          { dir: 'l', label: '5: photo.jpg · part 1', detail: 'all are under way', kind: 'data' }
        ],
        foot: 'One round trip of waiting, however many files there are.'
      }
    },
    {
      short: 'TCP’s own queue',
      kind: 'depth',
      title: 'The queue moved down a layer',
      body: [
        'HTTP/2 removed the queue in HTTP, but TCP has one too. TCP promises **one ordered stream of bytes** and knows nothing about files. If one packet is lost, TCP holds back everything after it, even data that has long arrived and belongs to other files.',
        'On a good line this hardly ever happens. On a shaky mobile connection it is noticeable: all files stop together. With six HTTP/1.1 connections, by contrast, a loss stops only one of them.'
      ],
      blocks: [
        {
          type: 'compare',
          cols: [
            { title: 'HTTP head-of-line blocking', items: ['A slow answer blocks later ones', 'Solved by HTTP/2'] },
            {
              title: 'TCP head-of-line blocking',
              items: ['A lost packet blocks all later bytes', 'Solved only by leaving TCP']
            }
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**Could TCP not be changed?** It sits in every operating system and countless routers and firewalls, which drop what they do not know. That is why the next step builds on UDP.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'HTTP/2 WITH ONE LOST PACKET',
        ariaLabel: 'One lost packet delays two other files that have already arrived',
        left: { name: 'Browser', sub: 'TCP keeps the order', icon: 'browser' },
        right: { name: 'Web server', sub: 'one connection', icon: 'server' },
        events: [
          { dir: 'l', label: 'packet 1 · style.css', detail: 'lost', kind: 'data', lost: true },
          { dir: 'l', label: 'packet 2 · app.js', detail: 'arrived — held back', kind: 'warn' },
          { dir: 'l', label: 'packet 3 · photo.jpg', detail: 'arrived — held back', kind: 'warn' },
          { dir: 'r', label: '“packet 1 is missing”', detail: 'duplicate ACKs', kind: 'ack' },
          { dir: 'l', label: 'packet 1 again', detail: 'now all three are handed over', kind: 'ok' }
        ],
        foot: 'Two innocent files waited a round trip for the third.'
      }
    },
    {
      short: 'HTTP/3 and QUIC',
      kind: 'how',
      title: 'HTTP/3: streams all the way down',
      body: [
        '**HTTP/3** (2022) runs over **QUIC**, a new transport on top of UDP. QUIC does what TCP does (acknowledge, resend, control congestion) but it **knows about streams**. If a packet is lost, only the file it belongs to has to wait.',
        'Encryption is built in, so transport and TLS 1.3 are set up in **one round trip** instead of two. And a connection is recognised by an ID rather than by addresses: when your phone changes from Wi-Fi to mobile data, the download simply continues.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['', 'HTTP/1.1', 'HTTP/2', 'HTTP/3'],
          rows: [
            ['Runs over', 'TCP', 'TCP', 'QUIC · UDP'],
            ['Connections per site', 'up to 6', '1', '1'],
            ['Round trips before asking', '2', '2', '1'],
            ['A lost packet stops', 'one connection', 'everything', 'one file']
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**0-RTT:** a returning visitor may even send the question together with the greeting. Such data can be recorded and replayed by an attacker, so it is used only for harmless requests.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'HTTP/3 WITH ONE LOST PACKET',
        ariaLabel: 'With QUIC a lost packet delays only its own file',
        left: { name: 'Browser', sub: 'order per stream', icon: 'browser' },
        right: { name: 'Web server', sub: 'QUIC over UDP', icon: 'server' },
        events: [
          { dir: 'l', label: 'stream 1 · style.css', detail: 'lost', kind: 'data', lost: true },
          { dir: 'l', label: 'stream 3 · app.js ✓', detail: 'used at once', kind: 'ok' },
          { dir: 'l', label: 'stream 5 · photo.jpg ✓', detail: 'used at once', kind: 'ok' },
          { dir: 'r', label: '“stream 1 has a gap”', detail: 'only this one waits', kind: 'ack' },
          { dir: 'l', label: 'stream 1 again ✓', detail: 'the others are long finished', kind: 'ok' }
        ],
        foot: 'Same loss as before, but only one file is late.'
      }
    },
    {
      short: 'The race',
      kind: 'example',
      title: 'The same page, three times',
      body: [
        'Watch 24 files load over the same line, with exactly the same lost packets. Each little box is a file that fills up.',
        'Two results may surprise you. On a short, clean line all three are nearly equal. And with losses, HTTP/3 does not finish much earlier, but **half of its files are ready far sooner**, so the page becomes usable sooner.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Choose “Far away” and look at HTTP/1.1: files arrive in waves of six.',
            'Choose “Moving train” and compare “half ready” for HTTP/2 and HTTP/3.',
            'Set 6 files and no loss. Why does HTTP/1.1 keep up now?'
          ]
        }
      ],
      scene: { type: 'httprace', preset: 1 }
    },
    {
      short: 'Which one is used?',
      kind: 'tradeoff',
      title: 'Browser and server agree',
      body: [
        'You never choose a version yourself. During the TLS handshake the browser lists what it speaks and the server picks one, usually HTTP/2. In its answer the server can add “I also speak HTTP/3”, and the browser tries that next time.',
        'Some company networks block UDP. Then the browser quietly stays with HTTP/2. So servers offer several versions at once, and no old one is ever simply switched off.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Situation', 'Biggest gain'],
          rows: [
            ['Many small files, long distance', 'HTTP/2 or HTTP/3'],
            ['Mobile network with losses', 'HTTP/3'],
            ['One large download', 'Hardly any difference'],
            ['Services inside a data centre', 'HTTP/2 or even 1.1 is fine']
          ]
        },
        {
          type: 'code',
          lang: 'See it yourself',
          lines: [
            'curl -sI --http2 https://example.com | head -1',
            '# in the browser: developer tools → Network → column “Protocol”',
            '# http/1.1 · h2 · h3'
          ]
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'FINDING A COMMON VERSION',
        ariaLabel: 'The versions are negotiated in the TLS handshake and by a header',
        left: { name: 'Browser', sub: 'speaks 1.1, 2 and 3', icon: 'browser' },
        right: { name: 'Web server', sub: 'speaks them too', icon: 'server' },
        events: [
          { dir: 'r', label: 'ClientHello · h2, http/1.1', detail: 'the list is part of TLS (ALPN)', kind: 'tls' },
          { dir: 'l', label: 'ServerHello · h2', detail: '“let us use HTTP/2”', kind: 'tls' },
          { dir: 'l', label: '200 OK · Alt-Svc: h3', detail: '“HTTP/3 is available too”', kind: 'ok' },
          { dir: 'r', label: 'QUIC · UDP 443', detail: 'next time — or HTTP/2 if UDP is blocked', kind: 'udp' }
        ],
        foot: 'The newest version that works on this network wins.'
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'HTTP versions, wrapped up',
      body: [
        'Each version removed a queue. HTTP/1.1 let connections be reused, HTTP/2 let many files share one, and HTTP/3 made sure that a lost packet holds up only its own file.',
        'So far one server answered everyone. But what if it stands on another continent, has too much to do, or fails? Next we see what big websites put in front of their servers.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'HTTP/1.1: one file at a time per connection, up to six connections',
            'HTTP/2: many streams on one TCP connection',
            'TCP keeps everything in order, so one loss stops all streams',
            'HTTP/3: independent streams over QUIC, set up in one round trip',
            'Methods, status codes and headers stay the same'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'All files travel together over one connection',
        nodes: [
          { id: 'client', type: 'browser', at: [-225, 88], label: 'Browser', sub: 'needs 24 files', active: true },
          { id: 'net', type: 'cloud', at: [-15, -80], label: 'Internet', sub: 'one QUIC connection' },
          { id: 'server', type: 'server', at: [195, 88], label: 'Web server', sub: 'has them all', active: true }
        ],
        links: [{ from: 'client', to: 'net' }, { from: 'net', to: 'server' }],
        flows: [
          { route: ['client', 'net', 'server'], label: 'GET × 24', kind: 'http', dur: 1.6, every: 6, delay: 0.2 },
          { route: ['server', 'net', 'client'], label: 'style.css', kind: 'ok', dur: 1.6, every: 6, delay: 2 },
          { route: ['server', 'net', 'client'], label: 'app.js', kind: 'data', dur: 1.6, every: 6, delay: 2.5 },
          { route: ['server', 'net', 'client'], label: 'photo.jpg', kind: 'warn', dur: 1.6, every: 6, delay: 3 }
        ],
        notes: [{ at: 'client', text: 'ready to use ✓', tone: 'green' }]
      }
    }
  ]
};
