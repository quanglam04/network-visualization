/* Lesson 5 · ARP (src/data/lessons/addressing.js) */
export default {
  'ARP: Finding a MAC Address': 'ARP: tìm địa chỉ MAC',
  'Your laptop knows the next hop’s IP address — ARP turns it into a MAC address so the frame can be delivered.':
    'Laptop của bạn biết địa chỉ IP của chặng kế tiếp — ARP biến nó thành địa chỉ MAC để frame được chuyển tới nơi.',

  /* goals */
  'The problem ARP solves': 'Vấn đề mà ARP giải quyết',
  'The broadcast ARP request': 'ARP request gửi broadcast',
  'The unicast ARP reply': 'ARP reply gửi unicast',
  'How the ARP cache avoids repeat questions': 'ARP cache giúp tránh hỏi lặp lại ra sao',
  'Watch a full ARP exchange': 'Xem trọn một lượt trao đổi ARP',

  /* step 1 */
  'The missing MAC': 'Thiếu địa chỉ MAC',
  'I have the IP — but which MAC?': 'Có IP rồi — nhưng MAC nào?',
  'Suppose your laptop (`192.168.1.10`) wants to send a packet to the Internet. It compares the destination IP with its own subnet mask, sees it is **outside** the local network, and decides to hand the packet to its **default gateway**, `192.168.1.1`.':
    'Giả sử laptop của bạn (`192.168.1.10`) muốn gửi một packet (gói tin) ra Internet. Nó so IP đích với subnet mask (mặt nạ mạng con) của mình, thấy đích nằm **ngoài** mạng cục bộ, nên quyết định giao packet cho **default gateway** (cổng mặc định), `192.168.1.1`.',
  'IP tells the laptop *where* to send the packet. But Ethernet needs a **destination MAC address** to build the frame. The laptop knows the router’s IP — and nothing else.':
    'IP cho laptop biết gửi packet *tới đâu*. Nhưng Ethernet cần một **địa chỉ MAC đích** để dựng frame (khung). Laptop biết IP của router (bộ định tuyến) — và không biết gì thêm.',
  '**The gap:** IP addresses are logical and global; Ethernet needs a hardware address that is local to the link. **ARP** (Address Resolution Protocol) bridges the two.':
    '**Khoảng trống:** địa chỉ IP mang tính logic và toàn cục; Ethernet cần một địa chỉ phần cứng chỉ có nghĩa trên liên kết. **ARP** (Address Resolution Protocol — giao thức phân giải địa chỉ) nối hai thứ đó lại.',
  'The laptop needs to reach the router at 192.168.1.1 but does not know its MAC address': 'Laptop cần tới router ở 192.168.1.1 nhưng không biết địa chỉ MAC của nó',
  'Laptop': 'Laptop',
  'Switch': 'Switch',
  'floods broadcasts': 'phát tràn broadcast',
  'Printer': 'Máy in',
  'Router': 'Router',
  'dst IP 192.168.1.1': 'IP đích 192.168.1.1',
  'MAC = ???': 'MAC = ???',

  /* step 2 */
  'ARP request': 'ARP request',
  'The ARP request: shouting to the whole link': 'ARP request: hô to cho cả liên kết',
  'The laptop broadcasts an **ARP request**: “Who has `192.168.1.1`? Tell `192.168.1.10`.” It puts the Ethernet **broadcast address** `FF:FF:FF:FF:FF:FF` on the frame, so the switch floods it to every device on the LAN.':
    'Laptop broadcast (quảng bá) một **ARP request** (yêu cầu ARP): “Ai có `192.168.1.1`? Báo cho `192.168.1.10`.” Nó ghi **địa chỉ broadcast** Ethernet `FF:FF:FF:FF:FF:FF` lên frame, nên switch (bộ chuyển mạch) phát tràn frame tới mọi thiết bị trong LAN.',
  'Every host receives the request. Only the device whose IP matches answers; the others quietly discard it. (The sender’s own MAC is included so the reply can be sent directly back.)':
    'Mọi host (máy đầu cuối) đều nhận được request. Chỉ thiết bị có IP trùng khớp mới trả lời; các thiết bị khác lặng lẽ bỏ qua. (MAC của chính bên gửi được kèm theo để câu trả lời có thể gửi thẳng về.)',
  'Who has 192.168.1.1?  Tell 192.168.1.10': 'Who has 192.168.1.1?  Tell 192.168.1.10',
  'Ethernet dst:  FF:FF:FF:FF:FF:FF   ← broadcast': 'Ethernet dst:  FF:FF:FF:FF:FF:FF   ← broadcast',
  'Ethernet src:  3A:1B:4C:5D:6E:7F   ← laptop': 'Ethernet src:  3A:1B:4C:5D:6E:7F   ← laptop',
  'An ARP request from the laptop is flooded by the switch to the printer and the router': 'ARP request từ laptop được switch phát tràn tới máy in và router',
  'Who has .1?': 'Ai có .1?',
  'flood to every port': 'phát tràn ra mọi port',

  /* step 3 */
  'ARP reply': 'ARP reply',
  'The ARP reply: a quiet, direct answer': 'ARP reply: câu trả lời trực tiếp, lặng lẽ',
  'The router recognises its own IP address and sends an **ARP reply** directly back to the laptop. Because the request told it the laptop’s MAC, this reply is **unicast** — the switch sends it out of one port only.':
    'Router nhận ra địa chỉ IP của chính mình và gửi một **ARP reply** (phản hồi ARP) thẳng về laptop. Vì request đã cho nó biết MAC của laptop, phản hồi này là **unicast** (gửi đơn hướng) — switch chỉ gửi nó ra một port (cổng).',
  'The reply carries the router’s MAC address. Now the laptop can build the Ethernet frame: destination IP is still the remote server, but destination MAC is the gateway.':
    'Phản hồi mang địa chỉ MAC của router. Giờ laptop đã dựng được frame Ethernet: IP đích vẫn là máy chủ ở xa, nhưng MAC đích là gateway.',
  '192.168.1.1 is at 9C:3D:5E:21:0B:44': '192.168.1.1 is at 9C:3D:5E:21:0B:44',
  'Ethernet dst:  3A:1B:4C:5D:6E:7F   ← laptop (unicast)': 'Ethernet dst:  3A:1B:4C:5D:6E:7F   ← laptop (unicast)',
  'Ethernet src:  9C:3D:5E:21:0B:44   ← router': 'Ethernet src:  9C:3D:5E:21:0B:44   ← router',
  '**Request = broadcast, reply = unicast.** That pattern keeps ARP lightweight: only the device that owns the address answers.':
    '**Request = broadcast, reply = unicast.** Khuôn mẫu này giữ cho ARP gọn nhẹ: chỉ thiết bị sở hữu địa chỉ mới trả lời.',
  'The router sends a unicast ARP reply back through the switch to the laptop': 'Router gửi ARP reply unicast qua switch về laptop',
  'it’s me · 9C:3D:…': 'là tôi · 9C:3D:…',
  '192.168.1.1 is at 9C:3D:…0B:44': '192.168.1.1 ở 9C:3D:…0B:44',
  'ignores the request': 'bỏ qua request',

  /* step 4 */
  'The ARP cache': 'ARP cache',
  'The ARP cache: remembering the answer': 'ARP cache: ghi nhớ câu trả lời',
  'Broadcasting for every frame would be wasteful, so each host keeps an **ARP cache** — a small table mapping IP addresses to MAC addresses. Entries are learned from requests and replies, and they expire after a few minutes so stale hardware changes get refreshed.':
    'Broadcast cho từng frame thì quá lãng phí, nên mỗi host giữ một **ARP cache** (bộ nhớ đệm ARP) — bảng nhỏ ánh xạ địa chỉ IP sang địa chỉ MAC. Các mục được học từ request và reply, và hết hạn sau vài phút để những thay đổi phần cứng cũ được làm mới.',
  'Before sending, a host checks its cache. A hit means the frame can leave immediately. A miss triggers an ARP request. You can inspect the cache yourself with `arp -a` on Windows, macOS or Linux.':
    'Trước khi gửi, host kiểm tra cache. Nếu có (hit), frame được đi ngay. Nếu không có (miss), một ARP request sẽ được gửi. Bạn có thể tự xem cache bằng lệnh `arp -a` trên Windows, macOS hoặc Linux.',
  'arp -a': 'arp -a',
  'Interface: 192.168.1.10': 'Interface: 192.168.1.10',
  '  192.168.1.1     9c-3d-5e-21-0b-44   dynamic': '  192.168.1.1     9c-3d-5e-21-0b-44   dynamic',
  '  192.168.1.12    40-8d-5c-1a-77-e2   dynamic': '  192.168.1.12    40-8d-5c-1a-77-e2   dynamic',
  'State': 'Trạng thái',
  'What happens': 'Điều gì xảy ra',
  'Cache hit': 'Cache hit (có sẵn)',
  'Use the stored MAC immediately': 'Dùng ngay MAC đã lưu',
  'Cache miss': 'Cache miss (chưa có)',
  'Broadcast an ARP request and wait': 'Broadcast một ARP request rồi chờ',
  'Entry expires': 'Mục hết hạn',
  'Next use triggers a fresh ARP exchange': 'Lần dùng sau sẽ kích hoạt một lượt trao đổi ARP mới',
  'The laptop now remembers the router’s MAC address in its ARP cache and sends the frame': 'Laptop giờ đã nhớ địa chỉ MAC của router trong ARP cache và gửi frame đi',
  'frame → gateway': 'frame → gateway',
  'ARP cache: .1 → 9C:3D:5E:…': 'ARP cache: .1 → 9C:3D:5E:…',
  'next hop reached': 'đã tới chặng kế',

  /* step 5 */
  'Recap': 'Tóm tắt',
  'ARP from start to finish': 'ARP từ đầu đến cuối',
  'ARP resolves an IP address on the local link into a MAC address. One broadcast question, one unicast answer, then the mapping is cached for next time.':
    'ARP phân giải một địa chỉ IP trên liên kết cục bộ thành địa chỉ MAC. Một câu hỏi broadcast, một câu trả lời unicast, rồi ánh xạ được lưu vào cache cho lần sau.',
  'If ARP comes back empty, the host cannot build the frame — which is why a wrong subnet mask or a missing gateway shows up as “destination host unreachable” even when the cable is fine.':
    'Nếu ARP không nhận được câu trả lời, host không thể dựng frame — đó là lý do một subnet mask sai hay thiếu gateway sẽ hiện ra thành lỗi “destination host unreachable” dù cáp vẫn ổn.',
  'ARP maps a local IPv4 address to a MAC address': 'ARP ánh xạ một địa chỉ IPv4 cục bộ sang địa chỉ MAC',
  'The request is broadcast to FF:FF:FF:FF:FF:FF': 'Request được broadcast tới FF:FF:FF:FF:FF:FF',
  'The reply is unicast back to the requester': 'Reply được gửi unicast về bên hỏi',
  'Hosts cache IP → MAC mappings and expire them': 'Host lưu ánh xạ IP → MAC vào cache và cho chúng hết hạn',
  'ARP works only within one local network; a router answers for remote destinations': 'ARP chỉ hoạt động trong một mạng cục bộ; router trả lời thay cho các đích ở xa',
  'ARP EXCHANGE · LAPTOP ↔ ROUTER': 'TRAO ĐỔI ARP · LAPTOP ↔ ROUTER',
  'Sequence diagram of an ARP request and reply between a laptop and its gateway': 'Sơ đồ tuần tự của ARP request và reply giữa laptop và gateway của nó',
  'Who has 192.168.1.1?': 'Ai có 192.168.1.1?',
  'ARP request · broadcast to FF:FF:FF:FF:FF:FF': 'ARP request · broadcast tới FF:FF:FF:FF:FF:FF',
  'ARP reply · unicast to the laptop': 'ARP reply · unicast tới laptop',
  'ARP cache hit — no more questions': 'ARP cache hit — không cần hỏi nữa',
  'One broadcast question, one quiet answer — then the laptop remembers.': 'Một câu hỏi broadcast, một câu trả lời lặng lẽ — rồi laptop ghi nhớ.'
};
