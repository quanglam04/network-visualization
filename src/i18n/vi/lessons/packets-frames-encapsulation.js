/* Lesson 3 · Packets, Frames & Encapsulation (src/data/lessons/foundations.js) */
export default {
  'Packets, Frames & Encapsulation': 'Packet, frame & đóng gói',
  'How a message gets chopped up, wrapped in layer after layer of headers, and unwrapped at the other end.':
    'Một thông điệp được cắt nhỏ, bọc qua hết lớp header này đến lớp header khác, rồi được mở ra ở đầu bên kia như thế nào.',

  /* goals */
  'Why messages are split into packets': 'Vì sao thông điệp được chia thành packet',
  'What a header is for, and which headers exist': 'Header dùng để làm gì, và có những header nào',
  'How encapsulation adds a header at each layer': 'Đóng gói thêm header ở mỗi tầng ra sao',
  'How decapsulation strips headers on arrival': 'Mở gói gỡ header khi đến nơi ra sao',
  'The names of the data unit at every layer': 'Tên của đơn vị dữ liệu ở từng tầng',

  /* step 1 */
  'Messages become packets': 'Thông điệp thành packet',
  'Big messages travel in small envelopes': 'Thông điệp lớn đi trong phong bì nhỏ',
  'A web page, photo or video is too big to send in one piece. The sending computer splits it into **packets** — small chunks that can each find their own way across the network.':
    'Một trang web, bức ảnh hay video quá lớn để gửi trong một lần. Máy gửi chia nó thành các **packet** (gói tin) — những mẩu nhỏ, mỗi mẩu có thể tự tìm đường đi qua mạng.',
  'That is what lets links be shared: while your video packet waits, someone else’s message can slip onto the wire. Each chunk is numbered so the receiver can put the message back together, even if the chunks take different routes.':
    'Nhờ vậy các liên kết mới dùng chung được: trong lúc packet video của bạn chờ, thông điệp của người khác có thể chen lên đường truyền. Mỗi mẩu được đánh số để bên nhận ghép lại thông điệp, kể cả khi các mẩu đi theo những đường khác nhau.',
  '**Analogy:** shipping a bookshelf as numbered flat-pack boxes instead of one giant crate. Each box has a label and an order number.':
    '**Ví von:** gửi một chiếc kệ sách dưới dạng nhiều thùng phẳng có đánh số thay vì một thùng gỗ khổng lồ. Mỗi thùng có nhãn và số thứ tự.',

  /* step 2 */
  'What is a header?': 'Header là gì?',
  'A header is the label on the envelope': 'Header là nhãn dán trên phong bì',
  'A **header** is a small block of structured fields placed in front of the data. Different layers add different fields because they answer different questions — and a single frame carries several headers stacked one inside the other.':
    '**Header** (phần đầu) là một khối nhỏ gồm các trường có cấu trúc, đặt trước dữ liệu. Mỗi tầng thêm những trường khác nhau vì chúng trả lời những câu hỏi khác nhau — và một frame (khung) mang nhiều header lồng vào nhau.',
  'The Ethernet header gets the frame to the next device on the link. The IP header gets the packet across networks. The TCP header gets it to the right program and keeps the byte stream in order.':
    'Header Ethernet đưa frame tới thiết bị kế tiếp trên liên kết. Header IP đưa packet đi qua các mạng. Header TCP đưa nó tới đúng chương trình và giữ cho dòng byte đúng thứ tự.',
  'Header': 'Header',
  'Answers the question': 'Trả lời câu hỏi',
  'Ethernet (L2)': 'Ethernet (L2)',
  'Which device on this link gets the frame?': 'Thiết bị nào trên liên kết này nhận frame?',
  'IP (L3)': 'IP (L3)',
  'Which host, across which networks?': 'Host nào, qua những mạng nào?',
  'TCP (L4)': 'TCP (L4)',
  'Which program — and which byte comes next?': 'Chương trình nào — và byte nào đến tiếp theo?',

  /* step 3 */
  'Adding headers': 'Thêm header',
  'Encapsulation: down the stack': 'Đóng gói: đi xuống các tầng',
  '**Encapsulation** is the act of wrapping data in a layer’s header as it moves down the sending stack. The application hands over its data; TCP adds a header and calls the result a **segment**; IP wraps that in its own header to make a **packet**.':
    '**Đóng gói** (encapsulation) là việc bọc dữ liệu trong header của một tầng khi dữ liệu đi xuống qua các tầng ở bên gửi. Ứng dụng giao dữ liệu xuống; TCP thêm một header và gọi kết quả là **segment** (đoạn); IP bọc nó trong header của riêng mình để tạo thành **packet**.',
  'Finally, on the way out of the network card, the data-link layer adds an Ethernet header (and a checksum trailer) to produce a **frame**. Each layer treats everything it receives as an opaque payload to carry.':
    'Cuối cùng, trên đường ra khỏi card mạng, tầng data link thêm header Ethernet (và một trailer chứa checksum) để tạo thành **frame**. Mỗi tầng coi mọi thứ nhận được là một payload (dữ liệu mang theo) không cần nhìn vào bên trong, chỉ việc chở đi.',
  'Application → data': 'Application → dữ liệu',
  'Transport adds TCP header → segment': 'Transport thêm header TCP → segment',
  'Network adds IP header → packet': 'Network thêm header IP → packet',
  'Link adds Ethernet header + FCS → frame': 'Link thêm header Ethernet + FCS → frame',

  /* step 4 */
  'Removing headers': 'Gỡ header',
  'Decapsulation: up the stack': 'Mở gói: đi lên các tầng',
  'At the receiver the process runs in reverse. The network card checks the frame, strips the Ethernet header, and passes the **packet** up to IP. IP strips its header and hands the **segment** to TCP.':
    'Ở bên nhận, quá trình diễn ra ngược lại. Card mạng kiểm tra frame, gỡ header Ethernet và chuyển **packet** lên cho IP. IP gỡ header của mình và giao **segment** cho TCP.',
  'TCP uses its header to place the bytes in the right order and passes pure **data** to the application. Each layer only reads and removes its own header — it never needs to understand the layers above it.':
    'TCP dùng header của mình để xếp các byte đúng thứ tự và chuyển **dữ liệu** thuần cho ứng dụng. Mỗi tầng chỉ đọc và gỡ header của chính nó — không bao giờ cần hiểu các tầng bên trên.',
  '**Why it works:** each layer only reads its own header, so IP can run over Wi-Fi, fibre and even carrier pigeons without changing TCP.':
    '**Vì sao cách này hiệu quả:** mỗi tầng chỉ đọc header của mình, nên IP có thể chạy trên Wi-Fi, cáp quang, thậm chí cả bồ câu đưa thư mà không cần thay đổi TCP.',

  /* step 5 */
  'One frame, many labels': 'Một frame, nhiều nhãn',
  'The same bytes, seen four ways': 'Cùng những byte ấy, bốn cách nhìn',
  'Depending on who is looking, the same piece of data has a different name. A TCP **segment** is a payload to IP. An IP **packet** is a payload to Ethernet. Only the outermost frame exists on the wire.':
    'Tùy ai đang nhìn mà cùng một mẩu dữ liệu có tên khác nhau. Với IP, một **segment** TCP là payload. Với Ethernet, một **packet** IP là payload. Chỉ có frame ngoài cùng là thật sự tồn tại trên đường truyền.',
  'When you look at a capture in Wireshark, you are seeing this stack of headers. The tool happily shows you the Ethernet frame, the IP packet inside it, the TCP segment inside that, and finally the HTTP request at the centre.':
    'Khi xem một bản bắt gói trong Wireshark, bạn đang nhìn thấy chồng header này. Công cụ sẽ cho bạn xem frame Ethernet, packet IP bên trong nó, segment TCP bên trong packet, và cuối cùng là yêu cầu HTTP ở chính giữa.',
  'PDU': 'PDU',
  'Layer': 'Tầng',
  'Starts with…': 'Bắt đầu bằng…',
  'Data': 'Dữ liệu',
  '7 · Application': '7 · Application',
  'HTTP, DNS, or any app message': 'HTTP, DNS, hay bất kỳ thông điệp ứng dụng nào',
  'Segment': 'Segment',
  '4 · Transport': '4 · Transport',
  'TCP header': 'Header TCP',
  'Packet': 'Packet',
  '3 · Network': '3 · Network',
  'IP header': 'Header IP',
  'Frame': 'Frame',
  '2 · Data Link': '2 · Data Link',
  'Ethernet header … ends with FCS': 'Header Ethernet … kết thúc bằng FCS',

  /* step 6 */
  'Recap': 'Tóm tắt',
  'Wrapping and unwrapping': 'Đóng gói và mở gói',
  'Packets make big messages shareable. Headers carry the addressing and control information each layer needs. Encapsulation wraps data on the way down; decapsulation unwraps it on the way up.':
    'Packet giúp thông điệp lớn có thể dùng chung đường truyền. Header mang thông tin địa chỉ và điều khiển mà mỗi tầng cần. Đóng gói bọc dữ liệu trên đường đi xuống; mở gói tháo nó ra trên đường đi lên.',
  'Next time you see a packet in a network tool, picture the layers around it: an HTTP request inside a TCP segment, inside an IP packet, inside an Ethernet frame.':
    'Lần tới khi thấy một packet trong công cụ mạng, hãy hình dung các lớp bao quanh nó: một yêu cầu HTTP nằm trong segment TCP, nằm trong packet IP, nằm trong frame Ethernet.',
  'Messages are split into numbered packets': 'Thông điệp được chia thành các packet có đánh số',
  'Each layer adds a header with the fields it needs': 'Mỗi tầng thêm một header chứa các trường nó cần',
  'Encapsulation happens on send; decapsulation on receive': 'Đóng gói diễn ra khi gửi; mở gói diễn ra khi nhận',
  'PDU names: data → segment → packet → frame → bits': 'Tên PDU: dữ liệu → segment → packet → frame → bit'
};
