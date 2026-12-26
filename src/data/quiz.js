import { localize, forLang } from '../i18n/index.js';
import viQuiz from '../i18n/vi/quiz.js';

const questionSource = [
  {
    topic: 'Foundations',
    q: 'A packet is best described as…',
    options: ['A whole file sent in one piece', 'A small chunk of data with addressing information', 'A physical cable connector', 'The name of a network protocol'],
    answer: 1,
    why: 'Large messages are split into small, self-contained packets so links can be shared and lost pieces can be resent.'
  },
  {
    topic: 'OSI model',
    q: 'At which OSI layer does a router primarily operate?',
    options: ['Layer 1 · Physical', 'Layer 2 · Data Link', 'Layer 3 · Network', 'Layer 7 · Application'],
    answer: 2,
    why: 'A router reads IP addresses to decide the next hop. That is the Network layer (Layer 3).'
  },
  {
    topic: 'Encapsulation',
    q: 'The unit of data at the Transport layer is called a…',
    options: ['Frame', 'Bit', 'Packet', 'Segment'],
    answer: 3,
    why: 'Application data becomes a segment at the Transport layer, a packet at the Network layer, a frame at the Link layer, and bits on the wire.'
  },
  {
    topic: 'Ethernet',
    q: 'Which address does a switch use to forward a frame to the correct port?',
    options: ['IP address', 'MAC address', 'Port number', 'Domain name'],
    answer: 1,
    why: 'A switch learns which MAC address lives on which port and forwards frames by destination MAC.'
  },
  {
    topic: 'ARP',
    q: 'An ARP request is sent to…',
    options: ['The default gateway only', 'A broadcast MAC address (FF:FF:FF:FF:FF:FF)', 'The DNS resolver', 'The destination web server'],
    answer: 1,
    why: 'The sender does not know the target MAC, so the request is broadcast to every device on the local link; only the owner answers.'
  },
  {
    topic: 'Subnets',
    q: 'How many usable host addresses does a /26 network have?',
    options: ['30', '62', '64', '126'],
    answer: 1,
    why: 'A /26 leaves 6 host bits: 2⁶ = 64 addresses, minus the network and broadcast addresses gives 62 usable hosts.'
  },
  {
    topic: 'Routing',
    q: 'When several routing-table entries match, a router chooses…',
    options: ['The first entry in the table', 'The entry with the smallest prefix', 'The longest prefix match', 'A random entry'],
    answer: 2,
    why: 'Longest prefix match means the most specific route wins; 0.0.0.0/0 is the fallback default route.'
  },
  {
    topic: 'TTL',
    q: 'What happens when a packet’s TTL reaches zero?',
    options: ['It is delivered anyway', 'It is discarded and an ICMP Time Exceeded message is sent back', 'It is converted into a frame', 'It restarts at 255'],
    answer: 1,
    why: 'TTL prevents packets from looping forever. The router drops the packet and reports the failure with ICMP.'
  },
  {
    topic: 'TCP',
    q: 'How many messages are exchanged in a TCP three-way handshake?',
    options: ['Two', 'Three', 'Four', 'Six'],
    answer: 1,
    why: 'SYN, SYN-ACK and ACK — three messages establish initial sequence numbers in both directions.'
  },
  {
    topic: 'TCP reliability',
    q: 'A TCP acknowledgement number of 501 means…',
    options: ['Byte 501 was lost', 'The receiver expects byte 501 next', 'Exactly 501 bytes were sent', 'The sender must resend everything'],
    answer: 1,
    why: 'ACKs are cumulative: 501 confirms everything through byte 500 and names the next byte expected.'
  },
  {
    topic: 'UDP',
    q: 'Why is UDP often preferred for live voice and video?',
    options: ['It guarantees delivery', 'It retransmits lost packets', 'A late packet is worse than a missing one, so it avoids delay', 'It always uses port 443'],
    answer: 2,
    why: 'Real-time traffic values freshness over perfection. A retransmitted packet arriving late is useless.'
  },
  {
    topic: 'DNS / HTTPS',
    q: 'What does a valid TLS certificate prove?',
    options: ['The site is trustworthy', 'The domain name is bound to a public key and signed by a trusted CA', 'The page will load quickly', 'The connection cannot be intercepted by anyone'],
    answer: 1,
    why: 'A certificate ties a name to a key and is vouched for by a CA. It proves identity — not that the site itself is honest.'
  },
  {
    topic: 'DHCP',
    q: 'A laptop shows the address 169.254.17.203. What does that tell you?',
    options: ['It has a public address', 'No DHCP server answered', 'The DNS server is down', 'It is connected to a VPN'],
    answer: 1,
    why: 'Systems pick a random address in 169.254.0.0/16 when DHCP fails. It works only on the local link.'
  },
  {
    topic: 'ICMP',
    q: 'How does traceroute find the routers along a path?',
    options: ['It asks the DNS server', 'It reads the routing table of the first router', 'It sends packets with increasing TTL and collects the errors', 'It broadcasts an ARP request'],
    answer: 2,
    why: 'Each router that brings the TTL to zero replies with “time exceeded” and so reveals its address.'
  },
  {
    topic: 'MTU',
    q: 'Small pages load, but large ones hang. What is a likely cause?',
    options: ['A firewall blocks the ICMP message “packet too big”', 'The MAC address is wrong', 'The server has no DNS name', 'The TTL is too high'],
    answer: 0,
    why: 'Without that message the sender never learns that its large packets are being dropped, so it keeps sending them.'
  },
  {
    topic: 'IPv6', extra: true,
    q: 'Which is the correct short form of 2001:0db8:0000:0000:0000:0000:0000:0010?',
    options: ['2001:db8::1', '2001:db8::10', '2001:db8::0:0::10', '2001:0db8:10'],
    answer: 1,
    why: 'Leading zeros in a group may go, trailing ones may not, and :: may appear only once.'
  },
  {
    topic: 'NAT',
    q: 'Two laptops behind one router open the same website. How does the router tell the replies apart?',
    options: ['By the MAC address in the reply', 'By the public port number it gave each connection', 'By the TTL', 'It sends every reply to both laptops'],
    answer: 1,
    why: 'The translation table maps each public port back to one private address and port.'
  },
  {
    topic: 'Congestion control', extra: true,
    q: 'What does classic TCP do after three duplicate ACKs?',
    options: ['It closes the connection', 'It doubles its window', 'It resends the missing segment and halves its window', 'It switches to UDP'],
    answer: 2,
    why: 'Duplicate ACKs show that packets still arrive, so TCP repairs the gap at once and slows down only by half.'
  },
  {
    topic: 'Performance', extra: true,
    q: 'A small page on a distant server loads slowly on a 1 Gbps line. What helps most?',
    options: ['A 2 Gbps line', 'A copy of the page closer to the user', 'Larger packets', 'A lower TTL'],
    answer: 1,
    why: 'The time goes into round trips, not into transferring bytes. A closer copy makes every round trip shorter.'
  },
  {
    topic: 'Performance', extra: true,
    q: 'A 1 Gbps path has a round trip of 100 ms. How much data must be in flight to fill it?',
    options: ['1 KB', '64 KB', '12.5 MB', '1 GB'],
    answer: 2,
    why: 'Bandwidth × delay: 1,000,000,000 bits/s × 0.1 s = 100,000,000 bits = 12.5 MB.'
  },
  {
    topic: 'Security', extra: true,
    q: 'Someone on the same Wi-Fi uses ARP spoofing. What still protects the content of your banking session?',
    options: ['The Wi-Fi name', 'TLS', 'The TTL', 'The subnet mask'],
    answer: 1,
    why: 'The attacker can sit in the middle, but TLS encrypts the data and the certificate reveals a fake server.'
  },
  {
    topic: 'Security', extra: true,
    q: 'Why does DDoS amplification use UDP and not TCP?',
    options: ['UDP is encrypted', 'TCP packets are too small', 'UDP has no handshake that would reveal a forged source address', 'UDP has no port numbers'],
    answer: 2,
    why: 'With TCP, the forged sender would have to complete the handshake, and that answer goes to someone else.'
  },
  {
    topic: 'Firewalls', extra: true,
    q: 'A rule list begins with “deny all”, followed by “allow port 443”. What happens to web traffic?',
    options: ['It is allowed', 'It is blocked', 'It is allowed only at night', 'It is encrypted'],
    answer: 1,
    why: 'Rules are read from the top and the first match decides, so the second rule is never reached.'
  },
  {
    topic: 'VPN', extra: true,
    q: 'You use a VPN on hotel Wi-Fi. What can the hotel still see?',
    options: ['The pages you read', 'Your passwords', 'That you exchange encrypted data with the VPN gateway', 'The files on your computer'],
    answer: 2,
    why: 'The inner packet is encrypted. Only the outer packet, addressed to the gateway, is visible.'
  },
  {
    topic: 'HTTP versions', extra: true,
    q: 'What does multiplexing in HTTP/2 mean?',
    options: ['Every file gets its own TCP connection', 'Parts of many files share one connection', 'Files are sent twice for safety', 'The server chooses the fastest route'],
    answer: 1,
    why: 'HTTP/2 cuts messages into frames with a stream number, so that many files can be mixed on one connection.'
  },
  {
    topic: 'HTTP versions', extra: true,
    q: 'One packet of an HTTP/2 connection is lost. What has to wait?',
    options: ['Only the file in that packet', 'Nothing, HTTP/2 ignores losses', 'All files on the connection', 'Only the headers'],
    answer: 2,
    why: 'TCP delivers bytes strictly in order and does not know about files. QUIC, used by HTTP/3, delays only the affected stream.'
  },
  {
    topic: 'HTTP versions', extra: true,
    q: 'Why can HTTP/3 start one round trip earlier than HTTP/2?',
    options: ['It skips encryption', 'It uses shorter cables', 'QUIC sets up transport and TLS together', 'It does not need DNS'],
    answer: 2,
    why: 'With TCP, the handshake comes first and TLS after it. QUIC does both in the same round trip.'
  },
  {
    topic: 'Load balancing', extra: true,
    q: 'One of three servers is much slower. Which method copes best?',
    options: ['Round robin', 'Least connections', 'Always the first server', 'A random port'],
    answer: 1,
    why: 'It gives the next request to the server with the least to do, so the slow one automatically gets fewer.'
  },
  {
    topic: 'CDN', extra: true,
    q: 'Why does a CDN help even when the file is not in its cache?',
    options: ['It compresses every file to zero', 'Connection setup happens with a nearby server', 'The origin server becomes faster', 'It skips DNS'],
    answer: 1,
    why: 'TCP and TLS need only short round trips to the edge. A single trip goes to the origin, over a connection that is already open.'
  },
  {
    topic: 'Caching', extra: true,
    q: 'What does “Cache-Control: no-cache” tell a cache?',
    options: ['Never store this answer', 'Delete all copies', 'Store it, but check with the server before using it', 'Store it forever'],
    answer: 2,
    why: 'The name is misleading. Only no-store forbids keeping a copy.'
  },
  {
    topic: 'Routing algorithms', extra: true,
    q: 'In Dijkstra’s algorithm, which router is finished next?',
    options: ['The one with the most links', 'The open one with the lowest known cost', 'The one with the fewest hops', 'The one found last'],
    answer: 1,
    why: 'All other open routers are at least as expensive, so no detour through them can make it cheaper.'
  },
  {
    topic: 'Routing algorithms', extra: true,
    q: 'How does BGP avoid routing loops?',
    options: ['It counts to 16', 'It uses TTL only', 'A network discards announcements that already contain its own number', 'It asks the DNS root'],
    answer: 2,
    why: 'Every network adds its number to the AS path. Seeing your own number means the announcement has come back to you.'
  },
  {
    topic: 'BGP', extra: true,
    q: 'A network wrongly announces a /24 out of someone else’s /22. Why does traffic follow it?',
    options: ['Its path is always shorter', 'The longest prefix wins', '/24 is an older format', 'BGP prefers small networks'],
    answer: 1,
    why: 'Routers choose the most specific match first. RPKI signatures help to reject such announcements.'
  },
  {
    topic: 'Wi-Fi',
    q: 'Why does Wi-Fi avoid collisions instead of detecting them?',
    options: ['Collisions never happen by radio', 'A sending device cannot hear others at the same time', 'The access point forbids it', 'Radio waves cannot collide'],
    answer: 1,
    why: 'Its own signal drowns out everything else. So it listens first, waits a random time and relies on acknowledgements.'
  },
  {
    topic: 'Wi-Fi',
    q: 'A single distant laptop joins, and suddenly everyone is slow. Why?',
    options: ['It uses up all addresses', 'It needs far more airtime for the same data', 'It changes the password', 'It blocks the cable'],
    answer: 1,
    why: 'A weak signal forces slow transmission. With equal turns, all others have to wait for it.'
  },
  {
    topic: 'Wi-Fi',
    q: 'Three access points stand close together on 2.4 GHz. Which channels fit best?',
    options: ['1, 2 and 3', 'All on 6', '1, 6 and 11', '3, 7 and 9'],
    answer: 2,
    why: 'These three do not overlap, so the access points do not have to wait for each other.'
  }
];

export const questions = localize(questionSource, forLang(viQuiz));
export const coreQuestions = questions.filter((q) => !q.extra);
export const extraQuestions = questions.filter((q) => q.extra);
