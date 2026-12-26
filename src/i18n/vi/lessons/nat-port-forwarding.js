/* NAT: Many Devices, One Address (src/data/lessons/nat-port-forwarding.js) */
export default {
  'NAT: Many Devices, One Address': 'NAT: Nhiều thiết bị, một địa chỉ',
  'Your whole home shares a single public IP address. Port numbers are what keeps everyone’s traffic apart.':
    'Cả nhà bạn dùng chung một địa chỉ IP công khai. Chính số port giữ cho lưu lượng của từng người không lẫn vào nhau.',
  'Why changing the address is not enough': 'Vì sao chỉ đổi địa chỉ là chưa đủ',
  'How the translation table works': 'Bảng chuyển đổi hoạt động thế nào',
  'How replies find their way back': 'Câu trả lời tìm đường về ra sao',
  'Letting connections in with port forwarding': 'Cho kết nối từ ngoài vào bằng port forwarding',
  'The price of NAT': 'Cái giá của NAT',
  'One address for all': 'Một địa chỉ cho tất cả',
  'Ten devices, one public address': 'Mười thiết bị, một địa chỉ công khai',
  'You already know that private addresses such as `192.168.1.10` never appear on the Internet, and that the router replaces them with its own public address. But that raises a question.':
    'Bạn đã biết các địa chỉ riêng như `192.168.1.10` không bao giờ xuất hiện trên Internet, và router thay chúng bằng địa chỉ công khai của mình. Nhưng điều đó đặt ra một câu hỏi.',
  'Two laptops open the same website at the same moment. To the server, both requests come from `203.0.113.7`. When two answers arrive at that address, **which laptop gets which?**':
    'Hai laptop mở cùng một trang web vào cùng lúc. Với máy chủ, cả hai yêu cầu đều đến từ `203.0.113.7`. Khi hai câu trả lời về tới địa chỉ đó, **laptop nào nhận cái nào?**',
  'An IP address names a house. To deliver to the right person inside, you need something more — and every TCP and UDP header already carries it: the **port**.':
    'Địa chỉ IP chỉ tới một ngôi nhà. Để giao đúng người bên trong, cần thêm một thứ nữa — và mọi header TCP và UDP đều mang sẵn nó: **port**.',
  'Two laptops behind one router send requests to the same web server': 'Hai laptop sau cùng một router gửi yêu cầu tới cùng một web server',
  'Laptop A': 'Laptop A',
  'Laptop B': 'Laptop B',
  'Home router': 'Router nhà',
  'Internet': 'Internet',
  'public addresses': 'địa chỉ công khai',
  'Web server': 'Web server',
  'from A': 'từ A',
  'from B': 'từ B',
  'to 203.0.113.7 — A or B?': 'tới 203.0.113.7 — A hay B?',
  'who gets the answer?': 'ai nhận câu trả lời?',
  'The table': 'Bảng chuyển đổi',
  'The router rewrites the port too': 'Router đổi luôn cả port',
  'When a packet leaves, the router replaces the source address **and picks a free source port**. It writes both versions into its **translation table**. This is NAPT, often called PAT or simply NAT.':
    'Khi một packet đi ra, router thay địa chỉ nguồn **và chọn một port nguồn còn trống**. Nó ghi cả hai phiên bản vào **bảng chuyển đổi**. Đây là NAPT, thường gọi là PAT hoặc đơn giản là NAT.',
  'Here both laptops happen to use port `51234`. That is no problem: outside, they become `40001` and `40002`, so every conversation stays unique.':
    'Ở đây cả hai laptop tình cờ dùng port `51234`. Không sao cả: ở bên ngoài, chúng thành `40001` và `40002`, nên mỗi cuộc trò chuyện vẫn là duy nhất.',
  'Inside': 'Bên trong',
  'Outside': 'Bên ngoài',
  'Talking to': 'Nói chuyện với',
  'Many routers keep the original port when it is free, and change it only if two devices collide.':
    'Nhiều router giữ nguyên port ban đầu nếu còn trống, và chỉ đổi khi hai thiết bị bị trùng.',
  'The router gives each laptop’s connection its own public port': 'Router cấp cho kết nối của mỗi laptop một port công khai riêng',
  'The way back': 'Đường về',
  'Replies are looked up in the table': 'Câu trả lời được tra trong bảng',
  'The server answers to `203.0.113.7:40002`. The router finds port 40002 in its table, writes `192.168.1.11:51234` back in as the destination, and passes the packet to laptop B.':
    'Máy chủ trả lời về `203.0.113.7:40002`. Router tìm thấy port 40002 trong bảng, ghi lại `192.168.1.11:51234` làm đích, rồi chuyển packet cho laptop B.',
  'Neither the laptop nor the server notices anything. Entries that stay unused are removed: after hours for TCP, but often after only a minute or so for UDP.':
    'Cả laptop lẫn máy chủ đều không nhận ra điều gì. Những mục không dùng tới sẽ bị xoá: sau nhiều giờ với TCP, nhưng thường chỉ sau khoảng một phút với UDP.',
  'Packet arrives for 203.0.113.7 : 40002': 'Packet tới cho 203.0.113.7 : 40002',
  'Look up 40002 → 192.168.1.11 : 51234': 'Tra 40002 → 192.168.1.11 : 51234',
  'Rewrite the destination, recompute the checksums': 'Ghi lại đích, tính lại checksum',
  'Forward to laptop B': 'Chuyển cho laptop B',
  '**Why apps send “keep-alives”:** chat apps and games send a tiny packet every few seconds so that their entry in the table does not disappear.':
    '**Vì sao ứng dụng gửi “keep-alive”:** ứng dụng chat và game gửi một gói nhỏ sau mỗi vài giây để mục của chúng trong bảng không biến mất.',
  'A reply to port 40002 is translated back to laptop B': 'Câu trả lời tới port 40002 được đổi ngược về laptop B',
  '40002 = laptop B ✓': '40002 = laptop B ✓',
  'Letting others in': 'Cho người khác vào',
  'What if the outside starts?': 'Nếu bên ngoài gọi trước thì sao?',
  'You run a game server at home on `192.168.1.20`. A friend connects to your public address, but no entry in the table matches, because nobody inside started this conversation. The router has no idea where to send the packet, and drops it.':
    'Bạn chạy một game server ở nhà tại `192.168.1.20`. Một người bạn kết nối tới địa chỉ công khai của bạn, nhưng không mục nào trong bảng khớp, vì không ai bên trong mở cuộc trò chuyện này. Router không biết gửi packet đi đâu, nên bỏ nó.',
  '**Port forwarding** is an entry you write by hand: “whatever arrives on port 25565 goes to `192.168.1.20`”. Give that machine a fixed address, or the rule will point at the wrong device one day.':
    '**Port forwarding** (mở port) là một mục do bạn tự ghi: “gì tới port 25565 thì chuyển cho `192.168.1.20`”. Hãy đặt địa chỉ cố định cho máy đó, nếu không sẽ có ngày quy tắc trỏ nhầm sang thiết bị khác.',
  'Port forwarding rule': 'Quy tắc port forwarding',
  'TCP  203.0.113.7:25565  →  192.168.1.20:25565': 'TCP  203.0.113.7:25565  →  192.168.1.20:25565',
  '**An open port is open to everyone.** Scanners find it within hours. Forward only what you need, and keep that service up to date.':
    '**Port đã mở là mở cho tất cả.** Các công cụ quét sẽ tìm ra nó trong vài giờ. Chỉ mở thứ bạn cần, và luôn cập nhật dịch vụ đó.',
  'Port forwarding sends an incoming connection to a game server inside the home network':
    'Port forwarding chuyển kết nối từ ngoài tới game server trong mạng gia đình',
  'Game server': 'Game server',
  'anyone': 'bất kỳ ai',
  'Friend': 'Bạn bè',
  '25565 → .20 · others ✕': '25565 → .20 · còn lại ✕',
  'The price': 'Cái giá',
  'A useful trick with side effects': 'Mẹo hữu ích nhưng có tác dụng phụ',
  'NAT bought IPv4 decades of extra life. But two people behind two NATs cannot simply call each other. Video calls and games ask a helper server, using **STUN**, what they look like from outside, and then both send at once to create the table entries. If that fails, a relay carries the traffic.':
    'NAT giúp IPv4 sống thêm hàng chục năm. Nhưng hai người ở sau hai NAT không thể gọi thẳng cho nhau. Cuộc gọi video và game phải hỏi một máy chủ trợ giúp, bằng **STUN**, xem từ bên ngoài trông mình thế nào, rồi cả hai cùng gửi để tạo mục trong bảng. Nếu không được, một máy chủ trung chuyển sẽ chở lưu lượng.',
  'Many mobile and some home providers go further with **carrier-grade NAT**: hundreds of customers share one public address. Your router then gets a `100.64.x.x` address, and port forwarding at home no longer works.':
    'Nhiều nhà mạng di động và một số nhà mạng cố định còn đi xa hơn với **carrier-grade NAT** (NAT cấp nhà mạng): hàng trăm khách hàng dùng chung một địa chỉ công khai. Khi đó router của bạn nhận địa chỉ `100.64.x.x`, và port forwarding ở nhà không còn tác dụng.',
  'What NAT gives': 'NAT mang lại',
  'Many devices share one address': 'Nhiều thiết bị dùng chung một địa chỉ',
  'Inside addresses can stay as they are': 'Địa chỉ bên trong có thể giữ nguyên',
  'Unasked-for connections are dropped': 'Kết nối không ai yêu cầu bị bỏ',
  'What NAT costs': 'NAT lấy đi',
  'No direct calls between two homes': 'Hai nhà không gọi thẳng cho nhau được',
  'The router must remember every connection': 'Router phải nhớ mọi kết nối',
  'Harder to trace who did what': 'Khó lần ra ai đã làm gì',
  '**NAT is not a firewall.** It blocks by accident, not by policy. Real protection comes from firewall rules.':
    '**NAT không phải tường lửa.** Nó chặn một cách tình cờ chứ không theo chính sách. Bảo vệ thật sự đến từ các quy tắc tường lửa.',
  'Two homes behind NAT need a helper server before they can talk directly':
    'Hai nhà ở sau NAT cần một máy chủ trợ giúp trước khi nói chuyện trực tiếp',
  'You': 'Bạn',
  'Your NAT': 'NAT của bạn',
  'STUN server': 'STUN server',
  'tells you your address': 'cho bạn biết địa chỉ',
  'Friend’s NAT': 'NAT của bạn bè',
  'who am I?': 'tôi là ai?',
  'direct ✓': 'trực tiếp ✓',
  'Recap': 'Tóm tắt',
  'NAT, wrapped up': 'Tổng kết NAT',
  'NAT lets a whole network appear as one address. The translation table, keyed by port, keeps the conversations apart and brings each reply home.':
    'NAT khiến cả một mạng xuất hiện như một địa chỉ. Bảng chuyển đổi, tra theo port, giữ các cuộc trò chuyện tách biệt và đưa mỗi câu trả lời về đúng nhà.',
  'You have now seen ports do two jobs. Next we look inside TCP itself: how it opens a connection, keeps bytes in order and recovers from loss.':
    'Bạn đã thấy port làm hai việc. Tiếp theo, ta nhìn vào bên trong TCP: nó mở kết nối, giữ đúng thứ tự byte và khắc phục mất gói thế nào.',
  'The router rewrites source address and, if needed, source port': 'Router đổi địa chỉ nguồn và, nếu cần, cả port nguồn',
  'A table maps each public port to one inside device': 'Một bảng ánh xạ mỗi port công khai tới một thiết bị bên trong',
  'Incoming connections need a port forwarding rule': 'Kết nối từ ngoài vào cần quy tắc port forwarding',
  'Two hosts behind NAT need help to connect directly': 'Hai host ở sau NAT cần trợ giúp để kết nối trực tiếp',
  'NAT is not a replacement for a firewall': 'NAT không thay thế được tường lửa',
  'Requests from two laptops leave through one address and the replies return correctly':
    'Yêu cầu từ hai laptop đi ra qua một địa chỉ và câu trả lời về đúng chỗ',
  'one address, many ports': 'một địa chỉ, nhiều port'
};
