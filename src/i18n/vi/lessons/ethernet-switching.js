/* Lesson 4 · Ethernet & Switching (src/data/lessons/addressing.js) */
export default {
  'Ethernet & Switching': 'Ethernet & chuyển mạch',
  'How devices on the same local link address frames, share the wire, and why switches replaced hubs.':
    'Các thiết bị trên cùng một liên kết cục bộ đánh địa chỉ frame và dùng chung đường truyền ra sao, và vì sao switch đã thay thế hub.',

  /* goals */
  'Why Ethernet is the language of local links': 'Vì sao Ethernet là ngôn ngữ của các liên kết cục bộ',
  'What a MAC address identifies': 'Địa chỉ MAC dùng để nhận diện cái gì',
  'How a switch learns and forwards frames': 'Switch học và chuyển tiếp frame ra sao',
  'Why switches beat hubs and collisions': 'Vì sao switch thắng hub và xung đột',
  'Broadcast domains and VLANs': 'Miền broadcast và VLAN',

  /* step 1 */
  'One link, many devices': 'Một liên kết, nhiều thiết bị',
  'Ethernet: the shared local link': 'Ethernet: liên kết cục bộ dùng chung',
  '**Ethernet** is the family of rules that almost every wired local network uses. It defines the shape of the plugs and cables, how a **frame** is formatted, and how devices take turns putting frames onto the wire.':
    '**Ethernet** là họ quy tắc mà gần như mọi mạng cục bộ có dây đều dùng. Nó quy định hình dạng đầu cắm và cáp, cách định dạng một **frame** (khung), và cách các thiết bị lần lượt đưa frame lên đường truyền.',
  'A modern Ethernet link is a **switched** network: each device plugs into its own port on a switch, and the switch carries frames between ports. The devices form one local network — called a LAN — and can talk directly without a router.':
    'Một liên kết Ethernet hiện đại là mạng **chuyển mạch**: mỗi thiết bị cắm vào một port (cổng) riêng trên switch (bộ chuyển mạch), và switch chuyển frame giữa các port. Các thiết bị tạo thành một mạng cục bộ — gọi là LAN — và có thể nói chuyện trực tiếp mà không cần router (bộ định tuyến).',
  '**Insight.** Ethernet is a Layer 2 (data-link) technology. It moves frames across *one* local link — it has no idea how to reach another city, or even another subnet.':
    '**Ý chính.** Ethernet là công nghệ tầng 2 (data link). Nó chuyển frame qua *một* liên kết cục bộ — nó không hề biết cách tới một thành phố khác, thậm chí cả một subnet (mạng con) khác.',
  'PC A sends a frame through a switch to PC B while the printer is also attached': 'PC A gửi một frame qua switch tới PC B, trong khi máy in cũng đang được nối vào',
  'PC A': 'PC A',
  'Switch': 'Switch',
  'Layer 2': 'Tầng 2',
  'PC B': 'PC B',
  'Printer': 'Máy in',
  'frame': 'frame',

  /* step 2 */
  'MAC addresses': 'Địa chỉ MAC',
  'MAC addresses: names for the network card': 'Địa chỉ MAC: tên của card mạng',
  'Every Ethernet network interface has a **MAC address** — a 48-bit identifier written as six pairs of hexadecimal digits, like `3A:1B:4C:5D:6E:7F`. It is burned in at the factory and travels with the hardware.':
    'Mỗi giao diện mạng Ethernet có một **địa chỉ MAC** — mã định danh 48 bit, viết thành sáu cặp chữ số thập lục phân, ví dụ `3A:1B:4C:5D:6E:7F`. Nó được ghi sẵn từ nhà máy và đi theo phần cứng.',
  'A MAC address is a **local** name. It only has to be unique on the link where the frame travels. When a frame crosses a router into another network, the old MAC addresses are stripped off and new ones are written for the next hop.':
    'Địa chỉ MAC là một cái tên **cục bộ**. Nó chỉ cần là duy nhất trên liên kết mà frame đi qua. Khi frame vượt qua router sang mạng khác, các địa chỉ MAC cũ bị gỡ bỏ và địa chỉ mới được ghi vào cho chặng kế tiếp.',
  '48 bits': '48 bit',
  'Six bytes, written as six hex pairs: 3A:1B:4C:5D:6E:7F.': 'Sáu byte, viết thành sáu cặp hex: 3A:1B:4C:5D:6E:7F.',
  'OUI': 'OUI',
  'The first three bytes identify the manufacturer (the Organizationally Unique Identifier).': 'Ba byte đầu nhận diện nhà sản xuất (Organizationally Unique Identifier — mã tổ chức duy nhất).',
  'Broadcast': 'Broadcast',
  'FF:FF:FF:FF:FF:FF reaches every device on the local link.': 'FF:FF:FF:FF:FF:FF tới được mọi thiết bị trên liên kết cục bộ.',
  '3A : 1B : 4C : 5D : 6E : 7F': '3A : 1B : 4C : 5D : 6E : 7F',
  'vendor prefix (OUI) ····· device serial number': 'tiền tố hãng (OUI) ····· số sê-ri thiết bị',
  'Each device on the LAN is labelled with its MAC address': 'Mỗi thiết bị trong LAN được gắn nhãn bằng địa chỉ MAC của nó',
  'dst = 7C:2D:…': 'dst = 7C:2D:…',
  'MAC 3A:1B:4C:5D:6E:7F': 'MAC 3A:1B:4C:5D:6E:7F',
  'MAC 7C:2D:8E:11:A4:C0': 'MAC 7C:2D:8E:11:A4:C0',
  'MAC 9F:04:6A:33:D2:18': 'MAC 9F:04:6A:33:D2:18',

  /* step 3 */
  'Learning & forwarding': 'Học & chuyển tiếp',
  'How a switch learns where everyone lives': 'Switch học xem mỗi thiết bị ở đâu',
  'A switch starts with an empty **MAC address table**. Whenever a frame arrives, it reads the **source MAC** and remembers which port it came from. Then it looks up the **destination MAC** to decide where to send the frame.':
    'Switch bắt đầu với một **bảng địa chỉ MAC** trống. Mỗi khi có frame đến, nó đọc **MAC nguồn** và ghi nhớ frame đến từ port nào. Sau đó nó tra **MAC đích** để quyết định gửi frame đi đâu.',
  'If the destination is already in the table, the switch forwards the frame out of just that one port — a **unicast**. If the destination is unknown, it **floods** the frame out of every other port and waits for a reply to learn the answer.':
    'Nếu đích đã có trong bảng, switch chỉ chuyển tiếp frame ra đúng một port đó — gọi là **unicast** (gửi đơn hướng). Nếu chưa biết đích, nó **flood** (phát tràn) frame ra mọi port còn lại và chờ phản hồi để biết câu trả lời.',
  'Destination MAC': 'MAC đích',
  'Port': 'Port',
  'Learned from': 'Học được từ',
  '3A:1B:4C:5D:6E:7F': '3A:1B:4C:5D:6E:7F',
  'Frame from PC A': 'Frame từ PC A',
  '7C:2D:8E:11:A4:C0': '7C:2D:8E:11:A4:C0',
  'Frame from PC B': 'Frame từ PC B',
  '9F:04:6A:33:D2:18': '9F:04:6A:33:D2:18',
  'Frame from Printer': 'Frame từ máy in',
  'Frame from PC A arrives on port 1 — record PC A → port 1.': 'Frame từ PC A đến ở port 1 — ghi lại PC A → port 1.',
  'Look up destination 7C:2D:… — it is on port 2.': 'Tra đích 7C:2D:… — nó nằm ở port 2.',
  'Forward only out of port 2. The printer never sees the frame.': 'Chỉ chuyển tiếp ra port 2. Máy in không hề thấy frame đó.',
  'A switch forwards a unicast frame from PC A only to PC B': 'Switch chuyển tiếp một frame unicast từ PC A chỉ tới PC B',
  'dst 7C:2D:…': 'dst 7C:2D:…',
  'PC B → port 2 ✓': 'PC B → port 2 ✓',
  'not involved': 'không liên quan',

  /* step 4 */
  'Hubs vs switches': 'Hub và switch',
  'Collisions: why switches replaced hubs': 'Xung đột: vì sao switch thay thế hub',
  'Before switches, devices shared a **hub** — a simple repeater that copied every incoming signal out of every other port. All ports formed one **collision domain**, so if two devices transmitted at once their signals collided and both had to back off and retry.':
    'Trước khi có switch, các thiết bị dùng chung một **hub** — bộ lặp đơn giản sao chép mọi tín hiệu đến ra tất cả các port còn lại. Mọi port tạo thành một **miền xung đột** (collision domain), nên nếu hai thiết bị truyền cùng lúc, tín hiệu của chúng va nhau và cả hai phải lùi lại rồi thử lại.',
  'A switch gives every port its own collision domain and forwards only where the frame needs to go. Devices can transmit at full speed simultaneously, which is why modern Ethernet is **full-duplex** and collision detection is a thing of the past.':
    'Switch cho mỗi port một miền xung đột riêng và chỉ chuyển tiếp tới nơi frame cần đến. Các thiết bị có thể cùng lúc truyền hết tốc độ, vì vậy Ethernet hiện đại là **full-duplex** (song công toàn phần) và việc phát hiện xung đột đã thành chuyện quá khứ.',
  'Hub · Layer 1': 'Hub · Tầng 1',
  'Repeats bits to every port': 'Lặp lại bit ra mọi port',
  'One collision domain': 'Một miền xung đột',
  'Half-duplex: devices take turns': 'Half-duplex: các thiết bị lần lượt truyền',
  'Wastes bandwidth on every link': 'Lãng phí băng thông trên mọi liên kết',
  'Switch · Layer 2': 'Switch · Tầng 2',
  'Forwards frames by MAC address': 'Chuyển tiếp frame theo địa chỉ MAC',
  'One collision domain per port': 'Mỗi port một miền xung đột',
  'Full-duplex on every link': 'Full-duplex trên mọi liên kết',
  'Learns and filters traffic': 'Học và lọc lưu lượng',
  'A hub repeats a transmission to every device, causing a collision': 'Hub lặp lại một lượt truyền tới mọi thiết bị, gây ra xung đột',
  'transmitting': 'đang truyền',
  'Hub': 'Hub',
  'one collision domain': 'một miền xung đột',
  'receives everything': 'nhận mọi thứ',
  'collision ✕': 'xung đột ✕',
  'CSMA/CD · back off & retry': 'CSMA/CD · lùi & thử lại',

  /* step 5 */
  'Broadcast domains & VLANs': 'Miền broadcast & VLAN',
  'A switch forwards unknown and broadcast frames everywhere within its **broadcast domain**. That is fine for a small office, but hundreds of devices flooding each other becomes noise. A router (or a Layer 3 switch) is needed to separate broadcast domains.':
    'Switch chuyển tiếp frame có đích chưa biết và frame broadcast (quảng bá) tới khắp nơi trong **miền broadcast** của nó. Với văn phòng nhỏ thì không sao, nhưng hàng trăm thiết bị phát tràn cho nhau sẽ thành nhiễu. Cần một router (hoặc switch tầng 3) để tách các miền broadcast.',
  '**VLANs** let one physical switch pretend to be several separate switches. Ports are assigned to a VLAN, frames never cross between VLANs on their own, and a router can forward between them when needed. It is segmentation without buying more hardware.':
    '**VLAN** cho phép một switch vật lý đóng vai nhiều switch tách biệt. Các port được gán vào một VLAN, frame không bao giờ tự đi từ VLAN này sang VLAN khác, và router có thể chuyển tiếp giữa chúng khi cần. Đó là phân đoạn mạng mà không phải mua thêm phần cứng.',
  '**Watch out:** a broadcast stays inside its VLAN. Devices in different VLANs can only talk through a router or Layer 3 switch.':
    '**Lưu ý:** một broadcast chỉ ở trong VLAN của nó. Thiết bị ở các VLAN khác nhau chỉ nói chuyện được qua router hoặc switch tầng 3.',
  'VLAN 10 — Sales: ports 1–8, subnet 192.168.10.0/24': 'VLAN 10 — Kinh doanh: port 1–8, subnet 192.168.10.0/24',
  'VLAN 20 — Engineering: ports 9–16, subnet 192.168.20.0/24': 'VLAN 20 — Kỹ thuật: port 9–16, subnet 192.168.20.0/24',
  'A router routes between the two subnets — and separates their broadcast domains.': 'Router định tuyến giữa hai subnet — và tách miền broadcast của chúng.',
  'A PC in VLAN 10 reaches a PC in VLAN 20 only by passing through a router': 'Một PC ở VLAN 10 chỉ tới được PC ở VLAN 20 bằng cách đi qua router',
  'Sales PC': 'PC kinh doanh',
  'VLAN 10 · .10.5': 'VLAN 10 · .10.5',
  'Switch 1': 'Switch 1',
  'VLAN 10 access': 'truy cập VLAN 10',
  'Router': 'Router',
  'inter-VLAN routing': 'định tuyến liên VLAN',
  'Switch 2': 'Switch 2',
  'VLAN 20 access': 'truy cập VLAN 20',
  'Eng PC': 'PC kỹ thuật',
  'VLAN 20 · .20.8': 'VLAN 20 · .20.8',
  'to VLAN 20': 'tới VLAN 20',
  'VLAN 10 · Sales': 'VLAN 10 · Kinh doanh',
  'routes between VLANs': 'định tuyến giữa VLAN',
  'VLAN 20 · Eng': 'VLAN 20 · Kỹ thuật',

  /* step 6 */
  'Recap': 'Tóm tắt',
  'Ethernet and switching, wrapped up': 'Tổng kết Ethernet và chuyển mạch',
  'Ethernet moves frames across one local link. MAC addresses identify interfaces locally, switches learn which port leads to which MAC, and VLANs slice one switch into separate broadcast domains.':
    'Ethernet chuyển frame qua một liên kết cục bộ. Địa chỉ MAC nhận diện các giao diện trong phạm vi cục bộ, switch học port nào dẫn tới MAC nào, còn VLAN chia một switch thành nhiều miền broadcast tách biệt.',
  'Next question: a host knows its destination’s IP address — but how does it learn the MAC address to put on the frame? That is ARP.':
    'Câu hỏi tiếp theo: một host (máy đầu cuối) biết địa chỉ IP của đích — nhưng làm sao nó biết địa chỉ MAC để ghi lên frame? Đó là việc của ARP.',
  'Ethernet is a Layer 2 protocol for one local link': 'Ethernet là giao thức tầng 2 cho một liên kết cục bộ',
  'MAC addresses are 48-bit local identifiers; FF:FF:FF:FF:FF:FF is broadcast': 'Địa chỉ MAC là mã định danh cục bộ 48 bit; FF:FF:FF:FF:FF:FF là broadcast',
  'Switches learn source MACs and forward by destination MAC': 'Switch học MAC nguồn và chuyển tiếp theo MAC đích',
  'A hub shares one collision domain; each switch port is its own': 'Hub dùng chung một miền xung đột; mỗi port của switch là một miền riêng',
  'VLANs separate broadcast domains on the same hardware': 'VLAN tách các miền broadcast trên cùng phần cứng',
  'PC A sends a frame to PC B through the switch while the printer stays quiet': 'PC A gửi frame tới PC B qua switch, trong khi máy in vẫn im lặng',
  'unicast frame': 'frame unicast',
  'learn · look up · forward': 'học · tra · chuyển tiếp'
};
