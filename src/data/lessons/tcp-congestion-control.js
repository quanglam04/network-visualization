/* TCP Congestion Control — Vietnamese: src/i18n/vi/lessons/tcp-congestion-control.js */

export const tcpCongestionControl = {
  id: 'tcp-congestion-control',
  title: 'TCP Congestion Control',
  summary: 'Nobody tells a sender how fast the network is. TCP finds out by carefully speeding up until something gets lost.',
  minutes: 9,
  goals: [
    { text: 'Why the network itself needs protection', step: 1 },
    { text: 'What the congestion window limits', step: 2 },
    { text: 'Slow start', step: 3 },
    { text: 'The sawtooth: speed up, back off', step: 4 },
    { text: 'Fast retransmit and timeouts', step: 5 },
    { text: 'CUBIC, BBR and full queues', step: 6 }
  ],
  steps: [
    {
      short: 'A full road',
      kind: 'problem',
      title: 'When everyone sends at once',
      body: [
        'Flow control protects the *receiver*. But who protects the routers in between? When two senders push 100 Mbps each into a link that carries 100, the router puts the extra packets into a **queue**. When the queue is full, it has to throw packets away.',
        'If senders simply resend at full speed, matters get worse: the link is busy with copies and almost nothing new gets through. In 1986 this really happened, and parts of the early Internet slowed to a crawl. **Congestion control** was the answer.'
      ],
      blocks: [
        {
          type: 'compare',
          cols: [
            { title: 'Flow control', items: ['Protects the receiver', 'The receiver says how much it can take'] },
            {
              title: 'Congestion control',
              items: ['Protects the network', 'The sender has to guess from losses and delays']
            }
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Two fast senders overload one router, which has to drop packets',
        nodes: [
          { id: 's1', type: 'server', at: [-270, -90], label: 'Sender 1', sub: '100 Mbps', active: true },
          { id: 's2', type: 'server', at: [-270, 120], label: 'Sender 2', sub: '100 Mbps', active: true },
          { id: 'router', type: 'router', at: [-70, 25], label: 'Router', sub: 'queue filling up', active: true },
          { id: 'client', type: 'pc', at: [150, 25], label: 'Receivers', sub: 'behind a 100 Mbps link' }
        ],
        links: [{ from: 's1', to: 'router' }, { from: 's2', to: 'router' }, { from: 'router', to: 'client' }],
        flows: [
          { route: ['s1', 'router', 'client'], label: 'data', kind: 'data', dur: 1.8, every: 2.4, delay: 0.2 },
          { route: ['s2', 'router'], label: 'dropped ✕', kind: 'err', dur: 1.2, every: 2.4, delay: 0.6 }
        ],
        notes: [{ at: 'router', text: '200 in, 100 out', tone: 'red', dy: -120 }]
      }
    },
    {
      short: 'A second window',
      kind: 'concept',
      title: 'The congestion window',
      body: [
        'The sender keeps a private number called the **congestion window**, or `cwnd`: how much unacknowledged data it dares to have on the way. It never appears in any packet.',
        'The smaller of the two windows decides. A new ACK means a segment left the network, so another may enter. This makes TCP clock itself by the speed of the path.'
      ],
      blocks: [
        { type: 'formula', text: 'in flight ≤ min(receiver window, cwnd)', note: 'speed ≈ cwnd ÷ round-trip time' },
        {
          type: 'table',
          head: ['Window', 'Set by', 'Protects'],
          rows: [
            ['Receiver window', 'The receiver, in every ACK', 'The receiver’s buffer'],
            ['Congestion window', 'The sender, by experience', 'Routers and links']
          ]
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'CWND = 2 SEGMENTS',
        ariaLabel: 'With a congestion window of two segments the sender waits for an ACK before sending a third',
        left: { name: 'Sender', sub: 'cwnd = 2', icon: 'server' },
        right: { name: 'Receiver', sub: 'window = 20', icon: 'client' },
        events: [
          { dir: 'r', label: 'segment 1', detail: 'one on the way', kind: 'data' },
          { dir: 'r', label: 'segment 2', detail: 'cwnd used up — wait', kind: 'data' },
          { dir: 'l', label: 'ACK 1', detail: 'one has left the network', kind: 'ack' },
          { dir: 'r', label: 'segment 3', detail: 'so one more may enter', kind: 'data' }
        ],
        foot: 'The receiver could take 20, but the sender does not trust the network yet.'
      }
    },
    {
      short: 'Slow start',
      kind: 'how',
      title: 'Slow start: doubling every round trip',
      body: [
        'A new connection knows nothing about the path, so it begins with a small window. For **every ACK** the window grows by one segment. All segments of one round trip are acknowledged, so the window **doubles each round trip**.',
        'The name is misleading: only the start is slow, the growth is exponential. Today’s systems usually begin with 10 segments, about 14 KB, so a small page often fits into the very first flight.'
      ],
      blocks: [
        {
          type: 'formula',
          text: '1 → 2 → 4 → 8 → 16 → 32',
          note: 'segments per round trip, starting from 1 for clarity'
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**Why the first seconds of a download are slower:** TCP is still finding out how much the path can carry.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'SLOW START',
        ariaLabel: 'The number of segments doubles with each round trip',
        left: { name: 'Sender', sub: 'cwnd grows', icon: 'server' },
        right: { name: 'Receiver', sub: 'acknowledges all', icon: 'client' },
        events: [
          { dir: 'r', label: '1 segment', detail: 'cwnd = 1', kind: 'data' },
          { dir: 'l', label: '1 ACK', detail: 'cwnd becomes 2', kind: 'ack' },
          { dir: 'r', label: '2 segments', detail: 'second round trip', kind: 'data' },
          { dir: 'l', label: '2 ACKs', detail: 'cwnd becomes 4', kind: 'ack' },
          { dir: 'r', label: '4 segments', detail: 'third round trip', kind: 'data' },
          { dir: 'l', label: '4 ACKs', detail: 'cwnd becomes 8', kind: 'ack' }
        ],
        foot: 'After ten round trips the window would be a thousand times larger.'
      }
    },
    {
      short: 'The sawtooth',
      kind: 'how',
      title: 'Speed up gently, back off hard',
      body: [
        'Doubling soon overfills the path and a segment is lost. The sender now **halves** its window and, from there on, adds only **one segment per round trip**: this is congestion avoidance. The next loss halves it again.',
        'The result is the famous **sawtooth**. Because everyone backs off by half but speeds up by the same small step, connections that share a link drift towards equal shares.'
      ],
      blocks: [
        {
          type: 'callout',
          tone: 'tip',
          text: '**Try it:** change how much the path can hold and compare the two buttons. With a timeout the window restarts from one, and much more of the path stays unused.'
        },
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'No loss: add one segment per round trip',
            'Loss: cut the window in half',
            'This rule is called AIMD: additive increase, multiplicative decrease'
          ]
        }
      ],
      scene: { type: 'cwnd', capacity: 24, mode: 'fast' }
    },
    {
      short: 'Two kinds of loss',
      kind: 'depth',
      title: 'Duplicate ACKs or silence',
      body: [
        'If one segment is lost but later ones arrive, the receiver keeps repeating the same ACK number. **Three duplicate ACKs** tell the sender what is missing. It resends at once, without waiting for the timer: **fast retransmit**.',
        'If nothing comes back at all, only the **timeout** is left. That is a sign of serious trouble, so TCP restarts with a window of one segment.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Signal', 'What it means', 'Window becomes'],
          rows: [
            ['3 duplicate ACKs', 'One loss, others still arrive', 'Half'],
            ['Timeout', 'Nothing gets through', '1 segment, then slow start']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'With **selective ACKs** (SACK) the receiver also lists what it *did* get, so several gaps can be repaired in one round trip.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'FAST RETRANSMIT',
        ariaLabel: 'Three duplicate ACKs make the sender resend segment 2 immediately',
        left: { name: 'Sender', sub: 'cwnd = 8 → 4', icon: 'server' },
        right: { name: 'Receiver', sub: 'waiting for segment 2', icon: 'client' },
        events: [
          { dir: 'r', label: 'segment 2', detail: 'dropped by a full queue', kind: 'data', lost: true },
          { dir: 'r', label: 'segments 3, 4, 5', detail: 'arrive and are kept', kind: 'data' },
          { dir: 'l', label: '3 × “I still need 2”', detail: 'three duplicate ACKs', kind: 'warn' },
          { dir: 'r', label: 'segment 2 again', detail: 'at once, no timeout needed', kind: 'data' },
          { dir: 'l', label: 'ACK · send 6 next', detail: 'the gap is closed', kind: 'ok' }
        ],
        foot: 'Repeated ACKs are good news in disguise: packets still get through.'
      }
    },
    {
      short: 'Modern variants',
      kind: 'tradeoff',
      title: 'Beyond the sawtooth',
      body: [
        'Adding one segment per round trip is far too slow on a fast, long path. **CUBIC**, the default in Linux, Windows and macOS, grows quickly back towards the last known limit, then carefully past it.',
        'Both only react once a queue has overflowed. If routers have huge queues, those stay full and everyone waits: this is **bufferbloat**, and the reason a big upload can ruin a video call. **BBR** instead measures speed and delay, and tries to keep the queues short.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Algorithm', 'Reacts to', 'Good at'],
          rows: [
            ['Reno', 'Loss', 'Simple, the classic sawtooth'],
            ['CUBIC', 'Loss', 'Fast links over long distances'],
            ['BBR', 'Measured speed and delay', 'Links with random loss or large queues']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'UDP has no congestion control. QUIC and video apps bring their own, so that they do not push TCP traffic aside.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A large upload fills the router’s queue, and a video call has to wait behind it',
        nodes: [
          { id: 'up', type: 'pc', at: [-270, -90], label: 'Big upload', sub: 'fills the queue', active: true },
          { id: 'call', type: 'laptop', at: [-270, 120], label: 'Video call', sub: 'needs low delay', active: true },
          { id: 'router', type: 'router', at: [-70, 25], label: 'Router', sub: 'one long queue', active: true },
          { id: 'cloud', type: 'cloud', at: [140, 25], label: 'Internet', sub: 'slow uplink' }
        ],
        links: [{ from: 'up', to: 'router' }, { from: 'call', to: 'router' }, { from: 'router', to: 'cloud' }],
        flows: [
          { route: ['up', 'router', 'cloud'], label: 'upload', kind: 'data', dur: 1.6, every: 1.8, delay: 0.2 },
          { route: ['call', 'router'], label: 'voice', kind: 'req', dur: 1, every: 4.8, delay: 0.6 },
          { route: ['router', 'cloud'], label: 'voice, late', kind: 'warn', dur: 1.2, every: 4.8, delay: 3.2 }
        ],
        notes: [{ at: 'router', text: '500 ms of waiting', tone: 'red', dy: -120 }]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'Congestion control, wrapped up',
      body: [
        'Every TCP sender probes for the speed of the path: it doubles, then adds, and backs off when packets go missing. Millions of senders following this rule keep the Internet usable without anyone in charge.',
        'Now you know how fast TCP *dares* to go. Next: how fast can it go at all, and why does a fast line sometimes feel slow?'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'Flow control protects the receiver, congestion control the network',
            'The sender may have min(receiver window, cwnd) in flight',
            'Slow start doubles, congestion avoidance adds one',
            'Three duplicate ACKs halve the window; a timeout resets it',
            'CUBIC is the usual default; BBR watches speed and delay'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Two senders share one link fairly after adjusting their speed',
        nodes: [
          { id: 's1', type: 'server', at: [-270, -90], label: 'Sender 1', sub: '100 Mbps', active: true },
          { id: 's2', type: 'server', at: [-270, 120], label: 'Sender 2', sub: '100 Mbps', active: true },
          { id: 'router', type: 'router', at: [-70, 25], label: 'Router', sub: 'queue short', active: true },
          { id: 'client', type: 'pc', at: [150, 25], label: 'Receivers', sub: 'behind a 100 Mbps link' }
        ],
        links: [{ from: 's1', to: 'router' }, { from: 's2', to: 'router' }, { from: 'router', to: 'client' }],
        flows: [
          { route: ['s1', 'router', 'client'], label: '50 Mbps', kind: 'ok', dur: 2, every: 3, delay: 0.2 },
          { route: ['s2', 'router', 'client'], label: '50 Mbps', kind: 'ok', dur: 2, every: 3, delay: 1.6 }
        ],
        notes: [{ at: 'router', text: 'a fair share for both ✓', tone: 'green', dy: -120 }]
      }
    }
  ]
};
