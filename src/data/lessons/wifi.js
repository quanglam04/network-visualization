/* Wi-Fi: Sharing the Air — Vietnamese: src/i18n/vi/lessons/wifi.js */

export const wifi = {
  id: 'wifi',
  title: 'Wi-Fi: Sharing the Air',
  summary: 'A cable belongs to one device; the air belongs to everyone. See how Wi-Fi keeps order without a cable, and why it slows down.',
  minutes: 9,
  goals: [
    { text: 'What is different without a cable', step: 1 },
    { text: 'Listening before talking', step: 2 },
    { text: 'Devices that cannot hear each other', step: 3 },
    { text: 'Bands and channels', step: 4 },
    { text: 'How devices share the airtime', step: 5 },
    { text: 'Joining a network', step: 6 },
    { text: 'Encryption, and tips for better Wi-Fi', step: 7 }
  ],
  steps: [
    {
      short: 'No cable',
      kind: 'concept',
      title: 'A meeting room, not a telephone line',
      body: [
        'With a switch, every device has a cable of its own and all can send at the same time. **Wi-Fi** is more like a meeting room: everyone hears everyone, and **only one can speak at a time**.',
        'In the middle is the **access point**. It translates between radio and cable and belongs to the same local network: it forwards frames by MAC address, much like a switch. The box at home usually combines access point, switch and router.'
      ],
      blocks: [
        {
          type: 'compare',
          cols: [
            {
              title: 'Cable and switch',
              items: ['Own line for each device', 'Send and receive at once', 'Hardly any errors']
            },
            {
              title: 'Wi-Fi',
              items: ['One channel for all', 'Either send or receive', 'Walls and neighbours interfere']
            }
          ]
        },
        {
          type: 'callout',
          tone: 'insight',
          text: '**In a way the hub is back.** You know it from the lesson on switching: one shared medium for everyone. But radio needs its own rules, because it cannot detect collisions.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A laptop and a phone share the radio channel of an access point that is connected to a switch',
        nodes: [
          { id: 'a', type: 'laptop', at: [-240, -70], label: 'Laptop', sub: 'Wi-Fi', active: true },
          { id: 'b', type: 'phone', at: [-240, 120], label: 'Phone', sub: 'Wi-Fi', active: true },
          { id: 'ap', type: 'accesspoint', at: [-20, 25], label: 'Access point', sub: 'radio ↔ cable', active: true },
          { id: 'sw', type: 'switch', at: [200, 25], label: 'Switch', sub: 'wired network' }
        ],
        links: [
          { from: 'a', to: 'ap', kind: 'wireless' },
          { from: 'b', to: 'ap', kind: 'wireless' },
          { from: 'ap', to: 'sw' }
        ],
        flows: [
          { route: ['a', 'ap', 'sw'], label: 'frame', kind: 'data', dur: 1.8, every: 5, delay: 0.2 },
          { route: ['b', 'ap', 'sw'], label: 'frame', kind: 'req', dur: 1.8, every: 5, delay: 2.5 }
        ],
        notes: [{ at: 'ap', text: 'one at a time', tone: 'accent' }]
      }
    },
    {
      short: 'Listen first',
      kind: 'how',
      title: 'Listen before you talk',
      body: [
        'A device that is sending drowns out everything else for its own receiver, so it cannot notice a collision. Wi-Fi therefore tries to **avoid** collisions: listen until the channel is quiet, then wait a short **random time**, and only then send. This is CSMA/CA.',
        'The random wait prevents everyone from starting at the same moment. And because the air is unreliable, the receiver confirms **every transmission** with a short acknowledgement. If it is missing, the sender waits longer and tries again.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['', 'Ethernet hub', 'Wi-Fi'],
          rows: [
            ['Method', 'detect collisions, CSMA/CD', 'avoid collisions, CSMA/CA'],
            ['Confirmation', 'none', 'for every transmission']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'Listening, waiting and acknowledging cost time in which no data flows. That is one reason why a “600 Mbps” connection really delivers a good deal less.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'CSMA/CA',
        ariaLabel: 'A device listens, sends and waits for the acknowledgement; after a collision it tries again',
        left: { name: 'Laptop', sub: 'wants to send', icon: 'client' },
        right: { name: 'Access point', sub: 'confirms each one', icon: 'cloud' },
        events: [
          { dir: 'r', label: 'frame 1', detail: 'channel quiet + random wait 3', kind: 'data' },
          { dir: 'l', label: 'ACK', detail: 'arrived', kind: 'ok' },
          { dir: 'r', label: 'frame 2', detail: 'the phone started at the same moment', kind: 'data', lost: true },
          { dir: 'r', label: 'frame 2 again', detail: 'no ACK → longer random wait: 11', kind: 'data' },
          { dir: 'l', label: 'ACK', detail: 'worked this time', kind: 'ok' }
        ],
        foot: 'Politeness instead of force: listen, wait, speak, get a nod.'
      }
    },
    {
      short: 'Hidden devices',
      kind: 'problem',
      title: 'When two cannot hear each other',
      body: [
        'Listening only helps if you can hear. Laptop A is at one end of the flat, laptop B at the other. Both hear the access point in the middle, **but not each other**. Each finds the channel quiet, both send, and at the access point the signals collide.',
        'The remedy is to ask first. A device sends a short **RTS** (request to send), and the access point answers with a **CTS** (clear to send) that *both* can hear. Whoever was not meant keeps quiet for the time stated in it.'
      ],
      blocks: [
        {
          type: 'callout',
          tone: 'insight',
          text: 'A collision of two tiny RTS messages costs little. A collision of two large transmissions costs a lot. That is why the question pays off, above all for large amounts of data.'
        },
        {
          type: 'callout',
          tone: 'tip',
          text: '**At home:** put the access point in the middle, high up and in the open. Then devices hear it well, and more of them hear each other.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Two laptops at opposite ends reach the access point but not each other, so their signals collide there',
        nodes: [
          { id: 'a', type: 'laptop', at: [-270, 40], label: 'Laptop A', sub: 'hears only the middle', active: true },
          { id: 'ap', type: 'accesspoint', at: [0, 40], label: 'Access point', sub: 'hears both', active: true },
          { id: 'b', type: 'laptop', at: [270, 40], label: 'Laptop B', sub: 'hears only the middle', active: true }
        ],
        links: [{ from: 'a', to: 'ap', kind: 'wireless' }, { from: 'b', to: 'ap', kind: 'wireless' }],
        flows: [
          { route: ['a', 'ap'], label: 'data', kind: 'err', dur: 1.3, every: 8, delay: 0.2 },
          { route: ['b', 'ap'], label: 'data', kind: 'err', dur: 1.3, every: 8, delay: 0.2 },
          { route: ['a', 'ap'], label: 'RTS?', kind: 'query', dur: 1.1, every: 8, delay: 2.6 },
          { route: ['ap', 'a'], label: 'CTS: A', kind: 'ok', dur: 1.1, every: 8, delay: 3.9 },
          { route: ['ap', 'b'], label: 'CTS: A', kind: 'warn', dur: 1.1, every: 8, delay: 3.9 },
          { route: ['a', 'ap'], label: 'data ✓', kind: 'data', dur: 1.4, every: 8, delay: 5.4 }
        ],
        notes: [{ at: 'ap', text: 'first a collision, then order', tone: 'accent' }]
      }
    },
    {
      short: 'Bands and channels',
      kind: 'depth',
      title: 'Which frequency?',
      body: [
        'Wi-Fi uses three **bands**. Low frequencies get through walls better, high ones have more room and so more speed. That is why your phone changes to 2.4 GHz in the garden and is fastest right next to the access point on 5 or 6 GHz.',
        'Each band is divided into **channels**. Networks on the same channel share the airtime, even if they belong to different people. In the 2.4 GHz band only three channels do not overlap: **1, 6 and 11**.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Band', 'Range', 'Room', 'Typical use'],
          rows: [
            ['2.4 GHz', 'far', 'very little', 'Smart devices, distant rooms'],
            ['5 GHz', 'medium', 'much', 'Everyday use'],
            ['6 GHz', 'short', 'very much', 'New devices in the same room']
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          text: '**Do not choose channel 3 because it looks empty.** It overlaps with 1 and with 6 and disturbs both. Being polite to a network on the same channel works better than half shouting over two others.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Two networks on the same channel have to wait for each other, a third on another channel does not',
        nodes: [
          { id: 'me', type: 'accesspoint', at: [-250, 25], label: 'Your Wi-Fi', sub: 'channel 6', active: true },
          { id: 'n1', type: 'accesspoint', at: [0, -85], label: 'Neighbour 1', sub: 'channel 6', active: true },
          { id: 'n2', type: 'accesspoint', at: [0, 135], label: 'Neighbour 2', sub: 'channel 11' },
          { id: 'p', type: 'phone', at: [250, 25], label: 'Phone', sub: 'hears all three' }
        ],
        links: [{ from: 'me', to: 'n1', kind: 'wireless' }, { from: 'me', to: 'n2', kind: 'wireless' }],
        flows: [
          { route: ['n1', 'me'], label: 'wait…', kind: 'warn', dur: 1.5, every: 3.6, delay: 0.2 },
          { route: ['me', 'n1'], label: 'wait…', kind: 'warn', dur: 1.5, every: 3.6, delay: 2 }
        ],
        notes: [
          { at: 'n1', text: 'shares your airtime', tone: 'red' },
          { at: 'n2', text: 'does not disturb', tone: 'green', dx: 185, dy: 60 }
        ]
      }
    },
    {
      short: 'Sharing time',
      kind: 'example',
      title: 'One slow device slows everyone',
      body: [
        'What is really shared is not speed but **time**. A device nearby sends quickly. One far away has a weak signal, must speak slowly and clearly, and holds the channel many times longer for the same amount of data.',
        'If all get **equal turns**, the slowest sets the pace for everyone. Modern access points can give out **equal time** instead. Then the distant device slows down only itself.'
      ],
      blocks: [
        {
          type: 'seq',
          items: [
            'Add a device “far away”. What happens to the two near ones?',
            'Switch to “Equal time” and compare.',
            'Switch on the neighbour’s Wi-Fi. Who pays for it?'
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: '**Wi-Fi 6 and newer** can also divide a channel among several devices at the same moment, which helps above all with many small messages.'
        }
      ],
      scene: { type: 'airtime' }
    },
    {
      short: 'Joining',
      kind: 'how',
      title: 'From the list to the connection',
      body: [
        'About ten times a second the access point calls out its name, the **SSID**. That is how the list on your phone comes about. When you choose a network, both first agree on the technical details and then prove to each other that they **know the password**, without ever sending it.',
        'The result is a **fresh key** for this device alone. From now on every frame between phone and access point is encrypted. Only then does the device ask for an address, as on a cable.'
      ],
      blocks: [
        {
          type: 'callout',
          tone: 'insight',
          text: '**One name, several access points:** in a large building they share one SSID. Your phone moves to the strongest one while you walk. This is called **roaming**.'
        }
      ],
      scene: {
        type: 'sequence',
        kicker: 'JOINING A WI-FI NETWORK',
        ariaLabel: 'A phone finds a network, joins it and derives a key in four messages',
        left: { name: 'Phone', sub: 'knows the password', icon: 'phone' },
        right: { name: 'Access point', sub: 'knows it too', icon: 'cloud' },
        events: [
          { dir: 'l', label: 'beacon: “Home”', detail: 'ten times a second', kind: 'info' },
          { dir: 'r', label: 'I would like to join', detail: 'agree on speeds and security', kind: 'query' },
          { dir: 'l', label: 'random number 1', detail: 'both sides mix it with the password', kind: 'tls' },
          { dir: 'r', label: 'random number 2 + proof', detail: '“I calculated the same key”', kind: 'tls' },
          { dir: 'l', label: 'proof + group key', detail: '“so did I”', kind: 'tls' },
          { dir: 'r', label: 'ready — encrypted from now on', detail: 'next: ask for an address', kind: 'ok' }
        ],
        foot: 'The password itself never goes through the air.'
      }
    },
    {
      short: 'Safe and fast',
      kind: 'tradeoff',
      title: 'What helps, and what only seems to',
      body: [
        'Anyone nearby can record radio. With **WPA2**, someone who recorded you joining can try out millions of passwords at home, so a short one is dangerous. **WPA3** prevents exactly that. In an open network without a password, normally nothing is encrypted by the Wi-Fi itself.',
        'A name proves nothing either: anyone can call their access point “Free airport Wi-Fi”. The chapter on security shows what still protects you there.'
      ],
      blocks: [
        {
          type: 'table',
          head: ['Measure', 'Does it help?'],
          rows: [
            ['WPA3, or WPA2 with a long password', 'Yes, a lot'],
            ['Hiding the network name', 'No, it is easy to find out'],
            ['Allowing only certain MAC addresses', 'Hardly, they can be copied'],
            ['Cable for the TV and the PC', 'Yes: it frees the air for the others'],
            ['A repeater', 'More range, but often half the speed']
          ]
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'A repeater on the same channel has to hear everything and say it again, so it uses the airtime twice. A second access point connected by cable does not have this problem.'
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'A second access point connected by cable covers the distant room without using the air twice',
        nodes: [
          { id: 'a', type: 'laptop', at: [-300, 95], label: 'Laptop', sub: 'near', active: true },
          { id: 'ap1', type: 'accesspoint', at: [-140, 5], label: 'Access point 1', sub: 'channel 36', active: true },
          { id: 'sw', type: 'switch', at: [20, -85], label: 'Switch', sub: 'cable between them' },
          { id: 'ap2', type: 'accesspoint', at: [180, 5], label: 'Access point 2', sub: 'channel 100', active: true },
          { id: 'b', type: 'phone', at: [340, 95], label: 'Phone', sub: 'other end of the flat', active: true }
        ],
        links: [
          { from: 'a', to: 'ap1', kind: 'wireless' },
          { from: 'ap1', to: 'sw' },
          { from: 'sw', to: 'ap2' },
          { from: 'ap2', to: 'b', kind: 'wireless' }
        ],
        flows: [
          { route: ['a', 'ap1', 'sw'], label: 'fast', kind: 'ok', dur: 1.7, every: 3.6, delay: 0.2 },
          { route: ['b', 'ap2', 'sw'], label: 'fast too', kind: 'ok', dur: 1.7, every: 3.6, delay: 0.9 }
        ],
        notes: [{ at: 'sw', text: 'two channels at once ✓', tone: 'green' }]
      }
    },
    {
      short: 'Recap',
      kind: 'recap',
      title: 'Wi-Fi, wrapped up',
      body: [
        'Wi-Fi does the same job as an Ethernet cable, but over a medium that everyone shares. So it listens first, confirms every transmission and divides the time. Distance, neighbours and many devices all cost airtime.',
        'Cable or radio: your frames now reach every device on the local network. But how do you reach one on the other side of the world? For that we need addresses that work everywhere: IP.'
      ],
      blocks: [
        {
          type: 'checklist',
          tone: 'green',
          items: [
            'Only one device can send on a channel at a time',
            'CSMA/CA: listen, wait a random time, send, get an ACK',
            'Low bands reach far, high bands are fast',
            'Time is shared: a slow device can slow down everyone',
            'Use WPA3 or a long password, and cable where possible'
          ]
        }
      ],
      scene: {
        type: 'topology',
        ariaLabel: 'Laptop and phone take turns on the radio channel',
        nodes: [
          { id: 'a', type: 'laptop', at: [-240, -70], label: 'Laptop', sub: 'Wi-Fi', active: true },
          { id: 'b', type: 'phone', at: [-240, 120], label: 'Phone', sub: 'Wi-Fi', active: true },
          { id: 'ap', type: 'accesspoint', at: [-20, 25], label: 'Access point', sub: 'radio ↔ cable', active: true },
          { id: 'sw', type: 'switch', at: [200, 25], label: 'Switch', sub: 'wired network' }
        ],
        links: [
          { from: 'a', to: 'ap', kind: 'wireless' },
          { from: 'b', to: 'ap', kind: 'wireless' },
          { from: 'ap', to: 'sw' }
        ],
        flows: [
          { route: ['a', 'ap', 'sw'], label: 'my turn', kind: 'data', dur: 1.6, every: 6, delay: 0.2 },
          { route: ['ap', 'a'], label: 'ACK', kind: 'ok', dur: 0.8, every: 6, delay: 1.5 },
          { route: ['b', 'ap', 'sw'], label: 'my turn', kind: 'req', dur: 1.6, every: 6, delay: 3 },
          { route: ['ap', 'b'], label: 'ACK', kind: 'ok', dur: 0.8, every: 6, delay: 4.3 }
        ],
        notes: [{ at: 'ap', text: 'listen · wait · send', tone: 'accent' }]
      }
    }
  ]
};
