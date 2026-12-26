/* Lesson 7 · Routing (src/data/lessons/addressing.js) */
export default {
  'Routing: How Packets Find Their Way': 'Định tuyến: packet tìm đường ra sao',
  'Routers do not know the whole Internet — each one only picks the next hop, and that is enough.':
    'Router không biết toàn bộ Internet — mỗi router chỉ chọn chặng kế tiếp, và thế là đủ.',

  /* goals */
  'Why routers connect separate networks': 'Vì sao router nối các mạng riêng biệt',
  'How a routing table and longest prefix match work': 'Bảng định tuyến và longest prefix match hoạt động ra sao',
  'What happens to addresses and TTL at every hop': 'Địa chỉ và TTL thay đổi thế nào ở mỗi chặng',
  'Interior vs. exterior routing protocols': 'Giao thức định tuyến nội vùng và liên vùng',
  'How packets reroute around a failed link': 'Packet đi vòng qua một liên kết hỏng ra sao',
  'The routing recap': 'Tổng kết định tuyến',

  /* step 1 */
  'Routers join networks': 'Router nối các mạng',
  'A router is a member of several networks': 'Router là thành viên của nhiều mạng',
  'A switch connects devices within one network; a **router** connects networks to each other. It has a separate interface — and a separate IP address — on every network it joins.':
    'Switch (bộ chuyển mạch) nối các thiết bị trong một mạng; **router** (bộ định tuyến) nối các mạng với nhau. Nó có một interface riêng — và một địa chỉ IP riêng — trên mỗi mạng mà nó tham gia.',
  'A router’s whole job is simple: when a packet arrives on one interface, choose the best interface to send it out of. It repeats this one decision, over and over, across the Internet.':
    'Toàn bộ công việc của router rất đơn giản: khi một packet (gói tin) đến trên một interface, chọn interface tốt nhất để gửi nó đi. Quyết định duy nhất này được lặp đi lặp lại, khắp Internet.',
  '**Insight:** no router knows the full path to the destination. Each router only knows the *next hop* — and the next router takes it from there.':
    '**Ý chính:** không router nào biết trọn đường đi tới đích. Mỗi router chỉ biết *chặng kế tiếp* (next hop) — và router tiếp theo sẽ lo phần còn lại.',
  'A packet leaves the laptop and passes through the home router, ISP, backbone router and arrives at the server': 'Một packet rời laptop, đi qua router gia đình, nhà mạng, router đường trục rồi tới máy chủ',
  'Your laptop': 'Laptop của bạn',
  'Home router': 'Router gia đình',
  'ISP network': 'Mạng nhà mạng',
  'many routers': 'nhiều router',
  'Backbone router': 'Router đường trục',
  'BGP · OSPF': 'BGP · OSPF',
  'Destination': 'Đích',
  'packet': 'packet',
  'hop 1 · home router': 'chặng 1 · router nhà',
  'hop 2 · backbone': 'chặng 2 · đường trục',

  /* step 2 */
  'Routing tables': 'Bảng định tuyến',
  'The routing table and longest prefix match': 'Bảng định tuyến và longest prefix match',
  'Every router keeps a **routing table**: a list of destination networks, each with a next hop and an outgoing interface. When a packet arrives, the router compares the destination IP with every entry and picks the **most specific match** — the longest prefix.':
    'Mỗi router giữ một **bảng định tuyến** (routing table): danh sách các mạng đích, mỗi mạng kèm chặng kế tiếp và interface đi ra. Khi packet đến, router so IP đích với từng mục và chọn **mục khớp cụ thể nhất** — tức prefix (tiền tố) dài nhất.',
  'If nothing matches, the **default route** `0.0.0.0/0` catches the packet and sends it toward the Internet. The default route is literally the least specific possible prefix — and the most useful.':
    'Nếu không mục nào khớp, **default route** (tuyến mặc định) `0.0.0.0/0` sẽ đón packet và gửi nó ra phía Internet. Tuyến mặc định đúng là prefix kém cụ thể nhất có thể — và cũng hữu ích nhất.',
  'Next hop': 'Chặng kế',
  'Interface': 'Interface',
  'Meaning': 'Ý nghĩa',
  'directly connected': 'nối trực tiếp',
  'LAN': 'LAN',
  'Local devices — no router needed': 'Thiết bị cục bộ — không cần router',
  'WAN': 'WAN',
  'A more specific route to a partner network': 'Tuyến cụ thể hơn tới mạng của đối tác',
  'Default route — everything else': 'Tuyến mặc định — mọi đích còn lại',
  'Destination 192.168.1.20 → matches /24 directly.': 'Đích 192.168.1.20 → khớp trực tiếp với /24.',
  'Destination 10.20.5.7 → /16 is more specific than /0, so use 10.0.0.2.': 'Đích 10.20.5.7 → /16 cụ thể hơn /0, nên dùng 10.0.0.2.',
  'Destination 93.184.216.34 → only /0 matches, so use the default route.': 'Đích 93.184.216.34 → chỉ /0 khớp, nên dùng tuyến mặc định.',
  'A routing table at the home router decides which interface a packet should leave from': 'Bảng định tuyến ở router gia đình quyết định packet nên rời đi qua interface nào',
  'longest prefix wins': 'prefix dài nhất thắng',
  'default route 0.0.0.0/0': 'tuyến mặc định 0.0.0.0/0',

  /* step 3 */
  'Hop by hop': 'Từng chặng một',
  'What changes at every hop?': 'Điều gì thay đổi ở mỗi chặng?',
  'As a packet crosses a router, two fields change in predictable ways. The **TTL** (Time To Live) is reduced by one at every router; if it reaches zero the packet is dropped and an ICMP “Time Exceeded” message is sent back. This stops lost packets circling forever.':
    'Khi packet đi qua một router, hai trường thay đổi theo cách đoán trước được. **TTL** (Time To Live — thời gian sống) giảm đi một ở mỗi router; nếu về 0, packet bị loại bỏ và một thông điệp ICMP “Time Exceeded” được gửi ngược lại. Nhờ vậy các packet bị lạc không quay vòng mãi mãi.',
  'The **IP addresses stay the same** from end to end, while the **MAC addresses are rewritten** for each link. Routers also choose a new **source port** when they perform NAT.':
    '**Địa chỉ IP giữ nguyên** từ đầu đến cuối, còn **địa chỉ MAC được viết lại** cho từng liên kết. Router cũng chọn một **port nguồn** mới khi thực hiện NAT.',
  'Field': 'Trường',
  'At each router': 'Ở mỗi router',
  'Why': 'Vì sao',
  'Source / destination IP': 'IP nguồn / đích',
  'Unchanged (except NAT)': 'Không đổi (trừ khi NAT)',
  'The endpoints are the same across the whole trip': 'Hai đầu cuối giữ nguyên suốt hành trình',
  'TTL': 'TTL',
  'Decremented by 1': 'Giảm đi 1',
  'Old packets are eventually discarded': 'Packet cũ rồi sẽ bị loại bỏ',
  'Source / destination MAC': 'MAC nguồn / đích',
  'Rewritten per link': 'Viết lại theo từng liên kết',
  'MAC addresses only matter on the local link': 'Địa chỉ MAC chỉ có ý nghĩa trên liên kết cục bộ',
  'Checksum': 'Checksum',
  'Recomputed': 'Tính lại',
  'The IP header changed, so the header check must be updated': 'Header IP đã đổi, nên phần kiểm tra header phải được cập nhật',
  'A packet loses one TTL at each router; MAC addresses change at each hop while IP addresses stay the same': 'Packet mất một TTL ở mỗi router; địa chỉ MAC đổi ở mỗi chặng còn địa chỉ IP giữ nguyên',
  'TTL 64 → 61': 'TTL 64 → 61',
  'TTL 64 · src 192.168.1.10': 'TTL 64 · src 192.168.1.10',
  'TTL 63 · NAT rewrites source IP': 'TTL 63 · NAT đổi IP nguồn',
  'TTL 62 · new MAC for next link': 'TTL 62 · MAC mới cho chặng sau',
  'TTL 61 · arrives intact': 'TTL 61 · đến nguyên vẹn',

  /* step 4 */
  'Routing protocols': 'Giao thức định tuyến',
  'How routers learn the routes: OSPF, BGP and friends': 'Router học các tuyến ra sao: OSPF, BGP và các giao thức khác',
  'Nobody types every route into every router by hand. Routers run **routing protocols** that exchange reachability information and automatically build the routing table.':
    'Không ai gõ tay từng tuyến vào từng router. Router chạy các **giao thức định tuyến** để trao đổi thông tin về việc tới được đâu và tự động dựng bảng định tuyến.',
  'Inside one organisation or ISP, **interior gateway protocols** such as **OSPF** and **EIGRP** find the shortest path through the network. Between independent networks — the “network of networks” — **BGP** (Border Gateway Protocol) exchanges which prefixes each network can reach. BGP is a protocol of policy and trust as much as of shortest paths.':
    'Bên trong một tổ chức hay một nhà mạng, các **giao thức định tuyến nội vùng** (interior gateway protocol) như **OSPF** và **EIGRP** tìm đường ngắn nhất qua mạng. Giữa các mạng độc lập — “mạng của các mạng” — **BGP** (Border Gateway Protocol) trao đổi xem mỗi mạng tới được những prefix nào. BGP là giao thức của chính sách và lòng tin không kém gì của đường ngắn nhất.',
  'Protocol': 'Giao thức',
  'Scope': 'Phạm vi',
  'Idea': 'Ý tưởng',
  'RIP': 'RIP',
  'Interior': 'Nội vùng',
  'Hop count, max 15 hops — simple and small': 'Đếm số chặng, tối đa 15 chặng — đơn giản, cho mạng nhỏ',
  'OSPF': 'OSPF',
  'Link-state: every router builds a map and runs Dijkstra': 'Link-state: mỗi router dựng bản đồ mạng và chạy thuật toán Dijkstra',
  'EIGRP': 'EIGRP',
  'Cisco’s advanced distance-vector protocol': 'Giao thức distance-vector nâng cao của Cisco',
  'BGP': 'BGP',
  'Exterior': 'Liên vùng',
  'Path-vector between autonomous systems, policy-driven': 'Path-vector giữa các hệ tự trị, vận hành theo chính sách',
  '**Autonomous System (AS):** a network under one administration with one routing policy — a university, an ISP, or a content provider. BGP connects ASes to each other.':
    '**Autonomous System (AS — hệ tự trị):** một mạng do một đơn vị quản lý, với một chính sách định tuyến — một trường đại học, một nhà mạng hay một nhà cung cấp nội dung. BGP nối các AS với nhau.',
  'Different routing protocols operate inside and between autonomous systems': 'Các giao thức định tuyến khác nhau hoạt động bên trong và giữa các hệ tự trị',
  'BGP path': 'tuyến BGP',
  'OSPF · interior routes': 'OSPF · tuyến nội vùng',
  'BGP between autonomous systems': 'BGP giữa các hệ tự trị',
  'path vector · policy': 'path vector · chính sách',

  /* step 5 */
  'When a link fails': 'Khi liên kết hỏng',
  'When a link fails: rerouting around trouble': 'Khi liên kết hỏng: đi vòng qua sự cố',
  'Networks are built with redundancy. When a link or router fails, neighbours notice within seconds, mark the route unusable, and advertise a different path. From then on packets take the detour — often without anyone noticing.':
    'Mạng được xây dựng có dự phòng. Khi một liên kết hay router hỏng, các router lân cận nhận ra trong vài giây, đánh dấu tuyến đó không dùng được và quảng bá một đường khác. Từ đó packet đi đường vòng — thường chẳng ai nhận ra.',
  'This is why the Internet keeps working when a cable is cut: there is rarely only one path. Tools like `traceroute` show you which routers a packet actually visited, and can reveal where the detour happened.':
    'Đó là lý do Internet vẫn chạy khi một sợi cáp bị đứt: hiếm khi chỉ có một đường đi. Các công cụ như `traceroute` cho bạn thấy packet thực sự đã đi qua những router nào, và có thể chỉ ra chỗ đi vòng.',
  'traceroute example.com': 'traceroute example.com',
  ' 1  192.168.1.1        1.2 ms   home router': ' 1  192.168.1.1        1.2 ms   router gia đình',
  ' 2  10.0.0.1           8.4 ms   ISP router': ' 2  10.0.0.1           8.4 ms   router nhà mạng',
  ' 3  203.0.113.9       14.1 ms   backbone router': ' 3  203.0.113.9       14.1 ms   router đường trục',
  ' 4  93.184.216.34     19.7 ms   destination reached': ' 4  93.184.216.34     19.7 ms   đã tới đích',
  '**Detour ahead:** the upper path is congested or down. The diamond diagram shows traffic shifting to the backup router with no change to the IP addresses.':
    '**Phía trước có đường vòng:** đường phía trên đang nghẽn hoặc bị hỏng. Sơ đồ hình thoi cho thấy lưu lượng chuyển sang router dự phòng mà địa chỉ IP không hề thay đổi.',
  'Packets take a backup path around a failed link between two routers': 'Packet đi đường dự phòng, vòng qua liên kết hỏng giữa hai router',
  'Laptop': 'Laptop',
  'Router A': 'Router A',
  'ingress': 'lối vào',
  'Router B': 'Router B',
  'link down': 'liên kết hỏng',
  'Router C': 'Router C',
  'backup path': 'đường dự phòng',
  'Router D': 'Router D',
  'egress': 'lối ra',
  'Server': 'Máy chủ',
  'rerouted': 'đã đổi đường',
  'link down ✕': 'liên kết hỏng ✕',
  'backup path ✓': 'đường dự phòng ✓',

  /* step 6 */
  'Recap': 'Tóm tắt',
  'Routing, wrapped up': 'Tổng kết định tuyến',
  'Routers connect networks and forward packets one hop at a time. Each lookup uses longest prefix match against the routing table, TTL ticks down at every hop, and routing protocols keep the table fresh so traffic can flow around failures.':
    'Router nối các mạng và chuyển tiếp packet từng chặng một. Mỗi lần tra bảng định tuyến đều dùng longest prefix match, TTL giảm dần ở mỗi chặng, và các giao thức định tuyến giữ cho bảng luôn mới để lưu lượng có thể đi vòng qua sự cố.',
  'You now know how packets follow the tables from router to router. But who fills in those tables, and how do they find the best route? Next we look over the shoulder of OSPF and BGP.':
    'Giờ bạn đã biết packet đi theo các bảng từ router này sang router khác thế nào. Nhưng ai điền các bảng đó, và chúng tìm ra tuyến tốt nhất bằng cách nào? Tiếp theo ta xem OSPF và BGP làm việc.',
  'A router forwards between networks using a routing table': 'Router chuyển tiếp giữa các mạng bằng bảng định tuyến',
  'Longest prefix match wins; 0.0.0.0/0 is the default route': 'Longest prefix match thắng; 0.0.0.0/0 là tuyến mặc định',
  'TTL decreases at each router; MAC addresses change each hop, IPs do not': 'TTL giảm ở mỗi router; địa chỉ MAC đổi ở mỗi chặng, IP thì không',
  'OSPF/EIGRP are interior protocols; BGP connects autonomous systems': 'OSPF/EIGRP là giao thức nội vùng; BGP nối các hệ tự trị',
  'Redundant paths let routers reroute around failures': 'Đường dự phòng giúp router đi vòng qua sự cố',
  'A packet completes its journey through the home router and backbone to the destination server': 'Packet hoàn tất hành trình qua router gia đình và đường trục tới máy chủ đích',
  'lookup · forward': 'tra · chuyển tiếp',
  'next hop': 'chặng kế',
  'delivered ✓': 'đã giao ✓'
};
