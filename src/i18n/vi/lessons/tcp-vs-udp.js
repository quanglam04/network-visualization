/* Lesson 8 · TCP vs UDP (src/data/lessons/transport.js) */
export default {
  'TCP vs UDP': 'TCP và UDP',
  'Two very different delivery contracts: TCP guarantees an orderly stream; UDP sends a datagram and moves on.':
    'Hai cam kết chuyển phát rất khác nhau: TCP bảo đảm một dòng dữ liệu đúng thứ tự; UDP gửi một datagram rồi đi tiếp.',

  /* goals */
  'What the transport layer adds': 'Tầng transport bổ sung những gì',
  'How TCP sets up and checks a conversation': 'TCP thiết lập và kiểm soát cuộc trò chuyện ra sao',
  'Why UDP skips the formalities': 'Vì sao UDP bỏ qua thủ tục',
  'How ports identify programs': 'Port nhận diện chương trình ra sao',
  'Which protocol to choose for which job': 'Chọn giao thức nào cho việc nào',

  /* step 1 */
  'Two delivery contracts': 'Hai cam kết chuyển phát',
  'Two ways to deliver data': 'Hai cách chuyển dữ liệu',
  'IP delivers packets between **hosts**. But a host is running many programs at once — a browser, a chat app, a game, a music stream. The **transport layer** decides which program a packet belongs to, and offers two very different services.':
    'IP chuyển packet (gói tin) giữa các **host** (máy đầu cuối). Nhưng một host chạy nhiều chương trình cùng lúc — trình duyệt, ứng dụng chat, game, nghe nhạc trực tuyến. **Tầng transport** quyết định packet thuộc về chương trình nào, và cung cấp hai dịch vụ rất khác nhau.',
  '**TCP** is careful and connection-oriented: it establishes a conversation, numbers every byte, retransmits losses and delivers an ordered stream. **UDP** is a bare datagram service: it sends a message without setting up, without acknowledgement and without retries.':
    '**TCP** cẩn thận và hướng kết nối: nó thiết lập một cuộc trò chuyện, đánh số từng byte, gửi lại phần bị mất và giao một dòng dữ liệu đúng thứ tự. **UDP** là dịch vụ datagram (gói dữ liệu độc lập) tối giản: nó gửi thông điệp mà không thiết lập, không xác nhận và không gửi lại.',
  'TCP': 'TCP',
  'Connection setup before data': 'Thiết lập kết nối trước khi gửi dữ liệu',
  'Reliable, in-order byte stream': 'Dòng byte tin cậy, đúng thứ tự',
  'Retransmits lost data': 'Gửi lại dữ liệu bị mất',
  'Flow and congestion control': 'Kiểm soát luồng và tắc nghẽn',
  'UDP': 'UDP',
  'No connection setup': 'Không thiết lập kết nối',
  'Independent datagrams': 'Các datagram độc lập',
  'No retries or ordering': 'Không gửi lại, không sắp thứ tự',
  'Low overhead, app controls reliability': 'Chi phí thấp, ứng dụng tự lo độ tin cậy',
  'A client application and a server application exchange two kinds of traffic': 'Một ứng dụng client và một ứng dụng server trao đổi hai loại lưu lượng',
  'Client app': 'Ứng dụng client',
  'port 51234': 'port 51234',
  'Network': 'Mạng',
  'links & routers': 'liên kết & router',
  'Server app': 'Ứng dụng server',
  'listening': 'đang lắng nghe',
  'TCP segment': 'TCP segment',
  'UDP datagram': 'UDP datagram',
  'ports + IP': 'port + IP',

  /* step 2 */
  'TCP is careful': 'TCP cẩn thận',
  'TCP: a careful conversation': 'TCP: một cuộc trò chuyện cẩn thận',
  'Before sending useful data, TCP performs a **three-way handshake** so both sides agree they are ready. Then every byte gets a sequence number, and the receiver acknowledges what it has received.':
    'Trước khi gửi dữ liệu thật, TCP thực hiện **three-way handshake** (bắt tay ba bước) để hai bên thống nhất rằng đã sẵn sàng. Sau đó mỗi byte có một số thứ tự (sequence number), và bên nhận xác nhận những gì nó đã nhận.',
  'If an acknowledgement is late, TCP resends the data. If packets arrive out of order, TCP sorts them out. The application sees a clean, reliable stream — as if a dedicated pipe existed between the two programs.':
    'Nếu xác nhận đến trễ, TCP gửi lại dữ liệu. Nếu packet đến sai thứ tự, TCP sắp xếp lại. Ứng dụng thấy một dòng dữ liệu sạch sẽ, tin cậy — như thể có một đường ống riêng giữa hai chương trình.',
  '**TCP promises:** no lost bytes, no duplicate bytes, and bytes in order. The price is extra headers, a handshake and some waiting.':
    '**TCP cam kết:** không mất byte, không trùng byte, và byte đúng thứ tự. Cái giá là thêm header (phần đầu), một lần handshake và đôi chút chờ đợi.',
  'Connect: SYN → SYN-ACK → ACK': 'Kết nối: SYN → SYN-ACK → ACK',
  'Transfer: numbered segments and acknowledgements': 'Truyền: các segment được đánh số và các xác nhận',
  'Close: FIN / ACK on both sides': 'Đóng: FIN / ACK ở cả hai phía',
  'TCP · RELIABLE STREAM': 'TCP · DÒNG DỮ LIỆU TIN CẬY',
  'TCP handshake followed by a reliable request and response': 'TCP handshake, tiếp theo là một request và response tin cậy',
  'SYN · seq=0': 'SYN · seq=0',
  '“Can we talk?”': '“Nói chuyện chút nhé?”',
  'SYN-ACK · seq=0, ack=1': 'SYN-ACK · seq=0, ack=1',
  '“Yes — I heard you.”': '“Được — tôi nghe rồi.”',
  'ACK · ack=1': 'ACK · ack=1',
  '“Great, connection open.”': '“Tốt, kết nối đã mở.”',
  'GET /index.html': 'GET /index.html',
  'sequence number on every byte': 'mỗi byte có số thứ tự',
  '200 OK · HTML': '200 OK · HTML',
  'acknowledged, ordered byte stream': 'dòng byte được xác nhận, đúng thứ tự',
  'The app sees a perfect stream. TCP handles the mess underneath.': 'Ứng dụng thấy một dòng hoàn hảo. TCP lo phần lộn xộn bên dưới.',
  'Browser': 'Trình duyệt',
  'TCP · port 51234': 'TCP · port 51234',
  'Web server': 'Máy chủ web',
  'TCP · port 443': 'TCP · port 443',

  /* step 3 */
  'UDP is quick': 'UDP nhanh gọn',
  'UDP: send it and move on': 'UDP: gửi đi rồi thôi',
  '**UDP** has no handshake, no sequence numbers and no retransmissions. It wraps a message in a tiny 8-byte header and sends it. If it arrives, great; if not, the application finds out — or never does.':
    '**UDP** không có handshake, không có số thứ tự và không gửi lại. Nó gói thông điệp trong một header nhỏ xíu 8 byte rồi gửi đi. Nếu tới nơi thì tốt; nếu không, ứng dụng sẽ tự phát hiện — hoặc chẳng bao giờ biết.',
  'That sounds reckless, but it is exactly what some jobs need. A DNS lookup is one small question and one small answer: setting up a full connection would cost more than the lookup itself. Voice calls and games prefer a late packet dropped over a delayed retransmission.':
    'Nghe có vẻ liều, nhưng đó đúng là thứ một số việc cần. Một lần tra DNS chỉ là một câu hỏi nhỏ và một câu trả lời nhỏ: thiết lập cả một kết nối sẽ tốn hơn chính lần tra cứu. Gọi thoại và game thà bỏ một packet đến trễ còn hơn chờ gửi lại.',
  'UDP header · just 8 bytes': 'Header UDP · chỉ 8 byte',
  'Source port     Destination port': 'Port nguồn      Port đích',
  'Length          Checksum': 'Độ dài          Checksum',
  '…and then the application’s message. No flags, no sequence numbers.': '…rồi đến thông điệp của ứng dụng. Không cờ, không số thứ tự.',
  '**UDP is not “unreliable” by accident.** It is deliberately minimal; applications that need reliability add it themselves at the application layer.':
    '**UDP “không tin cậy” không phải do vô tình.** Nó được thiết kế tối giản có chủ đích; ứng dụng nào cần độ tin cậy thì tự thêm ở tầng application.',
  'UDP · FIRE AND FORGET': 'UDP · GỬI RỒI QUÊN',
  'A UDP DNS query and answer with no connection setup or acknowledgement': 'Một truy vấn và trả lời DNS qua UDP, không thiết lập kết nối hay xác nhận',
  'DNS query · UDP/53': 'Truy vấn DNS · UDP/53',
  'one datagram — no handshake': 'một datagram — không handshake',
  'DNS answer · UDP/53': 'Trả lời DNS · UDP/53',
  'one datagram back': 'một datagram trả về',
  'next query immediately': 'truy vấn tiếp ngay',
  'no connection to close': 'không có kết nối để đóng',
  'Eight bytes of header, one question, one answer — done.': 'Tám byte header, một câu hỏi, một câu trả lời — xong.',
  'Client': 'Máy khách',
  'UDP · ephemeral port': 'UDP · port tạm',
  'DNS resolver': 'DNS resolver',
  'UDP · port 53': 'UDP · port 53',

  /* step 4 */
  'Ports': 'Port',
  'Ports: which program gets it?': 'Port: chương trình nào nhận?',
  'An IP address finds a **host**. A **port number** finds a **process** inside that host. TCP and UDP both have 16-bit port numbers: 0–65535.':
    'Địa chỉ IP tìm ra một **host**. **Số port** (cổng) tìm ra một **tiến trình** bên trong host đó. TCP và UDP đều dùng số port 16 bit: 0–65535.',
  'The server side uses well-known ports so clients know where to knock: 80 for HTTP, 443 for HTTPS, 53 for DNS, 22 for SSH. The client picks a random **ephemeral port** (typically 49152–65535) for the reply to come back to.':
    'Phía máy chủ dùng các port quen thuộc để client biết gõ cửa nào: 80 cho HTTP, 443 cho HTTPS, 53 cho DNS, 22 cho SSH. Client chọn ngẫu nhiên một **ephemeral port** (port tạm, thường trong khoảng 49152–65535) để phản hồi gửi về.',
  'Port': 'Port',
  'Protocol(s)': 'Giao thức',
  'Service': 'Dịch vụ',
  'FTP data / control': 'FTP dữ liệu / điều khiển',
  'SSH — secure shell': 'SSH — shell bảo mật',
  'UDP / TCP': 'UDP / TCP',
  'DNS — domain name system': 'DNS — hệ thống tên miền',
  'HTTP — web': 'HTTP — web',
  'TCP / QUIC': 'TCP / QUIC',
  'HTTPS — web over TLS': 'HTTPS — web qua TLS',
  'MySQL database': 'Cơ sở dữ liệu MySQL',
  'socket = (source IP, source port, dest IP, dest port)': 'socket = (IP nguồn, port nguồn, IP đích, port đích)',
  'This 4-tuple identifies one TCP connection.': 'Bộ bốn giá trị này nhận diện một kết nối TCP.',
  'A client uses an ephemeral port to talk to a server listening on port 443': 'Client dùng một port tạm để nói chuyện với máy chủ đang lắng nghe trên port 443',
  'IP + port → right process': 'IP + port → đúng tiến trình',

  /* step 5 */
  'Choosing a protocol': 'Chọn giao thức',
  'Choosing TCP or UDP': 'Chọn TCP hay UDP',
  'Use **TCP** when losing or reordering data would break the result: web pages, email, file transfers, database queries. The overhead is worth it because correctness matters more than a few milliseconds.':
    'Dùng **TCP** khi mất hoặc đảo thứ tự dữ liệu sẽ làm hỏng kết quả: trang web, email, truyền file, truy vấn cơ sở dữ liệu. Chi phí thêm là đáng, vì đúng quan trọng hơn vài mili giây.',
  'Use **UDP** when freshness matters more than perfection, or when the message is a tiny single exchange: DNS queries, live video/audio, online games, multicast and IoT telemetry. Modern **QUIC** (HTTP/3) even builds reliable, encrypted transport on top of UDP.':
    'Dùng **UDP** khi độ tươi mới quan trọng hơn sự hoàn hảo, hoặc khi thông điệp chỉ là một lượt trao đổi nhỏ: truy vấn DNS, video/âm thanh trực tiếp, game online, multicast và dữ liệu đo từ thiết bị IoT. **QUIC** hiện đại (HTTP/3) thậm chí xây cả một lớp truyền tải tin cậy, có mã hóa trên nền UDP.',
  'Need': 'Nhu cầu',
  'Pick': 'Chọn',
  'Reason': 'Lý do',
  'A web page or file must be exact': 'Trang web hay file phải chính xác',
  'Every byte must arrive in order': 'Mọi byte phải đến đúng thứ tự',
  'Live voice or video': 'Thoại hoặc video trực tiếp',
  'A late packet is worse than a missing one': 'Packet đến trễ còn tệ hơn packet bị mất',
  'One small question and answer': 'Một câu hỏi và trả lời nhỏ',
  'Lower latency, no setup': 'Độ trễ thấp hơn, không cần thiết lập',
  'HTTP/3 with encryption and reliability': 'HTTP/3 có mã hóa và độ tin cậy',
  'QUIC over UDP': 'QUIC trên UDP',
  'Modern transport built in userspace': 'Giao thức truyền tải hiện đại chạy trong userspace',
  '**Not a law:** applications can add reliability over UDP. The protocol just decides what the network guarantees for free.':
    '**Không phải luật cứng:** ứng dụng có thể tự thêm độ tin cậy trên UDP. Giao thức chỉ quyết định những gì mạng bảo đảm sẵn cho bạn.',
  'TCP and UDP traffic travel between the same client and server': 'Lưu lượng TCP và UDP đi giữa cùng một client và máy chủ',
  'TCP :443': 'TCP :443',
  'UDP :53': 'UDP :53',
  'web → TCP · DNS → UDP': 'web → TCP · DNS → UDP',
  'listens on many ports': 'nghe trên nhiều port',

  /* step 6 */
  'Recap': 'Tóm tắt',
  'Transport layer, wrapped up': 'Tổng kết tầng transport',
  'The transport layer gives programs an end-to-end channel. Ports pick the program; TCP adds reliability and order; UDP keeps things minimal and fast.':
    'Tầng transport cho các chương trình một kênh liên lạc đầu cuối. Port chọn chương trình; TCP thêm độ tin cậy và thứ tự; UDP giữ mọi thứ tối giản và nhanh.',
  'Next we look inside TCP itself: the handshake that opens the connection, the sequence numbers that keep bytes in order, the retransmissions that recover from loss, and the teardown that closes it all.':
    'Tiếp theo, ta nhìn vào bên trong TCP: handshake mở kết nối, số thứ tự giữ byte đúng hàng, việc gửi lại để khắc phục mất mát, và quá trình đóng kết nối.',
  'IP addresses get data to a host; ports get it to the right program': 'Địa chỉ IP đưa dữ liệu tới host; port đưa nó tới đúng chương trình',
  'TCP offers a reliable, ordered byte stream after a handshake': 'TCP cung cấp dòng byte tin cậy, đúng thứ tự sau khi handshake',
  'UDP offers unordered, unreliable datagrams with very low overhead': 'UDP cung cấp datagram không thứ tự, không tin cậy với chi phí rất thấp',
  'Choose based on whether correctness or freshness matters more': 'Chọn theo việc tính đúng hay độ tươi mới quan trọng hơn',
  'QUIC is a modern reliable transport built on UDP': 'QUIC là giao thức truyền tải tin cậy hiện đại xây trên UDP',
  'A client and server maintain two conversations using TCP and UDP': 'Client và máy chủ duy trì hai cuộc trò chuyện bằng TCP và UDP',
  '200 OK': '200 OK',
  'UDP reply': 'Phản hồi UDP',
  'transport layer: ports + delivery': 'tầng transport: port + chuyển phát'
};
