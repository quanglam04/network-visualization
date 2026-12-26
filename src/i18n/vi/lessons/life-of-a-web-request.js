/* Lesson 12 · Life of a Web Request (src/data/lessons/apps.js) */
export default {
  'Life of a Web Request': 'Hành trình của một request web',
  'DNS, ARP, TCP, TLS, HTTP, routing and NAT — the entire stack in one real journey.':
    'DNS, ARP, TCP, TLS, HTTP, định tuyến và NAT — trọn bộ chồng giao thức trong một hành trình thật.',

  /* goals */
  'See the whole journey at a glance': 'Nhìn toàn cảnh hành trình',
  'How the name becomes an IP address': 'Cái tên trở thành địa chỉ IP ra sao',
  'How TCP opens the connection': 'TCP mở kết nối ra sao',
  'How TLS protects it': 'TLS bảo vệ kết nối ra sao',
  'How the HTTP request crosses the network': 'Request HTTP đi qua mạng ra sao',
  'Why pages need many requests': 'Vì sao một trang cần nhiều request',
  'How the connection closes': 'Kết nối được đóng ra sao',
  'The capstone recap': 'Tổng kết bài tổng hợp',

  /* step 1 */
  'One URL, one journey': 'Một URL, một hành trình',
  'What really happens when you press Enter': 'Điều gì thực sự xảy ra khi bạn nhấn Enter',
  'A URL hides an enormous amount of work. Before a single pixel appears, your machine resolves a name, finds the next-hop hardware address, opens a TCP connection, negotiates encryption and sends an HTTP request — across networks you have never seen.':
    'Một URL che giấu khối lượng công việc khổng lồ. Trước khi một điểm ảnh hiện ra, máy bạn phân giải một cái tên, tìm địa chỉ phần cứng của chặng kế tiếp, mở một kết nối TCP, thương lượng mã hóa và gửi một request HTTP — xuyên qua những mạng bạn chưa từng thấy.',
  'This lesson strings everything together. The diagram shows the cast of characters: your laptop, the local switch, the router performing NAT, a DNS resolver, the wider Internet, and the destination web server.':
    'Bài này xâu chuỗi mọi thứ lại. Sơ đồ cho thấy dàn nhân vật: laptop của bạn, switch (bộ chuyển mạch) cục bộ, router (bộ định tuyến) thực hiện NAT, một DNS resolver, Internet rộng lớn, và máy chủ web đích.',
  'DNS — turn www.example.com into 93.184.216.34': 'DNS — biến www.example.com thành 93.184.216.34',
  'ARP — find the MAC address of the next hop': 'ARP — tìm địa chỉ MAC của chặng kế tiếp',
  'TCP — handshake, sequence numbers and reliability': 'TCP — handshake, số thứ tự và độ tin cậy',
  'TLS — verify the certificate, agree on keys, encrypt': 'TLS — xác minh chứng chỉ, thống nhất khóa, mã hóa',
  'HTTP — GET the page; IP and routers move the packets': 'HTTP — GET trang; IP và router chuyển các packet (gói tin)',
  'An overview of every device involved in a single web request': 'Toàn cảnh mọi thiết bị tham gia vào một request web',
  'Laptop': 'Laptop',
  'Switch': 'Switch',
  'home LAN': 'LAN gia đình',
  'Router': 'Router',
  'NAT · gateway': 'NAT · gateway',
  'DNS': 'DNS',
  'resolver': 'resolver',
  'Internet': 'Internet',
  'routers & links': 'router & liên kết',
  'Web server': 'Máy chủ web',
  'DNS?': 'DNS?',
  'GET /': 'GET /',
  '200 OK': '200 OK',
  'browser · DNS · ARP': 'trình duyệt · DNS · ARP',
  'NAT · default gateway': 'NAT · gateway mặc định',
  'name → IP': 'tên → IP',
  'TCP · TLS · HTTP': 'TCP · TLS · HTTP',

  /* step 2 */
  'Step 1 · DNS + ARP': 'Bước 1 · DNS + ARP',
  '1 · Find the address and the next hop': '1 · Tìm địa chỉ và chặng kế tiếp',
  'Your laptop got its address, gateway and DNS server from DHCP when it joined the network. The browser first checks its caches. On a miss, the operating system sends a DNS query to the recursive resolver and gets back `93.184.216.34`. Now the packet needs to leave the laptop — but the next hop is the router’s **IP**, and Ethernet needs a **MAC**.':
    'Laptop của bạn đã nhận địa chỉ, gateway và DNS server từ DHCP khi vào mạng. Trình duyệt trước hết kiểm tra cache. Nếu không có, hệ điều hành gửi truy vấn DNS tới recursive resolver và nhận về `93.184.216.34`. Giờ packet cần rời laptop — nhưng chặng kế tiếp mới chỉ là **IP** của router, còn Ethernet cần một **MAC**.',
  'The laptop checks its ARP cache. If the gateway’s MAC is missing, it broadcasts an ARP request; the router answers with `9C:3D:5E:21:0B:44`. Now the frame can be built.':
    'Laptop kiểm tra ARP cache. Nếu thiếu MAC của gateway, nó broadcast (quảng bá) một ARP request; router trả lời bằng `9C:3D:5E:21:0B:44`. Giờ frame (khung) đã dựng được.',
  'DNS cache miss → recursive query → IP address 93.184.216.34': 'DNS cache miss → truy vấn đệ quy → địa chỉ IP 93.184.216.34',
  'Compare with subnet mask: remote network → use default gateway': 'So với subnet mask: mạng ở xa → dùng gateway mặc định',
  'ARP cache hit (or broadcast request + reply) → gateway MAC': 'ARP cache hit (hoặc request broadcast + reply) → MAC của gateway',
  'Build a frame addressed to the router’s MAC': 'Dựng một frame gửi tới MAC của router',
  'Resolver / gateway': 'Resolver / gateway',
  'DNS + ARP': 'DNS + ARP',
  'STEP 1 · NAME AND NEXT HOP': 'BƯỚC 1 · TÊN VÀ CHẶNG KẾ',
  'A DNS lookup returns an IP address and ARP returns the gateway MAC address': 'Tra DNS trả về địa chỉ IP và ARP trả về địa chỉ MAC của gateway',
  'www.example.com?': 'www.example.com?',
  'DNS query — cache miss': 'truy vấn DNS — cache miss',
  'DNS answer, cached with TTL': 'trả lời DNS, cache theo TTL',
  'Who has 192.168.1.1?': 'Ai có 192.168.1.1?',
  'ARP request — broadcast if not cached': 'ARP request — broadcast nếu chưa cache',
  'MAC 9C:3D:…0B:44': 'MAC 9C:3D:…0B:44',
  'ARP reply — frame can now be built': 'ARP reply — giờ dựng được frame',
  'Layers cooperate: DNS gives the IP; ARP gives the local MAC.': 'Các tầng phối hợp: DNS cho IP; ARP cho MAC cục bộ.',

  /* step 3 */
  'Step 2 · TCP handshake': 'Bước 2 · TCP handshake',
  '2 · Open a TCP connection': '2 · Mở một kết nối TCP',
  'The browser asks the OS for a socket. TCP chooses an ephemeral port — say `51234` — and performs the three-way handshake with `93.184.216.34:443`. The SYN travels through the switch and router; the router NATs the source to its public IP and remembers the mapping.':
    'Trình duyệt xin hệ điều hành một socket. TCP chọn một port (cổng) tạm — ví dụ `51234` — và thực hiện bắt tay ba bước với `93.184.216.34:443`. Gói SYN đi qua switch và router; router NAT địa chỉ nguồn thành IP public của nó và ghi nhớ ánh xạ đó.',
  'After SYN, SYN-ACK and ACK, both sides have agreed on initial sequence numbers. The connection is ready for TLS.':
    'Sau SYN, SYN-ACK và ACK, hai bên đã thống nhất số thứ tự ban đầu. Kết nối đã sẵn sàng cho TLS.',
  '**NAT detail:** on the LAN the connection is `192.168.1.10:51234`; on the Internet it looks like `203.0.113.7:51234`. The router translates both ways.':
    '**Chi tiết NAT:** trong LAN, kết nối là `192.168.1.10:51234`; trên Internet nó trông như `203.0.113.7:51234`. Router dịch theo cả hai chiều.',
  'STEP 2 · TCP · PORT 443': 'BƯỚC 2 · TCP · PORT 443',
  'The TCP three-way handshake between laptop and web server': 'Bắt tay ba bước của TCP giữa laptop và máy chủ web',
  'SYN · seq=100': 'SYN · seq=100',
  'source NAT applied at the router': 'router áp dụng NAT nguồn',
  'SYN-ACK · ack=101': 'SYN-ACK · ack=101',
  'server is alive and listening': 'máy chủ đang chạy và lắng nghe',
  'ACK · ack=301': 'ACK · ack=301',
  'connection established': 'đã thiết lập kết nối',
  'A reliable channel now exists — but it is still readable.': 'Đã có một kênh tin cậy — nhưng vẫn ai cũng đọc được.',

  /* step 4 */
  'Step 3 · TLS handshake': 'Bước 3 · TLS handshake',
  '3 · Agree on a secret': '3 · Thống nhất một bí mật',
  'The browser sends ClientHello with its half of a key exchange; the server replies with ServerHello and the other half. Both sides now derive identical session keys. The server’s certificate follows, already encrypted, and the browser checks its chain against the trusted roots.':
    'Trình duyệt gửi ClientHello kèm một nửa phần trao đổi khóa; máy chủ đáp bằng ServerHello và nửa còn lại. Hai bên giờ suy ra khóa phiên giống hệt nhau. Chứng chỉ của máy chủ theo sau, đã được mã hóa, và trình duyệt kiểm tra chuỗi của nó với các root tin cậy.',
  'A pair of Finished messages confirms the keys match. All following HTTP messages are encrypted. If the certificate were invalid, you would see a warning instead of a page.':
    'Một cặp thông điệp Finished xác nhận khóa khớp nhau. Mọi thông điệp HTTP sau đó đều được mã hóa. Nếu chứng chỉ không hợp lệ, bạn sẽ thấy cảnh báo thay vì trang web.',
  'ClientHello — supported ciphers and the client’s key share':
    'ClientHello — các bộ mã hóa hỗ trợ và phần khóa của client',
  'ServerHello — chosen cipher and the server’s key share':
    'ServerHello — bộ mã hóa được chọn và phần khóa của máy chủ',
  'Certificate → verify the chain up to a trusted root CA':
    'Chứng chỉ → xác minh chuỗi tới root CA tin cậy',
  'Same session keys on both sides → encryption starts':
    'Hai bên có cùng khóa phiên → bắt đầu mã hóa',
  'Finished from both sides → encrypted channel ready': 'Finished từ hai phía → kênh mã hóa sẵn sàng',
  'TLS client': 'TLS client',
  'TLS server': 'TLS server',
  'STEP 3 · TLS 1.3': 'BƯỚC 3 · TLS 1.3',
  'The TLS handshake establishes an encrypted channel': 'TLS handshake thiết lập một kênh mã hóa',
  'ClientHello + key share':
    'ClientHello + phần khóa',
  'ciphers · half of the key exchange':
    'bộ mã hóa · một nửa phần trao đổi khóa',
  'ServerHello + key share':
    'ServerHello + phần khóa',
  'certificate · Finished':
    'chứng chỉ · Finished',
  'already encrypted':
    'đã được mã hóa',
  'certificate verified ✓ — chain reaches a trusted root':
    'đã xác minh chứng chỉ ✓ — chuỗi tới được root tin cậy',
  'Finished':
    'Finished',
  'both sides derive the session keys': 'hai bên tạo khóa phiên',
  'From here on, the HTTP conversation is a locked box.': 'Từ đây, cuộc trò chuyện HTTP là một chiếc hộp có khóa.',

  /* step 5 */
  'Step 4 · HTTP over the network': 'Bước 4 · HTTP qua mạng',
  '4 · The request crosses the network': '4 · Request đi qua mạng',
  'The browser writes `GET / HTTP/1.1` with its headers. TCP splits the bytes into numbered segments; IP wraps them in packets addressed to `93.184.216.34`; Ethernet wraps each packet in frames for the next hop.':
    'Trình duyệt viết `GET / HTTP/1.1` kèm các header (phần đầu). TCP chia các byte thành những segment (đoạn) được đánh số; IP gói chúng vào các packet gửi tới `93.184.216.34`; Ethernet gói mỗi packet vào frame cho chặng kế tiếp.',
  'At the router, TTL drops from 64 to 63, the source address is translated, and a new Ethernet header is written for the next link. Routers across the Internet repeat this until the packet reaches the server.':
    'Tại router, TTL giảm từ 64 xuống 63, địa chỉ nguồn được dịch, và một header Ethernet mới được viết cho liên kết kế tiếp. Các router khắp Internet lặp lại việc này cho tới khi packet tới máy chủ.',
  'Layer': 'Tầng',
  'On the way out': 'Trên đường đi ra',
  'At the router': 'Tại router',
  'Application': 'Application',
  'HTTP GET + headers': 'HTTP GET + header',
  'untouched': 'giữ nguyên',
  'Transport': 'Transport',
  'TCP segment, seq numbers': 'TCP segment, số thứ tự',
  'port kept, NAT mapping remembered': 'giữ port, ghi nhớ ánh xạ NAT',
  'Network': 'Network',
  'IP packet, TTL 64': 'IP packet, TTL 64',
  'TTL 63, source IP translated': 'TTL 63, IP nguồn được dịch',
  'Link': 'Link',
  'Frame to gateway MAC': 'Frame tới MAC của gateway',
  'new frame for next link': 'frame mới cho liên kết kế',
  'An HTTPS GET request travels through the LAN, router and Internet to the server and back': 'Một request HTTPS GET đi qua LAN, router và Internet tới máy chủ rồi quay về',
  '🔒 GET /': '🔒 GET /',
  '🔒 200 OK': '🔒 200 OK',
  'GET / · seq=1': 'GET / · seq=1',
  'TTL 64 → 63 · NAT': 'TTL 64 → 63 · NAT',
  'hop by hop': 'từng chặng',
  '200 OK · HTML': '200 OK · HTML',

  /* step 6 */
  'Step 5 · Many requests': 'Bước 5 · Nhiều request',
  '5 · A page is dozens of requests': '5 · Một trang là hàng chục request',
  'The HTML response is only the beginning. The browser parses it and discovers CSS, JavaScript, images and fonts — each another URL, either on the same connection or a few parallel connections.':
    'Response HTML chỉ là khởi đầu. Trình duyệt phân tích nó và phát hiện CSS, JavaScript, ảnh và font — mỗi thứ là một URL khác, tải trên cùng kết nối hoặc trên vài kết nối song song.',
  'Caching decides what must be fetched again. HTTP/2 and HTTP/3 multiplex many of these requests over one connection, so browsers no longer need to open several of them as with HTTP/1.1.':
    'Cache quyết định thứ gì phải tải lại. HTTP/2 và HTTP/3 ghép nhiều request như vậy trên một kết nối, nên trình duyệt không còn phải mở nhiều kết nối như với HTTP/1.1.',
  '**Try it:** open your browser’s Network tab. A single page load can easily trigger 30–100 requests — most of them small resources.':
    '**Thử xem:** mở tab Network trong trình duyệt. Chỉ một lần tải trang có thể dễ dàng kéo theo 30–100 request — phần lớn là tài nguyên nhỏ.',
  'Resource': 'Tài nguyên',
  'Why it matters': 'Vì sao quan trọng',
  'HTML': 'HTML',
  'Structure and links to everything else': 'Cấu trúc và liên kết tới mọi thứ khác',
  'CSS': 'CSS',
  'Layout and appearance': 'Bố cục và giao diện',
  'JavaScript': 'JavaScript',
  'Behaviour and data fetching': 'Hành vi và tải dữ liệu',
  'Images / fonts': 'Ảnh / font',
  'Visual content — often the bulk of the bytes': 'Nội dung hình ảnh — thường chiếm phần lớn số byte',
  'Several parallel requests for page resources travel over the same network path': 'Nhiều request song song cho tài nguyên của trang đi trên cùng một đường mạng',
  'GET /style.css': 'GET /style.css',
  'GET /app.js': 'GET /app.js',
  'GET /hero.jpg': 'GET /hero.jpg',
  'responses': 'các response',
  'HTTP/2 · multiplexed streams': 'HTTP/2 · luồng ghép kênh',
  'HTML + CSS + JS + images': 'HTML + CSS + JS + ảnh',

  /* step 7 */
  'Step 6 · Teardown': 'Bước 6 · Đóng kết nối',
  '6 · Close the connection': '6 · Đóng kết nối',
  'When neither side has more to send, TCP closes each direction with a FIN and an ACK. The initiator waits in TIME_WAIT briefly to catch any late packets from the old connection, then releases the socket.':
    'Khi không bên nào còn gì để gửi, TCP đóng từng chiều bằng một FIN và một ACK. Bên khởi xướng chờ một lúc ở TIME_WAIT để đón các packet đến muộn từ kết nối cũ, rồi giải phóng socket.',
  'Often the browser keeps the connection alive instead, because the page may ask for more resources. Idle connections are eventually closed by whichever side times out first.':
    'Thường thì trình duyệt giữ kết nối sống thay vì đóng, vì trang có thể còn xin thêm tài nguyên. Kết nối nhàn rỗi rồi sẽ bị đóng bởi bên nào hết thời gian chờ trước.',
  '**Keep-alive:** because TLS handshakes are expensive, browsers reuse connections for multiple requests. Closing is not always immediate.':
    '**Keep-alive:** vì TLS handshake tốn kém, trình duyệt dùng lại kết nối cho nhiều request. Việc đóng không phải lúc nào cũng diễn ra ngay.',
  'initiates close': 'khởi xướng đóng',
  'closes its side': 'đóng phía mình',
  'STEP 6 · FOUR-WAY TEARDOWN': 'BƯỚC 6 · ĐÓNG BỐN BƯỚC',
  'The TCP four-way teardown closes both directions of the connection': 'Đóng bốn bước của TCP khép cả hai chiều của kết nối',
  'FIN · seq=181': 'FIN · seq=181',
  'client is done sending': 'client đã gửi xong',
  'ACK · ack=182': 'ACK · ack=182',
  'server acknowledges': 'máy chủ xác nhận',
  'FIN · seq=520': 'FIN · seq=520',
  'server is done sending': 'máy chủ đã gửi xong',
  'ACK · ack=521': 'ACK · ack=521',
  'TIME_WAIT, then closed': 'TIME_WAIT, rồi đóng',
  'Every layer has now done its job — the page is on screen.': 'Mọi tầng đã làm xong việc — trang đã lên màn hình.',

  /* step 8 */
  'Capstone recap': 'Tổng kết',
  'The whole journey, one picture': 'Cả hành trình, một bức tranh',
  'You typed a name. DNS turned it into an IP; ARP found the next hop; TCP opened a reliable stream; TLS verified the server and encrypted the bytes; HTTP asked for the page; IP and routers moved packets across the Internet; NAT let replies find their way home.':
    'Bạn gõ một cái tên. DNS biến nó thành IP; ARP tìm chặng kế tiếp; TCP mở một dòng dữ liệu tin cậy; TLS xác minh máy chủ và mã hóa các byte; HTTP xin trang web; IP và router chuyển packet qua Internet; NAT giúp phản hồi tìm được đường về nhà.',
  'That is the entire networking stack — from the physical bits on a cable to the web page you see. You now have the mental model to reason about any of its parts.':
    'Đó là toàn bộ chồng giao thức mạng — từ những bit vật lý trên sợi cáp tới trang web bạn nhìn thấy. Giờ bạn đã có mô hình trong đầu để suy luận về bất kỳ phần nào của nó.',
  'DNS: name → IP address (cached with TTL)': 'DNS: tên → địa chỉ IP (cache theo TTL)',
  'ARP: next-hop IP → MAC address on the local link': 'ARP: IP chặng kế → địa chỉ MAC trên liên kết cục bộ',
  'TCP: handshake, byte numbering, ACKs, flow control, teardown': 'TCP: handshake, đánh số byte, ACK, kiểm soát luồng, đóng kết nối',
  'TLS: certificate chain, session keys, encryption': 'TLS: chuỗi chứng chỉ, khóa phiên, mã hóa',
  'HTTP: request/response for HTML, CSS, JavaScript and images': 'HTTP: request/response cho HTML, CSS, JavaScript và ảnh',
  'IP + routers + NAT: packets hop across networks to the right host': 'IP + router + NAT: packet nhảy qua các mạng tới đúng host',
  'The complete journey of a web request across every layer of the network': 'Trọn hành trình của một request web qua mọi tầng của mạng',
  'SYN · GET': 'SYN · GET',
  'OK · HTML': 'OK · HTML',
  'DNS · ARP · TCP · TLS · HTTP': 'DNS · ARP · TCP · TLS · HTTP',
  'TTL-- · NAT · forward': 'TTL-- · NAT · chuyển tiếp',
  'hop by hop across networks': 'từng chặng qua các mạng',
  '200 OK · page rendered': '200 OK · trang đã hiển thị'
};
