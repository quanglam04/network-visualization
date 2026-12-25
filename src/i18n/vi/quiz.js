/* Exercises (src/data/quiz.js). Answer order is unchanged: only the text is translated. */
export default {
  /* 1 */
  'Foundations': 'Nền tảng',
  'A packet is best described as…': 'Mô tả nào đúng nhất về một packet (gói tin)?',
  'A whole file sent in one piece': 'Cả một file được gửi nguyên khối',
  'A small chunk of data with addressing information': 'Một mẩu dữ liệu nhỏ kèm thông tin địa chỉ',
  'A physical cable connector': 'Một đầu nối cáp vật lý',
  'The name of a network protocol': 'Tên của một giao thức mạng',
  'Large messages are split into small, self-contained packets so links can be shared and lost pieces can be resent.':
    'Thông điệp lớn được chia thành các packet nhỏ, tự chứa đủ thông tin, để các liên kết có thể dùng chung và mảnh nào mất thì gửi lại được.',

  /* 2 */
  'OSI model': 'Mô hình OSI',
  'At which OSI layer does a router primarily operate?': 'Router chủ yếu hoạt động ở tầng nào của mô hình OSI?',
  'Layer 1 · Physical': 'Tầng 1 · Physical',
  'Layer 2 · Data Link': 'Tầng 2 · Data Link',
  'Layer 3 · Network': 'Tầng 3 · Network',
  'Layer 7 · Application': 'Tầng 7 · Application',
  'A router reads IP addresses to decide the next hop. That is the Network layer (Layer 3).':
    'Router đọc địa chỉ IP để quyết định chặng kế tiếp. Đó là tầng Network (tầng 3).',

  /* 3 */
  'Encapsulation': 'Đóng gói',
  'The unit of data at the Transport layer is called a…': 'Đơn vị dữ liệu ở tầng Transport được gọi là gì?',
  'Frame': 'Frame',
  'Bit': 'Bit',
  'Packet': 'Packet',
  'Segment': 'Segment',
  'Application data becomes a segment at the Transport layer, a packet at the Network layer, a frame at the Link layer, and bits on the wire.':
    'Dữ liệu ứng dụng trở thành segment ở tầng Transport, packet ở tầng Network, frame ở tầng Link, và bit trên dây dẫn.',

  /* 4 */
  'Ethernet': 'Ethernet',
  'Which address does a switch use to forward a frame to the correct port?': 'Switch dùng địa chỉ nào để chuyển tiếp frame tới đúng port?',
  'IP address': 'Địa chỉ IP',
  'MAC address': 'Địa chỉ MAC',
  'Port number': 'Số port',
  'Domain name': 'Tên miền',
  'A switch learns which MAC address lives on which port and forwards frames by destination MAC.':
    'Switch học xem địa chỉ MAC nào nằm ở port nào và chuyển tiếp frame theo MAC đích.',

  /* 5 */
  'ARP': 'ARP',
  'An ARP request is sent to…': 'ARP request được gửi tới đâu?',
  'The default gateway only': 'Chỉ tới default gateway',
  'A broadcast MAC address (FF:FF:FF:FF:FF:FF)': 'Địa chỉ MAC broadcast (FF:FF:FF:FF:FF:FF)',
  'The DNS resolver': 'DNS resolver',
  'The destination web server': 'Máy chủ web đích',
  'The sender does not know the target MAC, so the request is broadcast to every device on the local link; only the owner answers.':
    'Bên gửi không biết MAC của đích, nên request được broadcast tới mọi thiết bị trên liên kết cục bộ; chỉ thiết bị sở hữu địa chỉ mới trả lời.',

  /* 6 */
  'Subnets': 'Subnet',
  'How many usable host addresses does a /26 network have?': 'Một mạng /26 có bao nhiêu địa chỉ host dùng được?',
  'A /26 leaves 6 host bits: 2⁶ = 64 addresses, minus the network and broadcast addresses gives 62 usable hosts.':
    'Một /26 để lại 6 bit host: 2⁶ = 64 địa chỉ, trừ địa chỉ mạng và địa chỉ broadcast còn 62 host dùng được.',

  /* 7 */
  'Routing': 'Định tuyến',
  'When several routing-table entries match, a router chooses…': 'Khi nhiều mục trong bảng định tuyến cùng khớp, router chọn mục nào?',
  'The first entry in the table': 'Mục đầu tiên trong bảng',
  'The entry with the smallest prefix': 'Mục có prefix nhỏ nhất',
  'The longest prefix match': 'Mục khớp prefix dài nhất',
  'A random entry': 'Một mục ngẫu nhiên',
  'Longest prefix match means the most specific route wins; 0.0.0.0/0 is the fallback default route.':
    'Longest prefix match nghĩa là tuyến cụ thể nhất thắng; 0.0.0.0/0 là tuyến mặc định dự phòng.',

  /* 8 */
  'TTL': 'TTL',
  'What happens when a packet’s TTL reaches zero?': 'Chuyện gì xảy ra khi TTL của một packet về 0?',
  'It is delivered anyway': 'Nó vẫn được giao',
  'It is discarded and an ICMP Time Exceeded message is sent back': 'Nó bị loại bỏ và một thông điệp ICMP Time Exceeded được gửi ngược lại',
  'It is converted into a frame': 'Nó được chuyển thành frame',
  'It restarts at 255': 'Nó quay lại 255',
  'TTL prevents packets from looping forever. The router drops the packet and reports the failure with ICMP.':
    'TTL ngăn packet quay vòng mãi mãi. Router loại bỏ packet và báo lỗi bằng ICMP.',

  /* 9 */
  'TCP': 'TCP',
  'How many messages are exchanged in a TCP three-way handshake?': 'Bắt tay ba bước của TCP trao đổi bao nhiêu thông điệp?',
  'Two': 'Hai',
  'Three': 'Ba',
  'Four': 'Bốn',
  'Six': 'Sáu',
  'SYN, SYN-ACK and ACK — three messages establish initial sequence numbers in both directions.':
    'SYN, SYN-ACK và ACK — ba thông điệp thiết lập số thứ tự ban đầu cho cả hai chiều.',

  /* 10 */
  'TCP reliability': 'Độ tin cậy TCP',
  'A TCP acknowledgement number of 501 means…': 'Số xác nhận TCP bằng 501 có nghĩa là gì?',
  'Byte 501 was lost': 'Byte 501 đã bị mất',
  'The receiver expects byte 501 next': 'Bên nhận đang chờ byte 501 tiếp theo',
  'Exactly 501 bytes were sent': 'Đã gửi đúng 501 byte',
  'The sender must resend everything': 'Bên gửi phải gửi lại mọi thứ',
  'ACKs are cumulative: 501 confirms everything through byte 500 and names the next byte expected.':
    'ACK mang tính tích lũy: 501 xác nhận mọi thứ tới byte 500 và nêu byte kế tiếp đang chờ.',

  /* 11 */
  'UDP': 'UDP',
  'Why is UDP often preferred for live voice and video?': 'Vì sao UDP thường được ưu tiên cho thoại và video trực tiếp?',
  'It guarantees delivery': 'Nó bảo đảm dữ liệu tới nơi',
  'It retransmits lost packets': 'Nó gửi lại packet bị mất',
  'A late packet is worse than a missing one, so it avoids delay': 'Packet đến trễ còn tệ hơn packet bị mất, nên nó tránh độ trễ',
  'It always uses port 443': 'Nó luôn dùng port 443',
  'Real-time traffic values freshness over perfection. A retransmitted packet arriving late is useless.':
    'Lưu lượng thời gian thực coi trọng độ tươi mới hơn sự hoàn hảo. Một packet gửi lại mà đến trễ thì vô dụng.',

  /* 12 */
  'DNS / HTTPS': 'DNS / HTTPS',
  'What does a valid TLS certificate prove?': 'Một chứng chỉ TLS hợp lệ chứng minh điều gì?',
  'The site is trustworthy': 'Trang web đáng tin cậy',
  'The domain name is bound to a public key and signed by a trusted CA': 'Tên miền được gắn với một khóa công khai và được một CA tin cậy ký',
  'The page will load quickly': 'Trang sẽ tải nhanh',
  'The connection cannot be intercepted by anyone': 'Không ai có thể chặn bắt kết nối',
  'A certificate ties a name to a key and is vouched for by a CA. It proves identity — not that the site itself is honest.':
    'Chứng chỉ gắn một cái tên với một khóa và được một CA bảo đảm. Nó chứng minh danh tính — chứ không chứng minh bản thân trang đó trung thực.'
};
