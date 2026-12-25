/*
 * Interface strings: src/main.js, src/views/, src/scenes/ and the step-kind labels.
 * Keys are the English originals passed to t(); `{name}` placeholders must be kept.
 * SVG labels have no line wrapping: keep translations about as long as the English.
 */
const shell = {
  /* header (main.js) */
  'Tutorials': 'Bài học',
  'Playground': 'Thực hành',
  'Exercises': 'Bài tập',
  'Reference': 'Tra cứu',
  'Open course menu': 'Mở mục lục khóa học',
  'Net Visualized home': 'Trang chủ Net Visualized',
  'Computer Networking Concepts': 'Khái niệm mạng máy tính',
  'Primary': 'Điều hướng chính',
  'Search': 'Tìm kiếm',
  'Search lessons, concepts, pages…': 'Tìm bài học, khái niệm, trang…',
  'Switch theme': 'Đổi giao diện',
  'Switch to light theme': 'Chuyển sang giao diện sáng',
  'Switch to dark theme': 'Chuyển sang giao diện tối',
  'Switch to Vietnamese': 'Chuyển sang tiếng Việt',
  'Switch to English': 'Chuyển sang tiếng Anh',

  /* search palette (main.js) */
  'Packet Lab': 'Packet Lab',
  'Playground · build and send a packet': 'Thực hành · tạo và gửi một packet',
  'Interactive': 'Tương tác',
  'Quiz yourself with instant feedback': 'Tự kiểm tra, có phản hồi ngay',
  '12 questions': '12 câu hỏi',
  'Ports, prefixes, glossary and commands': 'Port, prefix, thuật ngữ và lệnh',
  'Cheat sheets': 'Bảng tra nhanh',
  'Course': 'Khóa học',
  'Pages': 'Trang',
  'Lessons': 'Bài học',
  'Steps': 'Bước',
  '{n} steps': '{n} bước',
  '{n} lessons': '{n} bài',
  '{n} pages': '{n} trang',
  '{lesson} · Step {n}': '{lesson} · Bước {n}',
  'No results': 'Không có kết quả',
  'Try “TCP”, “subnet”, “DNS” or “Packet Lab”.': 'Thử “TCP”, “subnet”, “DNS” hoặc “Packet Lab”.',
  'Search Net Visualized': 'Tìm trong Net Visualized',
  'Search query': 'Từ khóa tìm kiếm',
  'Close search': 'Đóng tìm kiếm',
  'Jump straight to any step': 'Nhảy thẳng tới bất kỳ bước nào',
  'navigate': 'di chuyển',
  'open': 'mở',
  'close': 'đóng'
};

const kinds = {
  /* step kind pills (src/data/index.js · kindLabels) */
  'Concept': 'Khái niệm',
  'How it works': 'Cách hoạt động',
  'Under the hood': 'Bên trong',
  'Example': 'Ví dụ',
  'Trade-off': 'Đánh đổi',
  'Problem': 'Vấn đề',
  'Recap': 'Tóm tắt'
};

const tutorials = {
  /* lesson page (views/tutorials.js) */
  'Course contents': 'Nội dung khóa học',
  '{n} lessons · {steps} steps': '{n} bài · {steps} bước',
  'Close menu': 'Đóng mục lục',
  'Course progress': 'Tiến độ khóa học',
  'Animated lesson diagram': 'Sơ đồ động của bài học',
  'Paused': 'Tạm dừng',
  'Pause or resume animation': 'Tạm dừng hoặc tiếp tục hoạt ảnh',
  'Replay animation': 'Phát lại hoạt ảnh',
  'Resume animation': 'Tiếp tục hoạt ảnh',
  'Pause animation': 'Tạm dừng hoạt ảnh',
  'Learning goals': 'Mục tiêu bài học',
  'Previous step': 'Bước trước',
  'Step {n} of {total}': 'Bước {n} / {total}',
  'Lesson {n} of {total} · {steps} steps': 'Bài {n} / {total} · {steps} bước',
  'Step {n}: {title}': 'Bước {n}: {title}',
  'Finish': 'Hoàn thành',
  'Next lesson': 'Bài tiếp',
  'Next': 'Tiếp'
};

const stack = {
  /* scenes/stack.js — SVG text, keep short */
  'LAYERED NETWORKING': 'MẠNG PHÂN TẦNG',
  'DATA UNIT': 'ĐƠN VỊ DỮ LIỆU',
  'OSI · 7 LAYERS': 'OSI · 7 TẦNG',
  'TCP/IP · 4 LAYERS': 'TCP/IP · 4 TẦNG',
  'Data': 'Dữ liệu',
  'Segment': 'Segment',
  'Packet': 'Packet',
  'Frame': 'Frame',
  'Bits': 'Bit',
  'Services that apps use to talk to the network': 'Dịch vụ để ứng dụng giao tiếp qua mạng',
  'Encoding, encryption and compression': 'Biểu diễn dữ liệu, mã hóa và nén',
  'Opening, managing and closing conversations': 'Mở, quản lý và đóng các phiên trao đổi',
  'End-to-end delivery, ports and reliability': 'Truyền đầu cuối, port và độ tin cậy',
  'Logical addressing and routing between networks': 'Địa chỉ logic và định tuyến giữa các mạng',
  'Frames and MAC addresses on one local link': 'Frame và địa chỉ MAC trên một liên kết cục bộ',
  'Raw bits on copper, fibre or radio': 'Bit thô trên cáp đồng, cáp quang, sóng radio',
  'IP · ICMP · routing': 'IP · ICMP · định tuyến',
  'Apps, browsers, HTTP': 'Ứng dụng, trình duyệt, HTTP',
  'users see this layer': 'người dùng thấy tầng này',
  'TLS, compression': 'TLS, nén dữ liệu',
  'formats the data': 'định dạng dữ liệu',
  'Sessions & cookies': 'Phiên & cookie',
  'keeps conversations': 'duy trì cuộc trao đổi',
  'TCP / UDP · ports': 'TCP / UDP · port',
  'OS transport stack': 'transport trong hệ điều hành',
  'Router · IP address': 'Router · địa chỉ IP',
  'hops between networks': 'chuyển giữa các mạng',
  'Switch · MAC address': 'Switch · địa chỉ MAC',
  'one link at a time': 'từng liên kết một',
  'Cables, fibre, Wi-Fi': 'Cáp đồng, cáp quang, Wi-Fi',
  'signals & bits': 'tín hiệu & bit',
  'Animated diagram of the seven-layer OSI model': 'Sơ đồ động của mô hình OSI bảy tầng',
  'Animated diagram of the four-layer TCP/IP model': 'Sơ đồ động của mô hình TCP/IP bốn tầng',
  'Animated diagram mapping the OSI model to the TCP/IP model': 'Sơ đồ động đối chiếu mô hình OSI với mô hình TCP/IP',
  'Where each layer lives': 'Mỗi tầng nằm ở đâu',
  'The 7-layer OSI model': 'Mô hình OSI 7 tầng',
  'One stack, different jobs — and the devices or software that do them.': 'Cùng một chồng tầng, mỗi tầng một việc — và thiết bị hay phần mềm làm việc đó.',
  'Each layer has one job, and serves the layer above it.': 'Mỗi tầng làm một việc và phục vụ tầng ngay trên nó.',
  'A router understands up to Layer 3; a switch up to Layer 2. End hosts run the whole stack.': 'Router hiểu đến tầng 3; switch đến tầng 2. Host đầu cuối chạy đủ mọi tầng.',
  'On the sender, data travels down from Layer 7 to Layer 1. On the receiver, it climbs back up.': 'Ở bên gửi, dữ liệu đi xuống từ tầng 7 tới tầng 1. Ở bên nhận, nó đi ngược lên.',
  'The TCP/IP model': 'Mô hình TCP/IP',
  'The four layers the real Internet actually runs on.': 'Bốn tầng mà Internet thực sự chạy trên đó.',
  'Some texts split Network Access into Data Link and Physical — the TCP/IP model groups them together.': 'Có tài liệu tách Network Access thành Data Link và Physical — mô hình TCP/IP gộp chúng làm một.',
  'Two models, one stack': 'Hai mô hình, một chồng tầng',
  'OSI is the teaching model. TCP/IP is what the Internet actually uses.': 'OSI là mô hình để giảng dạy. TCP/IP là thứ Internet thực sự dùng.',
  'The top three OSI layers are usually just one Application layer in TCP/IP.': 'Ba tầng trên cùng của OSI thường chỉ là một tầng Application trong TCP/IP.'
};

const encap = {
  /* scenes/encap.js — HTML scene; pills and chips do not wrap, keep short */
  'HTTP data': 'Dữ liệu HTTP',
  'header': 'header',
  'trailer': 'trailer',
  'INSIDE ONE FRAME': 'BÊN TRONG MỘT FRAME',
  'Every layer adds its own labels': 'Mỗi tầng gắn thêm nhãn của riêng mình',
  'Click a layer in the text to think about it': 'Bấm vào một tầng trong bài để ngẫm về nó',
  'the payload': 'payload',
  'Layer {n}': 'Tầng {n}',
  'LAYER {n}': 'TẦNG {n}',
  'everything on the wire': 'mọi thứ trên đường truyền',
  'Each layer reads only its own header, then hands the rest upward or downward.': 'Mỗi tầng chỉ đọc header của riêng mình, rồi chuyển phần còn lại lên trên hoặc xuống dưới.',
  'HEADER LINE-UP': 'CÁC HEADER XẾP HÀNG',
  'A packet carries several addresses': 'Một packet mang nhiều địa chỉ',
  'Ethernet header': 'Header Ethernet',
  'IP header': 'Header IP',
  'TCP header': 'Header TCP',
  'Dest MAC': 'MAC đích',
  'Source MAC': 'MAC nguồn',
  'EtherType': 'EtherType',
  'FCS trailer': 'Trailer FCS',
  'Version': 'Phiên bản',
  'TTL': 'TTL',
  'Protocol': 'Giao thức',
  'Source IP': 'IP nguồn',
  'Dest IP': 'IP đích',
  'Length': 'Độ dài',
  'Source port': 'Port nguồn',
  'Dest port': 'Port đích',
  'Sequence #': 'Số thứ tự',
  'Ack #': 'Số ACK',
  'Flags': 'Cờ',
  'Window': 'Cửa sổ',
  'Who gets this frame on the local link?': 'Ai nhận frame này trên liên kết cục bộ?',
  'Which host, across which networks?': 'Host nào, qua những mạng nào?',
  'Which program — and which byte comes next?': 'Chương trình nào — và byte nào đến tiếp theo?',
  'Payload': 'Payload',
  'HTTP request': 'Yêu cầu HTTP',
  'The actual message, carried untouched inside every wrapper.': 'Thông điệp thật sự, được chở nguyên vẹn bên trong mọi lớp bọc.',
  'Routers and switches only need the outer headers they understand — the payload is none of their business.': 'Router và switch chỉ cần những header bên ngoài mà chúng hiểu — payload không phải việc của chúng.',
  'SENDER · GOING DOWN': 'BÊN GỬI · ĐI XUỐNG',
  'RECEIVER · GOING UP': 'BÊN NHẬN · ĐI LÊN',
  'Wrapping the data, layer by layer': 'Bọc dữ liệu, từng tầng một',
  'Unwrapping the data, layer by layer': 'Mở gói dữ liệu, từng tầng một',
  'At each layer the whole thing is wrapped in a new header — and on arrival those headers are stripped back off.': 'Ở mỗi tầng, toàn bộ được bọc trong một header mới — và khi đến nơi, các header đó lần lượt được gỡ ra.',
  'ONE MESSAGE, MANY PACKETS': 'MỘT THÔNG ĐIỆP, NHIỀU PACKET',
  'Big things travel in small envelopes': 'Thứ lớn đi trong phong bì nhỏ',
  'Sender': 'Bên gửi',
  'One long message': 'Một thông điệp dài',
  '“Hey! Here is the whole report — every paragraph, table and chart you asked for …”': '“Chào! Đây là toàn bộ báo cáo — mọi đoạn văn, bảng và biểu đồ bạn cần …”',
  'split into packets': 'chia thành packet',
  'chunk {n} of {total}': 'mảnh {n} / {total}',
  'sent separately, maybe by different routes': 'gửi riêng lẻ, có thể theo những đường khác nhau',
  'Receiver': 'Bên nhận',
  'waiting…': 'đang chờ…',
  'reassembled in order': 'ghép lại đúng thứ tự',
  'Sequence numbers let the receiver put the chunks back in the right order — even if they arrive out of order.': 'Số thứ tự giúp bên nhận xếp các mảnh về đúng chỗ — kể cả khi chúng đến không theo thứ tự.',
  'chunk received ✓': 'đã nhận mảnh ✓'
};

const subnet = {
  /* scenes/subnet.js — interactive explorer (HTML) */
  'Home · /24': 'Nhà · /24',
  'Office · /26': 'Văn phòng · /26',
  'Lab · /28': 'Phòng lab · /28',
  'INTERACTIVE SUBNET EXPLORER': 'CÔNG CỤ KHÁM PHÁ SUBNET',
  'An IP address is a street and a house number': 'Địa chỉ IP gồm tên đường và số nhà',
  'Example networks': 'Mạng ví dụ',
  'Network bits': 'Bit mạng',
  'Host bits': 'Bit host',
  'total 32 bits': 'tổng 32 bit',
  'Prefix': 'Prefix',
  'Decrease prefix length': 'Giảm độ dài prefix',
  'Subnet prefix length': 'Độ dài prefix của subnet',
  'Increase prefix length': 'Tăng độ dài prefix',
  'mask': 'mask',
  'Network address': 'Địa chỉ mạng',
  'Subnet mask': 'Subnet mask',
  'Broadcast address': 'Địa chỉ broadcast',
  'Usable host range': 'Dải host dùng được',
  'Usable hosts': 'Số host dùng được',
  'A /<b>{prefix}</b> gives <b>{total}</b> addresses and no broadcast address — handy for point-to-point links. Network <b>{network}</b>.':
    'Một /<b>{prefix}</b> cho <b>{total}</b> địa chỉ và không có địa chỉ broadcast — tiện cho liên kết điểm-điểm. Mạng <b>{network}</b>.',
  'A /<b>{prefix}</b> leaves <b>{hostBits}</b> host bits: 2<sup>{hostBits}</sup> − 2 = <b>{usable}</b> usable addresses. <b>{network}</b> names the network; <b>{broadcast}</b> reaches every host on it, so neither can be assigned to a device.':
    'Một /<b>{prefix}</b> để lại <b>{hostBits}</b> bit host: 2<sup>{hostBits}</sup> − 2 = <b>{usable}</b> địa chỉ dùng được. <b>{network}</b> là tên của mạng; <b>{broadcast}</b> tới được mọi host trong mạng, nên không địa chỉ nào trong hai địa chỉ này được gán cho thiết bị.'
};

const sequence = {
  /* scenes/sequence.js — defaults when a lesson gives none */
  'Client': 'Máy khách',
  'initiates the connection': 'mở kết nối',
  'Server': 'Máy chủ',
  'listens on a port': 'lắng nghe trên một port',
  'Animated message sequence diagram': 'Sơ đồ tuần tự thông điệp động',
  'MESSAGE SEQUENCE': 'TRÌNH TỰ THÔNG ĐIỆP'
};

const topology = {
  /* scenes/iso.js */
  'Animated network diagram': 'Sơ đồ mạng động'
};

const playground = {
  /* views/playground.js — Packet Lab */
  'TCP segment': 'TCP segment',
  'SYN-ACK → 200 OK': 'SYN-ACK → 200 OK',
  'UDP datagram': 'UDP datagram',
  'no reply expected (QUIC)': 'không chờ phản hồi (QUIC)',
  'ICMP echo request': 'ICMP echo request',
  'Echo reply from the host': 'Host gửi echo reply',
  'Web server · 93.184.216.34': 'Máy chủ web · 93.184.216.34',
  'server MAC': 'MAC máy chủ',
  'Web server': 'Máy chủ web',
  'Local NAS · 192.168.1.50': 'NAS nội bộ · 192.168.1.50',
  'NAS': 'NAS',
  'Laptop': 'Laptop',
  'Switch': 'Switch',
  'home LAN': 'LAN gia đình',
  'Router': 'Router',
  'NAT · gateway': 'NAT · gateway',
  'Internet': 'Internet',
  'routers': 'các router',
  /* inspector labels (the English keys stay in code) */
  'Destination IP': 'IP đích',
  'Destination MAC': 'MAC đích',
  'Note': 'Ghi chú',
  '{mac} (gateway)': '{mac} (gateway)',
  '{protocol} · port {port}': '{protocol} · port {port}',
  '{protocol} · no ports': '{protocol} · không có port',
  'next-hop MAC': 'MAC chặng kế',
  'arrived ✓': 'đã tới ✓',
  'dropped ✕': 'bị loại ✕',
  /* hop log */
  '{unit} built — src {src}, dst {dst}, TTL {ttl}, port {port}.': 'Đã dựng {unit} — nguồn {src}, đích {dst}, TTL {ttl}, port {port}.',
  '{unit} built — src {src}, dst {dst}, TTL {ttl}.': 'Đã dựng {unit} — nguồn {src}, đích {dst}, TTL {ttl}.',
  'Frame forwarded only out the port leading to {mac} — the router never sees it.': 'Frame chỉ được chuyển ra port dẫn tới {mac} — router không hề thấy nó.',
  'Delivered locally. Switches do not decrement TTL — it is still {ttl}.': 'Đã giao trong mạng cục bộ. Switch không giảm TTL — nó vẫn là {ttl}.',
  'Destination is off-link, so the frame goes to the gateway MAC {mac}.': 'Đích nằm ngoài liên kết, nên frame được gửi tới MAC của gateway {mac}.',
  'Router · TTL expired': 'Router · TTL hết hạn',
  'TTL {ttl} → 0. Router drops the packet and sends an ICMP Time Exceeded message back.': 'TTL {ttl} → 0. Router loại bỏ packet và gửi ngược lại một thông điệp ICMP Time Exceeded.',
  'TTL {ttl} → {next}. NAT rewrites source {src} → {nat}; a new Ethernet header is written for the next link.': 'TTL {ttl} → {next}. NAT đổi nguồn {src} → {nat}; một header Ethernet mới được viết cho liên kết kế tiếp.',
  'Internet · TTL expired': 'Internet · TTL hết hạn',
  'TTL {ttl} → 0 at an Internet router. Packet discarded; ICMP Time Exceeded is returned.': 'TTL {ttl} → 0 tại một router trên Internet. Packet bị loại bỏ; ICMP Time Exceeded được gửi về.',
  'Routers forward the packet hop by hop toward {ip} using longest-prefix matching.': 'Các router chuyển tiếp packet từng chặng về phía {ip} bằng longest prefix match.',
  'Arrived at {ip}. {reply}.': 'Đã tới {ip}. {reply}.',
  /* scene */
  'echo': 'echo',
  'datagram': 'datagram',
  'SYN / GET': 'SYN / GET',
  'echo reply': 'echo reply',
  'UDP': 'UDP',
  'SYN-ACK': 'SYN-ACK',
  'ICMP error': 'lỗi ICMP',
  'Animated packet lab showing a packet travelling hop by hop through a small network': 'Phòng thí nghiệm packet động: một packet đi từng chặng qua một mạng nhỏ',
  'NAT · TTL': 'NAT · TTL',
  'MAC forwarding': 'chuyển tiếp theo MAC',
  /* status + page */
  'Sending…': 'Đang gửi…',
  'Delivered': 'Đã giao',
  'Time exceeded': 'Hết TTL',
  'Ready': 'Sẵn sàng',
  'Send a packet to see each hop, the changing addresses and the TTL.': 'Gửi một packet để xem từng chặng, các địa chỉ thay đổi và TTL.',
  'Interactive playground': 'Thực hành tương tác',
  'Build a packet, choose its destination and TTL, then watch it travel hop by hop. The inspector shows exactly which addresses change — and which do not.': 'Dựng một packet, chọn đích và TTL, rồi xem nó đi từng chặng. Bảng kiểm tra cho thấy chính xác địa chỉ nào thay đổi — và địa chỉ nào không.',
  'LIVE NETWORK': 'MẠNG TRỰC TIẾP',
  'A small network, one packet': 'Một mạng nhỏ, một packet',
  'Tip: try TTL 1 or 2 toward the web server to see ICMP Time Exceeded. Switches never decrement TTL — only routers do.': 'Mẹo: thử TTL 1 hoặc 2 khi gửi tới máy chủ web để thấy ICMP Time Exceeded. Switch không bao giờ giảm TTL — chỉ router mới giảm.',
  'Configure a packet': 'Cấu hình packet',
  'Destination': 'Đích',
  'Time to live': 'Time to live (TTL)',
  '64 · normal': '64 · bình thường',
  '16 · short': '16 · ngắn',
  '4 · shorter': '4 · ngắn hơn',
  '2 · expires at the Internet': '2 · hết hạn trên Internet',
  '1 · expires at the router': '1 · hết hạn tại router',
  'Send packet': 'Gửi packet',
  'Reset': 'Đặt lại',
  'Packet inspector': 'Kiểm tra packet',
  'Hop log': 'Nhật ký chặng'
};

const exercises = {
  /* views/exercises.js */
  'Networking pro!': 'Chuyên gia mạng!',
  'Solid understanding.': 'Hiểu bài vững vàng.',
  'A good start.': 'Khởi đầu tốt.',
  'Keep going — the lessons are here to help.': 'Cố lên — các bài học luôn ở đây để giúp bạn.',
  '{score} / {total} correct': 'Đúng {score} / {total}',
  'Your best so far: {best} / {total}. Review the answers below, or retry to beat your score.': 'Kết quả tốt nhất của bạn: {best} / {total}. Xem lại đáp án bên dưới, hoặc làm lại để phá kỷ lục.',
  'Review': 'Xem lại',
  'Correct answer: {answer}': 'Đáp án đúng: {answer}',
  'Try again': 'Làm lại',
  'Back to lessons': 'Về bài học',
  'Question {n} of {total}': 'Câu {n} / {total}',
  'Correct!': 'Chính xác!',
  'Not quite.': 'Chưa đúng.',
  'See results': 'Xem kết quả',
  'Next question': 'Câu tiếp theo',
  'Check what you know': 'Kiểm tra kiến thức',
  'Twelve quick questions across the whole course. Feedback arrives immediately, with an explanation for every answer.': 'Mười hai câu hỏi nhanh trải khắp khóa học. Bạn nhận phản hồi ngay, kèm lời giải thích cho từng đáp án.'
};

const reference = {
  /* views/reference.js */
  '{n} rows': '{n} dòng',
  '{n} terms': '{n} thuật ngữ',
  '{n} results': '{n} kết quả',
  'Nothing matched that search. Try “TTL”, “443”, “subnet” or “DNS”.': 'Không tìm thấy kết quả nào. Thử “TTL”, “443”, “subnet” hoặc “DNS”.',
  'Always at hand': 'Luôn trong tầm tay',
  'Ports, prefixes, layer maps, commands and the vocabulary of networking — searchable and ready to skim.': 'Port, prefix, bảng đối chiếu các tầng, lệnh và từ vựng ngành mạng — tìm kiếm được, sẵn sàng để lướt qua.',
  'Filter ports, terms, commands…': 'Lọc port, thuật ngữ, lệnh…',
  'Search reference': 'Tìm trong trang tra cứu'
};

export default { ...shell, ...kinds, ...tutorials, ...stack, ...encap, ...subnet, ...sequence, ...topology, ...playground, ...exercises, ...reference };
