/* Lesson 1 · What Is a Network? (src/data/lessons/foundations.js) */
export default {
  'What Is a Network?': 'Mạng là gì?',
  'Two or more devices sharing a way to exchange data — and the rules that keep the conversation orderly.':
    'Hai hay nhiều thiết bị cùng chia sẻ một cách trao đổi dữ liệu — và những quy tắc giữ cho cuộc trò chuyện có trật tự.',

  /* goals */
  'What a network is for': 'Mạng dùng để làm gì',
  'Nodes, links and packets': 'Node, liên kết và packet',
  'The network edge vs. the network core': 'Rìa mạng và lõi mạng',
  'Why protocols and layers matter': 'Vì sao giao thức và các tầng quan trọng',
  'The map of this course': 'Bản đồ của khóa học',

  /* step 1 */
  'Meet the network': 'Làm quen với mạng',
  'A **computer network** is a set of devices — phones, laptops, servers, printers — connected so they can exchange data. The moment two of them can send a message and understand the reply, you have a network.':
    '**Mạng máy tính** là một tập hợp thiết bị — điện thoại, laptop, máy chủ, máy in — được kết nối để trao đổi dữ liệu với nhau. Ngay khi hai thiết bị gửi được một thông điệp và hiểu được câu trả lời, bạn đã có một mạng.',
  'The Internet is not one giant network; it is millions of smaller networks glued together. In this course you will follow data across all of them, one layer at a time.':
    'Internet không phải là một mạng khổng lồ duy nhất; đó là hàng triệu mạng nhỏ hơn gắn kết với nhau. Trong khóa học này, bạn sẽ theo chân dữ liệu đi qua tất cả các mạng đó, từng tầng một.',
  '**Insight.** Every video call, web page and chat message is just data broken into small pieces and passed from device to device.':
    '**Ý chính.** Mọi cuộc gọi video, trang web hay tin nhắn chat đều chỉ là dữ liệu được chia thành những mảnh nhỏ và chuyền từ thiết bị này sang thiết bị khác.',
  'A laptop talks to a web server through a switch, a router and the internet': 'Một laptop trò chuyện với máy chủ web qua một switch, một router và Internet',
  'Your laptop': 'Laptop của bạn',
  'Switch': 'Switch',
  'home LAN': 'LAN gia đình',
  'Router': 'Router',
  'default gateway': 'gateway mặc định',
  'Internet': 'Internet',
  'many networks': 'nhiều mạng',
  'Web server': 'Máy chủ web',
  'GET /': 'GET /',
  '200 OK': '200 OK',

  /* step 2 */
  'Nodes, links & packets': 'Node, liên kết & packet',
  'Devices on a network are called **nodes** — hosts that send and receive data, and network devices that pass it along. The physical paths between them are **links**: copper cables, fibre strands or radio waves.':
    'Các thiết bị trong mạng được gọi là **node** (nút mạng) — gồm các host (máy đầu cuối) gửi và nhận dữ liệu, và các thiết bị mạng chuyển tiếp dữ liệu đi. Đường truyền vật lý giữa chúng là các **liên kết**: cáp đồng, sợi quang hoặc sóng vô tuyến.',
  'We rarely send a whole file in one piece. It is chopped into small **packets**, each carrying a little data plus an address. Links carry packets one after another, which is why two devices can share the same cable.':
    'Hiếm khi ta gửi nguyên một tệp trong một lần. Tệp được cắt thành những **packet** (gói tin) nhỏ, mỗi packet mang một ít dữ liệu kèm một địa chỉ. Liên kết chở các packet nối đuôi nhau, nhờ vậy hai thiết bị có thể dùng chung một sợi cáp.',
  'Node': 'Node',
  'Any device on the network — a laptop, printer, switch or server.': 'Bất kỳ thiết bị nào trong mạng — laptop, máy in, switch (bộ chuyển mạch) hay máy chủ.',
  'Link': 'Liên kết',
  'The connection between two nodes: wired or wireless.': 'Kết nối giữa hai node: có dây hoặc không dây.',
  'Packet': 'Packet',
  'A small, self-contained chunk of data with an address attached.': 'Một mẩu dữ liệu nhỏ, độc lập, có gắn kèm địa chỉ.',
  'Packets travel from the laptop to the server and replies come back': 'Packet đi từ laptop tới máy chủ và các phản hồi quay về',
  'packet': 'packet',
  'ACK': 'ACK',

  /* step 3 */
  'The network edge': 'Rìa mạng',
  'The network edge and the core': 'Rìa mạng và lõi mạng',
  'Network people split the picture in two. The **edge** is where the users and applications live: your laptop, phone, smart TV and the servers hosting websites. These are the **end systems** — they create and consume the data.':
    'Dân mạng chia bức tranh làm hai. **Rìa** là nơi người dùng và ứng dụng sinh sống: laptop, điện thoại, smart TV của bạn và các máy chủ lưu trữ website. Đó là các **hệ thống đầu cuối** — chúng tạo ra và tiêu thụ dữ liệu.',
  'The **core** is the mesh of routers and high-speed links in between. Its job is not to understand your photos or emails, only to move packets quickly from one edge to another.':
    '**Lõi** là mạng lưới router (bộ định tuyến) và các liên kết tốc độ cao nằm ở giữa. Việc của nó không phải là hiểu ảnh hay email của bạn, mà chỉ là chuyển packet thật nhanh từ rìa này sang rìa kia.',
  'Edge': 'Rìa',
  'Laptops, phones, servers': 'Laptop, điện thoại, máy chủ',
  'Run applications': 'Chạy ứng dụng',
  'Create and consume data': 'Tạo ra và tiêu thụ dữ liệu',
  'Core': 'Lõi',
  'Routers and high-capacity links': 'Router và liên kết dung lượng cao',
  'Forward packets': 'Chuyển tiếp packet',
  'No interest in the payload': 'Không quan tâm đến payload (phần dữ liệu mang theo)',
  'The laptop, switch and server at the edge, connected through the core': 'Laptop, switch và máy chủ ở rìa, được nối với nhau qua lõi',
  'edge · end system': 'rìa · đầu cuối',

  /* step 4 */
  'The network core': 'Lõi mạng',
  'Inside the core: forwarding': 'Bên trong lõi: chuyển tiếp',
  'A packet does not fly straight from your laptop to a server. It hops from router to router, and each router makes one local decision: **which link should this packet leave on next?**':
    'Packet không bay thẳng từ laptop của bạn tới máy chủ. Nó nhảy từ router này sang router khác, và mỗi router chỉ đưa ra một quyết định cục bộ: **packet này nên rời đi trên liên kết nào tiếp theo?**',
  'The orange cables here are drawn as a single line, but in reality the core is a dense web of paths. If one link fails, routers can send packets around it — often without anyone noticing.':
    'Các sợi cáp màu cam ở đây được vẽ thành một đường duy nhất, nhưng thực tế lõi là một mạng lưới đường đi dày đặc. Nếu một liên kết hỏng, router có thể gửi packet đi vòng qua nó — thường chẳng ai nhận ra.',
  '**A useful mental model:** the edge creates the mail; the core is the postal system that moves it.':
    '**Một cách hình dung hữu ích:** rìa tạo ra thư; lõi là hệ thống bưu điện chuyển thư đi.',
  'The router and internet cloud form the core that forwards packets between edge devices': 'Router và đám mây Internet tạo thành lõi, chuyển tiếp packet giữa các thiết bị ở rìa',
  'forwards packets': 'chuyển tiếp packet',
  'network of networks': 'mạng của các mạng',

  /* step 5 */
  'Protocols & layers': 'Giao thức & các tầng',
  'Protocols: the rules of the road': 'Giao thức: luật đi đường',
  'If every vendor invented its own format, nothing would work together. A **protocol** is an agreed set of rules for a conversation: who speaks first, how messages are formatted, and what a reply means.':
    'Nếu mỗi nhà sản xuất tự nghĩ ra định dạng riêng thì chẳng thứ gì làm việc được với nhau. **Giao thức** là bộ quy tắc được thống nhất cho một cuộc trò chuyện: ai nói trước, thông điệp được định dạng ra sao, và một câu trả lời có nghĩa là gì.',
  'A single packet uses several protocols at once, stacked in **layers**. Ethernet moves frames across one link, IP moves packets between networks, TCP looks after the conversation, and HTTP carries the web request itself.':
    'Một packet dùng nhiều giao thức cùng lúc, xếp chồng thành các **tầng**. Ethernet chuyển frame (khung) qua một liên kết, IP chuyển packet giữa các mạng, TCP lo cho cuộc trò chuyện, còn HTTP mang chính yêu cầu web.',
  'Ethernet — frames on the local link, addressed by MAC': 'Ethernet — frame trên liên kết cục bộ, định địa chỉ bằng MAC',
  'IP — packets between networks, addressed by IP': 'IP — packet giữa các mạng, định địa chỉ bằng IP',
  'TCP / UDP — which program, and how reliably': 'TCP / UDP — chương trình nào, và tin cậy đến đâu',
  'HTTP, DNS, TLS — what the application actually wants': 'HTTP, DNS, TLS — điều ứng dụng thực sự muốn',
  'Protocols at different layers cooperate along the path from laptop to server': 'Các giao thức ở những tầng khác nhau phối hợp trên đường từ laptop tới máy chủ',
  'Ethernet · frames': 'Ethernet · frame',
  'IP · routing': 'IP · định tuyến',
  'HTTP · TLS': 'HTTP · TLS',

  /* step 6 */
  'Your course map': 'Bản đồ khóa học',
  'Your map of the course': 'Bản đồ khóa học của bạn',
  'You now have the big picture: devices at the edge, a forwarding core, packets as the unit of travel, and layers of protocols working together.':
    'Giờ bạn đã có bức tranh tổng thể: thiết bị ở rìa, một lõi làm nhiệm vụ chuyển tiếp, packet là đơn vị di chuyển, và các tầng giao thức cùng phối hợp.',
  'Next you will build the stack from the bottom up — link layer, network layer, transport layer and applications — before putting it all together in a single web request.':
    'Tiếp theo, bạn sẽ dựng các tầng từ dưới lên — tầng link, tầng network, tầng transport và ứng dụng — trước khi ghép tất cả lại trong một yêu cầu web duy nhất.',
  'Foundations — what a network is and how layered models work': 'Nền tảng — mạng là gì và mô hình phân tầng hoạt động ra sao',
  'Link layer — Ethernet, switches, MAC addresses, ARP and Wi-Fi':
    'Tầng Link — Ethernet, switch, địa chỉ MAC, ARP và Wi-Fi',
  'Network layer — IP addresses, DHCP, routing and ICMP':
    'Tầng Network — địa chỉ IP, DHCP, định tuyến và ICMP',
  'Transport & applications — TCP, UDP, NAT, DNS, HTTP and TLS':
    'Transport & ứng dụng — TCP, UDP, NAT, DNS, HTTP và TLS',
  'Capstone — the full life of a web request': 'Bài tổng hợp — trọn vẹn hành trình của một yêu cầu web',
  'The whole path from laptop to server, ready for the rest of the course': 'Toàn bộ đường đi từ laptop tới máy chủ, sẵn sàng cho phần còn lại của khóa học',
  'Extra lessons — IPv6, performance, security and more, whenever you are curious':
    'Bài mở rộng — IPv6, hiệu năng, bảo mật và nhiều thứ khác, khi nào bạn tò mò'
};
