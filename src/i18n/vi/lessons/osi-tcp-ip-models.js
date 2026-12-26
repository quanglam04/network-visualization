/* Lesson 2 · The OSI & TCP/IP Models (src/data/lessons/foundations.js) */
export default {
  'The OSI & TCP/IP Models': 'Mô hình OSI và TCP/IP',
  'Two ways to slice the same problem: how seven layers (or four) divide the work of moving data.':
    'Hai cách chia cùng một bài toán: bảy tầng (hoặc bốn tầng) chia nhau việc truyền dữ liệu ra sao.',

  /* goals */
  'Why network designers split the job into layers': 'Vì sao người thiết kế mạng chia công việc thành các tầng',
  'The seven layers of the OSI model': 'Bảy tầng của mô hình OSI',
  'The four layers of the TCP/IP model': 'Bốn tầng của mô hình TCP/IP',
  'How OSI and TCP/IP map onto each other': 'OSI và TCP/IP tương ứng với nhau thế nào',
  'Which devices and software live at which layer': 'Thiết bị và phần mềm nào nằm ở tầng nào',

  /* step 1 */
  'Why layers?': 'Vì sao chia tầng?',
  'Why split the network into layers?': 'Vì sao phải chia mạng thành các tầng?',
  'Moving data between two apps involves very different problems: encoding a picture, finding a server, surviving a lost packet, and sending voltage down a cable. Solving all of that in one blob would be impossible to change or reason about.':
    'Chuyển dữ liệu giữa hai ứng dụng kéo theo những bài toán rất khác nhau: mã hóa một bức ảnh, tìm ra máy chủ, xoay xở khi một packet (gói tin) bị mất, và truyền điện áp qua dây cáp. Dồn tất cả vào một khối duy nhất thì không thể sửa đổi, cũng khó mà hiểu nổi.',
  'A **layered model** gives each layer one clear job and a standard interface to the layers above and below. Each layer can be replaced without rewriting the others — Wi-Fi replaced Ethernet in your home without changing a single website.':
    '**Mô hình phân tầng** giao cho mỗi tầng một việc rõ ràng, kèm một giao diện chuẩn để làm việc với tầng trên và tầng dưới. Có thể thay một tầng mà không phải viết lại các tầng khác — Wi-Fi đã thay Ethernet trong nhà bạn mà không website nào phải thay đổi.',
  '**Insight.** Layering is separation of concerns. Each layer trusts the one below it and serves the one above it.':
    '**Ý chính.** Phân tầng là tách biệt trách nhiệm. Mỗi tầng tin vào tầng bên dưới và phục vụ tầng bên trên.',

  /* step 2 */
  'The 7-layer OSI model': 'Mô hình OSI 7 tầng',
  'The OSI reference model': 'Mô hình tham chiếu OSI',
  'The **Open Systems Interconnection (OSI)** model was published by ISO in 1984 as a universal reference. It has seven layers, numbered from 1 at the bottom to 7 at the top.':
    'Mô hình **Open Systems Interconnection (OSI)**, tức “kết nối các hệ thống mở”, được ISO công bố năm 1984 làm khung tham chiếu chung. Mô hình có bảy tầng, đánh số từ 1 ở dưới cùng đến 7 ở trên cùng.',
  'As data moves down the stack, each layer adds its own control information. The unit of data gets a new name at each stage — from **data** to **segment**, **packet**, **frame** and finally **bits**.':
    'Khi dữ liệu đi xuống qua các tầng, mỗi tầng thêm thông tin điều khiển của riêng mình. Ở mỗi chặng, đơn vị dữ liệu mang một tên mới — từ **dữ liệu** thành **segment** (đoạn), **packet**, **frame** (khung) và cuối cùng là **bit**.',
  '**Remember the order:** All People Seem To Need Data Processing — Application, Presentation, Session, Transport, Network, Data Link, Physical.':
    '**Mẹo nhớ thứ tự:** All People Seem To Need Data Processing (chữ cái đầu mỗi từ là một tầng) — Application, Presentation, Session, Transport, Network, Data Link, Physical.',
  'Layer': 'Tầng',
  'One-line job': 'Nhiệm vụ tóm tắt',
  '7 · Application': '7 · Application',
  '6 · Presentation': '6 · Presentation',
  '5 · Session': '5 · Session',
  '4 · Transport': '4 · Transport',
  '3 · Network': '3 · Network',
  '2 · Data Link': '2 · Data Link',
  '1 · Physical': '1 · Physical',
  'Services and interfaces for user programs': 'Dịch vụ và giao diện cho chương trình của người dùng',
  'Encoding, encryption, compression': 'Biểu diễn dữ liệu, mã hóa, nén',
  'Open, manage and close conversations': 'Mở, quản lý và đóng các phiên trao đổi',
  'End-to-end delivery, ports, reliability': 'Truyền đầu cuối, port, độ tin cậy',
  'Logical addressing and routing between networks': 'Địa chỉ logic và định tuyến (routing) giữa các mạng',
  'Frames and MAC addresses on one local link': 'Frame và địa chỉ MAC trên một liên kết cục bộ',
  'Raw bits on copper, fibre or radio': 'Bit thô trên cáp đồng, cáp quang hoặc sóng vô tuyến',

  /* step 3 */
  'The TCP/IP model': 'Mô hình TCP/IP',
  'The **TCP/IP model** is older than OSI: it grew out of research in the 1970s, and TCP/IP was already running the early Internet when OSI was published in 1984. It has just four layers, and it is what real software and hardware follow.':
    '**Mô hình TCP/IP** ra đời trước OSI: nó xuất phát từ nghiên cứu những năm 1970, và TCP/IP đã vận hành Internet thời đầu khi OSI được công bố năm 1984. Nó chỉ có bốn tầng, và là thứ mà phần mềm lẫn phần cứng thực tế tuân theo.',
  'The top three OSI layers are folded into a single **Application** layer, and the two lowest layers become **Network Access**. The middle layers, Transport and Internet, are almost identical to their OSI counterparts.':
    'Ba tầng trên cùng của OSI được gộp thành một tầng **Application** duy nhất, còn hai tầng thấp nhất trở thành **Network Access**. Hai tầng ở giữa, Transport và Internet, gần như giống hệt các tầng tương ứng bên OSI.',
  'Application — HTTP, DNS, SMTP, TLS: everything user-facing': 'Application — HTTP, DNS, SMTP, TLS: mọi thứ người dùng tiếp xúc',
  'Transport — TCP and UDP: which process, and how reliably': 'Transport — TCP và UDP: gửi cho tiến trình nào, tin cậy đến đâu',
  'Internet — IP and ICMP: best-effort delivery between networks': 'Internet — IP và ICMP: chuyển phát “cố gắng hết mức” (best-effort) giữa các mạng',
  'Network Access — Ethernet, Wi-Fi, ARP: putting bits on the medium': 'Network Access — Ethernet, Wi-Fi, ARP: đưa bit lên môi trường truyền',

  /* step 4 */
  'How they map': 'Cách hai mô hình khớp nhau',
  'How OSI and TCP/IP fit together': 'OSI và TCP/IP khớp với nhau thế nào',
  'The two models describe the same journey at different levels of detail. OSI is a teaching and design reference; TCP/IP is the working architecture of the Internet.':
    'Hai mô hình mô tả cùng một hành trình, ở hai mức chi tiết khác nhau. OSI là khung tham chiếu để giảng dạy và thiết kế; TCP/IP là kiến trúc đang thực sự vận hành Internet.',
  'Notice how the top three OSI layers all feed into one TCP/IP Application layer. In practice, a browser or TLS library may blend presentation, session and application concerns — which is exactly why TCP/IP keeps them together.':
    'Hãy để ý: cả ba tầng trên cùng của OSI đều dồn vào một tầng Application của TCP/IP. Trên thực tế, một trình duyệt hay thư viện TLS có thể làm lẫn các việc của presentation, session và application — đó chính là lý do TCP/IP gộp chúng lại.',
  'OSI layer': 'Tầng OSI',
  'TCP/IP layer': 'Tầng TCP/IP',
  'Example': 'Ví dụ',
  'Application · Presentation · Session': 'Application · Presentation · Session',
  'Application': 'Application',
  'HTTP, DNS, TLS, JPEG': 'HTTP, DNS, TLS, JPEG',
  'Transport': 'Transport',
  'TCP, UDP, QUIC': 'TCP, UDP, QUIC',
  'Network': 'Network',
  'Internet': 'Internet',
  'IP, ICMP': 'IP, ICMP',
  'Data Link · Physical': 'Data Link · Physical',
  'Network Access': 'Network Access',
  'Ethernet, Wi-Fi, fibre': 'Ethernet, Wi-Fi, cáp quang',

  /* step 5 */
  'Where each layer lives': 'Mỗi tầng nằm ở đâu',
  'Every host runs the whole stack, but network devices usually stop at a certain layer. A **router** works up to Layer 3: it reads IP addresses to choose a path. A **switch** works at Layer 2: it reads MAC addresses to forward frames on one link.':
    'Mọi host (máy đầu cuối) đều chạy đủ các tầng, còn thiết bị mạng thường chỉ dừng ở một tầng nhất định. **Router** (bộ định tuyến) làm việc đến tầng 3: nó đọc địa chỉ IP để chọn đường đi. **Switch** (bộ chuyển mạch) làm việc ở tầng 2: nó đọc địa chỉ MAC để chuyển tiếp frame trên một liên kết.',
  'A simple hub or a cable has no idea what the data means — it just repeats or carries signals at Layer 1. Keeping devices at the lowest layer that has the information they need makes the network faster and simpler.':
    'Một hub đơn giản hay một sợi cáp không hề biết dữ liệu nghĩa là gì — nó chỉ lặp lại hoặc truyền tín hiệu ở tầng 1. Cho mỗi thiết bị làm việc ở tầng thấp nhất mà vẫn có đủ thông tin nó cần sẽ giúp mạng nhanh hơn và đơn giản hơn.',
  '**Rule of thumb:** a device only needs to understand the layers that help it do its job.':
    '**Quy tắc chung:** một thiết bị chỉ cần hiểu những tầng giúp nó làm được việc của mình.',

  /* step 6 */
  'Recap': 'Tóm tắt',
  'Your two mental models': 'Hai mô hình tư duy của bạn',
  'OSI gives you seven tidy layers for understanding and troubleshooting. TCP/IP gives you the four layers the Internet actually runs on. You will use both names throughout the course.':
    'OSI cho bạn bảy tầng gọn gàng để hiểu vấn đề và xử lý sự cố. TCP/IP cho bạn bốn tầng mà Internet thực sự chạy trên đó. Bạn sẽ dùng cả hai cách gọi trong suốt khóa học.',
  'More important than the exact count is the habit: when a problem appears, ask **which layer is responsible?** That question will make every later lesson easier.':
    'Quan trọng hơn con số chính xác là thói quen: khi có sự cố, hãy hỏi **tầng nào chịu trách nhiệm?** Câu hỏi đó sẽ giúp mọi bài học sau dễ hơn.',
  'Layers divide the job and keep each part replaceable': 'Các tầng chia nhỏ công việc và giúp từng phần dễ thay thế',
  'OSI has 7 layers: Application down to Physical': 'OSI có 7 tầng: từ Application xuống Physical',
  'TCP/IP has 4 layers: Application, Transport, Internet, Network Access': 'TCP/IP có 4 tầng: Application, Transport, Internet, Network Access',
  'Data changes name as it descends: data → segment → packet → frame → bits': 'Dữ liệu đổi tên khi đi xuống: dữ liệu → segment → packet → frame → bit'
};
