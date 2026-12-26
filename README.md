# Net Visualized

An interactive, animated course that makes **computer networking** concepts visible. It is modelled on the learning experience of [OS Visualized](https://os-visualized.vercel.app/) — the step-by-step lessons, declarative animated scenes, searchable course tree, warm design system and dark mode — but every lesson, diagram, illustration and line of copy here is original and about networks.

## What you get

- **24 lessons / 7 chapters / 158 steps**: a **core path of 16 lessons** from the link layer up to a complete web request, and **8 extra lessons** (marked *Extra*) for readers who want to know more. The core path never depends on them.
- **Thirteen custom scene engines**: isometric topologies, OSI/TCP-IP stacks, encapsulation animations, message-sequence diagrams, and nine interactive ones: a shared Wi-Fi room, a subnet explorer, Dijkstra’s algorithm on an editable map, a TCP congestion-window graph, a throughput calculator, an HTTP version race, a load balancer, a CDN comparison and a firewall rule list.
- **Playground** — a Packet Lab where you choose destination, protocol and TTL, then watch each hop, NAT, TTL expiry and the packet inspector update.
- **Exercises** — 36 multiple-choice questions, core and extra separately, with immediate explanations and a persisted best score.
- **Reference** — searchable ports, CIDR table, OSI ↔ TCP/IP mapping, useful formulas, commands and a glossary.
- **Search palette** (`Ctrl`/`Cmd` + `K`) across all lessons, every step and every page.
- Responsive layout, reduced-motion support, keyboard navigation and light/dark themes.

## Run it

```bash
cd net-visualized
npm install
npm run dev
```

Open <http://127.0.0.1:5173>. The empty hash redirects to the first lesson in progress.

For a production build:

```bash
npm run build
npm run preview
```

## Course map

| Chapter | Lessons |
| --- | --- |
| Foundations | What Is a Network? · The OSI & TCP/IP Models · Packets, Frames & Encapsulation |
| The Link Layer | Ethernet & Switching · ARP · Wi-Fi |
| The Network Layer | IP Addressing & Subnets · DHCP · Routing · Routing Algorithms: OSPF & BGP · ICMP, Ping, Traceroute & MTU · IPv6 |
| The Transport Layer | TCP vs UDP · NAT & Port Forwarding · TCP: Handshake, Reliability & Teardown · TCP Congestion Control · Performance |
| Network Security | Network Attacks · Firewalls & VPNs |
| The Application Layer · Capstone | DNS · HTTP & TLS · HTTP/1.1, HTTP/2 & HTTP/3 · CDNs & Load Balancing · Life of a Web Request |

Extra lessons: Routing Algorithms, IPv6, TCP Congestion Control, Performance, HTTP/1.1, HTTP/2 & HTTP/3, CDNs & Load Balancing, Network Attacks, Firewalls & VPNs. The list is `EXTRA` in `src/data/index.js`; to move a lesson, change it there.

## Keyboard

| Key | Action |
| --- | --- |
| `→` / `←` | Next / previous step (crosses lesson boundaries) |
| `Space` | Pause or resume the current animation |
| `R` | Replay the animation from the start |
| `Ctrl` / `Cmd` + `K` | Open the search palette |
| `↑` / `↓`, `Enter`, `Esc` | Navigate, open or close the search palette |

## Project structure

```
net-visualized/
├── index.html
├── public/favicon.svg
├── src/
│   ├── main.js                  app shell, router wiring, search palette, keyboard
│   ├── styles/
│   │   ├── tokens.css           light/dark design tokens
│   │   ├── app.css              shell, sidebar, rail, stepper, search palette
│   │   ├── scenes.css           SVG + HTML scene styling
│   │   └── pages.css            playground, exercises, reference
│   ├── lib/                     icons, storage, text formatting, hash router
│   ├── data/
│   │   ├── index.js             chapters, lessons, helpers
│   │   ├── lessons/*.js         the 24 lessons as declarative data
│   │   ├── quiz.js              exercise questions
│   │   └── glossary.js          reference tables and glossary
│   ├── scenes/                  topology, stack, encap, subnet, sequence, cwnd, throughput, httprace, balancer, cdnmap, dijkstra, airtime, firewall engines
│   └── views/                   tutorials, playground, exercises, reference
└── docs/REVERSE_ENGINEERING.md   findings from studying the reference site
```

## How a lesson is described

Each lesson has `{ id, title, summary, minutes, goals, steps }`. Each step has `{ short, kind, title, body, blocks, scene }`:

- `kind` drives the coloured pill (`concept`, `how`, `depth`, `example`, `tradeoff`, `problem`, `recap`).
- `blocks` are declarative content: `callout`, `checklist`, `table`, `compare`, `code`, `formula`, `terms`, `seq`.
- `scene` is a small JSON-like object the scene dispatcher turns into SVG or HTML. For example, the topology engine accepts `{ nodes, links, flows, notes }`, where a flow is `{ route, label, kind, every, delay, dur }`.

Progress, theme, quiz best score and the last lesson are stored in `localStorage` under `netviz:` keys.

## Credits

Design and interaction patterns were studied from **OS Visualized** by Dilum Sanjaya. No code, assets, lesson text or diagrams were copied from that project; the scene engines, artwork, course content and implementation here were written from scratch for computer networking. Fonts are bundled via Fontsource (Inter and JetBrains Mono, SIL Open Font License).