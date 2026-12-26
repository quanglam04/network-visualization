/* Lesson 11 · HTTP & TLS (src/data/lessons/apps.js) */
export default {
  'HTTP & TLS': 'HTTP & TLS',
  'The application protocol that asks for web pages, and the encryption layer that keeps the conversation private.':
    'Giao thức ứng dụng dùng để xin trang web, và lớp mã hóa giữ cho cuộc trò chuyện riêng tư.',

  /* goals */
  'How HTTP request and response work': 'Request và response của HTTP hoạt động ra sao',
  'What an HTTP message contains': 'Một thông điệp HTTP chứa những gì',
  'Why HTTPS is HTTP inside TLS': 'Vì sao HTTPS là HTTP nằm trong TLS',
  'The TLS handshake': 'TLS handshake',
  'Certificates and the chain of trust': 'Chứng chỉ và chuỗi tin cậy',

  /* step 1 */
  'Request & response': 'Request & response',
  'HTTP: one request, one response': 'HTTP: một request, một response',
  '**HTTP** is the language browsers and web servers use. The client sends a request describing what it wants and how; the server sends a response containing a status code, headers and usually a body.':
    '**HTTP** là ngôn ngữ mà trình duyệt và máy chủ web dùng. Client gửi một request (yêu cầu) mô tả nó muốn gì và muốn thế nào; máy chủ gửi lại một response (phản hồi) gồm mã trạng thái, các header (phần đầu) và thường có một body (phần thân).',
  'HTTP is **stateless**: each request stands on its own. Cookies, tokens and sessions are layered on top to remember who you are from one request to the next.':
    'HTTP là **stateless** (phi trạng thái): mỗi request đứng độc lập. Cookie, token và session được xếp thêm lên trên để nhớ bạn là ai từ request này sang request khác.',
  'Method': 'Phương thức',
  'What it asks for': 'Yêu cầu điều gì',
  'GET': 'GET',
  'Read a resource — a page, image or API result': 'Đọc một tài nguyên — trang, ảnh hay kết quả API',
  'POST': 'POST',
  'Submit data — a form or an API write': 'Gửi dữ liệu — một form hay một lệnh ghi API',
  'PUT / PATCH': 'PUT / PATCH',
  'Replace or modify a resource': 'Thay thế hoặc sửa một tài nguyên',
  'DELETE': 'DELETE',
  'Remove a resource': 'Xóa một tài nguyên',
  'HEAD': 'HEAD',
  'Like GET, but headers only': 'Như GET, nhưng chỉ lấy header',
  '**Status codes:** 2xx success · 3xx redirect · 4xx client error (404 = not found) · 5xx server error.':
    '**Mã trạng thái:** 2xx thành công · 3xx chuyển hướng · 4xx lỗi phía client (404 = không tìm thấy) · 5xx lỗi phía máy chủ.',
  'A browser sends a GET request and the server answers with 200 OK and HTML': 'Trình duyệt gửi một request GET và máy chủ trả lời 200 OK kèm HTML',
  'Browser': 'Trình duyệt',
  'makes requests': 'gửi request',
  'Internet': 'Internet',
  'TCP + IP': 'TCP + IP',
  'Web server': 'Máy chủ web',
  'serves files': 'phục vụ file',
  'GET /index.html': 'GET /index.html',
  '200 OK · HTML': '200 OK · HTML',
  'TCP · port 80 or 443': 'TCP · port 80 hoặc 443',

  /* step 2 */
  'Inside HTTP': 'Bên trong HTTP',
  'Inside an HTTP message': 'Bên trong một thông điệp HTTP',
  'Both requests and responses start with a short **start line**, followed by **headers** as key-value pairs, a blank line, and an optional **body**. The headers describe things like content type, length, caching rules and language preferences.':
    'Cả request lẫn response đều bắt đầu bằng một **dòng mở đầu** (start line) ngắn, tiếp theo là các **header** dạng cặp khóa–giá trị, một dòng trống, và một **body** không bắt buộc. Header mô tả những thứ như kiểu nội dung, độ dài, quy tắc cache và ngôn ngữ ưa thích.',
  'HTTP/1.1 sends each message as readable text. HTTP/2 and HTTP/3 keep the same semantics but use binary framing and multiplex many requests over one connection — much faster for modern pages with dozens of resources.':
    'HTTP/1.1 gửi mỗi thông điệp dưới dạng văn bản đọc được. HTTP/2 và HTTP/3 giữ nguyên ý nghĩa nhưng đóng khung nhị phân và ghép nhiều request trên cùng một kết nối — nhanh hơn hẳn cho những trang hiện đại có hàng chục tài nguyên.',
  'HTTP request': 'Request HTTP',
  'HTTP response': 'Response HTTP',
  'GET /index.html HTTP/1.1': 'GET /index.html HTTP/1.1',
  'Host: www.example.com': 'Host: www.example.com',
  'User-Agent: Mozilla/5.0 …': 'User-Agent: Mozilla/5.0 …',
  'Accept: text/html': 'Accept: text/html',
  '(no body)': '(không có body)',
  'HTTP/1.1 200 OK': 'HTTP/1.1 200 OK',
  'Content-Type: text/html; charset=utf-8': 'Content-Type: text/html; charset=utf-8',
  'Content-Length: 1487': 'Content-Length: 1487',
  'Cache-Control: max-age=3600': 'Cache-Control: max-age=3600',
  '<!doctype html><html>…': '<!doctype html><html>…',
  'HTTP client': 'HTTP client',
  'HTTP server': 'HTTP server',
  'HTTP MESSAGE EXCHANGE': 'TRAO ĐỔI THÔNG ĐIỆP HTTP',
  'An HTTP GET request with headers and a 200 OK response with headers and a body': 'Một request HTTP GET có header và một response 200 OK có header và body',
  'start line + Host, Accept, User-Agent…': 'dòng mở đầu + Host, Accept, User-Agent…',
  '200 OK': '200 OK',
  'Content-Type, Cache-Control + HTML body': 'Content-Type, Cache-Control + body HTML',
  'GET /style.css': 'GET /style.css',
  'another request on the same connection': 'request khác trên cùng kết nối',
  'Same simple idea for every resource: ask, answer, repeat.': 'Cùng một ý đơn giản cho mọi tài nguyên: hỏi, đáp, lặp lại.',

  /* step 3 */
  'HTTPS': 'HTTPS',
  'HTTPS is HTTP inside a locked box': 'HTTPS là HTTP trong một chiếc hộp có khóa',
  'Plain HTTP sends everything in readable text — anyone on the path can see the request and change it. **HTTPS** runs HTTP inside **TLS** (Transport Layer Security), which encrypts the messages and verifies the identity of the server.':
    'HTTP thường gửi mọi thứ dưới dạng văn bản đọc được — bất kỳ ai trên đường đi đều thấy request và sửa được nó. **HTTPS** chạy HTTP bên trong **TLS** (Transport Layer Security), giao thức mã hóa thông điệp và xác minh danh tính máy chủ.',
  'The URL still describes the same HTTP request; only the transport changes. On the network an observer can usually still see *which* server you connect to and roughly *when*, but not the pages, form data or cookies you exchange.':
    'URL vẫn mô tả đúng request HTTP đó; chỉ cách vận chuyển thay đổi. Trên mạng, người quan sát thường vẫn thấy bạn kết nối tới máy chủ *nào* và khoảng *khi nào*, nhưng không thấy các trang, dữ liệu form hay cookie bạn trao đổi.',
  'HTTP · port 80': 'HTTP · port 80',
  'Plaintext headers and body': 'Header và body ở dạng văn bản thô',
  'No server identity check': 'Không kiểm tra danh tính máy chủ',
  'Anyone can read or modify traffic': 'Ai cũng đọc hoặc sửa được lưu lượng',
  'HTTPS · port 443': 'HTTPS · port 443',
  'Encrypted with TLS': 'Mã hóa bằng TLS',
  'Certificate verifies the server': 'Chứng chỉ xác minh máy chủ',
  'Tampering is detected': 'Phát hiện được việc sửa đổi',
  '**Mental model:** HTTP is the letter; TLS is the sealed, tracked envelope. The post office still knows where it goes, but not what it says.':
    '**Hình dung:** HTTP là lá thư; TLS là phong bì dán kín, có theo dõi. Bưu điện vẫn biết thư đi đâu, nhưng không biết trong thư viết gì.',
  'An encrypted HTTPS request travels across the Internet to the web server': 'Một request HTTPS đã mã hóa đi qua Internet tới máy chủ web',
  '🔒 GET /': '🔒 GET /',
  '🔒 200 OK': '🔒 200 OK',
  'HTTP inside TLS': 'HTTP trong TLS',
  '🔒 encrypted · port 443': '🔒 đã mã hóa · port 443',
  'certificate verified ✓': 'chứng chỉ hợp lệ ✓',

  /* step 4 */
  'TLS handshake': 'TLS handshake',
  'Before any encrypted HTTP can flow, the browser and server agree on how to protect it. The client sends **ClientHello** with the cipher suites it supports and its half of a key exchange. The server answers with **ServerHello**: its choice of cipher and the other half. From these two messages both sides compute the same secret.':
    'Trước khi HTTP mã hóa có thể chạy, trình duyệt và máy chủ thống nhất cách bảo vệ nó. Client gửi **ClientHello** kèm các bộ mã hóa nó hỗ trợ và một nửa của phần trao đổi khóa. Máy chủ đáp bằng **ServerHello**: bộ mã hóa được chọn và nửa còn lại. Từ hai thông điệp này, hai bên tính ra cùng một bí mật.',
  'Everything after that is already encrypted, including the server’s **certificate**. The browser verifies it, and each side sends a **Finished** message to prove that nothing was tampered with. This is TLS 1.3, which needs only one round trip; TLS 1.2 needed two and showed the certificate in the clear.':
    'Mọi thứ sau đó đã được mã hóa, kể cả **chứng chỉ** của máy chủ. Trình duyệt xác minh nó, và mỗi bên gửi một thông điệp **Finished** để chứng minh không có gì bị can thiệp. Đây là TLS 1.3, chỉ cần một vòng khứ hồi; TLS 1.2 cần hai vòng và để lộ chứng chỉ ở dạng rõ.',
  'ClientHello — supported ciphers and the client’s key share':
    'ClientHello — các bộ mã hóa hỗ trợ và phần khóa của client',
  'ServerHello — chosen cipher and the server’s key share':
    'ServerHello — bộ mã hóa được chọn và phần khóa của máy chủ',
  'Both sides compute the same secret; encryption starts':
    'Hai bên tính ra cùng một bí mật; bắt đầu mã hóa',
  'Certificate and Finished from the server — the browser verifies them':
    'Chứng chỉ và Finished từ máy chủ — trình duyệt xác minh chúng',
  'Finished from the browser — encrypted HTTP can begin':
    'Finished từ trình duyệt — HTTP mã hóa có thể bắt đầu',
  'TLS client': 'TLS client',
  'TLS server': 'TLS server',
  'TLS 1.3 HANDSHAKE': 'TLS 1.3 HANDSHAKE',
  'The TLS 1.3 handshake: ClientHello and ServerHello with key shares, then the encrypted certificate and Finished':
    'Bắt tay TLS 1.3: ClientHello và ServerHello kèm phần khóa, rồi chứng chỉ được mã hóa và Finished',
  'Finished':
    'Finished',
  'supported ciphers · half of the key exchange':
    'các bộ mã hóa hỗ trợ · một nửa phần trao đổi khóa',
  'ServerHello + key share':
    'ServerHello + phần khóa',
  'chosen cipher · both sides now have the same keys':
    'bộ mã hóa được chọn · hai bên giờ có cùng khóa',
  'Certificate · Finished':
    'Chứng chỉ · Finished',
  'certificate verified ✓ — chain leads to a trusted root':
    'đã xác minh chứng chỉ ✓ — chuỗi dẫn tới root tin cậy',
  'already encrypted':
    'đã được mã hóa',
  'ClientHello + key share':
    'ClientHello + phần khóa',
  'encrypted GET /': 'GET / đã mã hóa',
  'HTTP now travels inside TLS records': 'HTTP giờ đi bên trong các record TLS',
  'A few messages of setup, then a fast encrypted channel.': 'Vài thông điệp thiết lập, rồi một kênh mã hóa nhanh.',

  /* step 5 */
  'Certificates & trust': 'Chứng chỉ & tin cậy',
  'A TLS certificate binds a **domain name** to a **public key** and is signed by a **Certificate Authority (CA)**. Your browser has a built-in list of trusted root CAs. If the signature chain checks out and the name matches, the browser trusts the connection.':
    'Chứng chỉ TLS gắn một **tên miền** với một **khóa công khai** và được ký bởi một **Certificate Authority (CA — tổ chức cấp chứng chỉ)**. Trình duyệt của bạn có sẵn danh sách các root CA tin cậy. Nếu chuỗi chữ ký hợp lệ và tên khớp, trình duyệt tin tưởng kết nối.',
  'A certificate also has a validity window and a revocation status. If a site presents an expired, self-signed or wrong-name certificate, you get a warning — that warning is your browser refusing to be fooled.':
    'Chứng chỉ còn có thời hạn hiệu lực và trạng thái thu hồi. Nếu một trang đưa ra chứng chỉ hết hạn, tự ký hoặc sai tên, bạn sẽ thấy cảnh báo — cảnh báo đó là trình duyệt từ chối bị lừa.',
  'Certificate field': 'Trường của chứng chỉ',
  'What it says': 'Nội dung',
  'Subject': 'Subject',
  'Which domain the certificate is for': 'Chứng chỉ dành cho tên miền nào',
  'Issuer': 'Issuer',
  'Which CA signed it': 'CA nào đã ký',
  'Public key': 'Khóa công khai',
  'Used to establish the shared secret': 'Dùng để thiết lập bí mật chung',
  'Not before / after': 'Not before / after',
  'Validity window': 'Khoảng thời gian hiệu lực',
  'Signature': 'Chữ ký',
  'Proof the CA vouched for these fields': 'Bằng chứng CA đã bảo đảm cho các trường này',
  '**Trust is not the same as honesty.** A valid certificate proves you reached the right domain — not that the site itself is trustworthy.':
    '**Tin cậy không đồng nghĩa với trung thực.** Chứng chỉ hợp lệ chứng minh bạn đã tới đúng tên miền — chứ không chứng minh bản thân trang đó đáng tin.',
  'A browser verifies a web server certificate by following a chain to a trusted certificate authority': 'Trình duyệt xác minh chứng chỉ của máy chủ web bằng cách lần theo chuỗi tới một CA tin cậy',
  'has trusted root CAs': 'có sẵn root CA tin cậy',
  'presents certificate': 'đưa ra chứng chỉ',
  'Certificate Authority': 'Certificate Authority',
  'signs certificates': 'ký chứng chỉ',
  'certificate': 'chứng chỉ',
  'chain verified ✓': 'chuỗi hợp lệ ✓',
  'CN = www.example.com': 'CN = www.example.com',
  'trusted root': 'root tin cậy',

  /* step 6 */
  'Recap': 'Tóm tắt',
  'HTTP and TLS, wrapped up': 'Tổng kết HTTP và TLS',
  'HTTP defines the conversation — methods, status codes, headers and bodies. TLS protects it — verifying the server and encrypting everything that crosses the network.':
    'HTTP định nghĩa cuộc trò chuyện — phương thức, mã trạng thái, header và body. TLS bảo vệ nó — xác minh máy chủ và mã hóa mọi thứ đi qua mạng.',
  'You now know what happens after DNS returns an IP address, and how a conversation stays private. But a page consists of dozens of files. Next we see how three versions of HTTP fetch them all, and why the newest one left TCP behind.':
    'Giờ bạn đã biết điều gì xảy ra sau khi DNS trả về địa chỉ IP, và cuộc trò chuyện được giữ kín ra sao. Nhưng một trang gồm hàng chục file. Tiếp theo ta xem ba phiên bản HTTP tải tất cả thế nào, và vì sao phiên bản mới nhất rời bỏ TCP.',
  'HTTP is a stateless request/response protocol': 'HTTP là giao thức request/response phi trạng thái',
  'Methods say what to do; status codes say how it went': 'Phương thức nói cần làm gì; mã trạng thái nói kết quả ra sao',
  'HTTPS is HTTP carried inside a TLS-encrypted channel': 'HTTPS là HTTP đi bên trong một kênh mã hóa bằng TLS',
  'TLS agrees on a cipher and keys, then verifies the certificate':
    'TLS thống nhất bộ mã hóa và khóa, rồi xác minh chứng chỉ',
  'The certificate chain ties the site’s name to a trusted CA': 'Chuỗi chứng chỉ gắn tên của trang với một CA tin cậy',
  'A browser and server maintain a complete encrypted HTTPS conversation': 'Trình duyệt và máy chủ duy trì trọn một cuộc trò chuyện HTTPS đã mã hóa',
  '🔒 request': '🔒 request',
  '🔒 response': '🔒 response',
  'GET / → 200 OK → render': 'GET / → 200 OK → hiển thị',
  'TCP · IP · TLS': 'TCP · IP · TLS',
  'certificate ✓ · encrypted ✓': 'chứng chỉ ✓ · mã hóa ✓'
};
