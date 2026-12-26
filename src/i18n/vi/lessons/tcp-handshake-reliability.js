/* Lesson 9 · TCP: Handshake, Reliability & Teardown (src/data/lessons/transport.js) */
export default {
  'TCP: Handshake, Reliability & Teardown': 'TCP: handshake, độ tin cậy & đóng kết nối',
  'How TCP opens a connection, keeps bytes in order, recovers from loss and politely closes the conversation.':
    'TCP mở kết nối, giữ byte đúng thứ tự, khắc phục mất mát và lịch sự kết thúc cuộc trò chuyện ra sao.',

  /* goals */
  'The three-way handshake': 'Bắt tay ba bước',
  'Sequence and acknowledgement numbers': 'Số thứ tự và số xác nhận',
  'Retransmission after loss': 'Gửi lại sau khi mất',
  'Flow control and sliding windows': 'Kiểm soát luồng và cửa sổ trượt',
  'Reordering out-of-arrival data': 'Sắp xếp lại dữ liệu đến sai thứ tự',
  'The four-way teardown': 'Đóng kết nối bốn bước',
  'The full TCP lifecycle': 'Toàn bộ vòng đời TCP',

  /* step 1 */
  'Three-way handshake': 'Bắt tay ba bước',
  'Opening: the three-way handshake': 'Mở đầu: bắt tay ba bước',
  'TCP opens a connection with three small messages. The client sends **SYN** with an initial sequence number. The server replies **SYN-ACK**, acknowledging the client’s number and offering one of its own. The client sends **ACK** to confirm.':
    'TCP mở kết nối bằng ba thông điệp nhỏ. Client gửi **SYN** kèm số thứ tự ban đầu. Máy chủ trả lời **SYN-ACK**, xác nhận số của client và đưa ra số của riêng nó. Client gửi **ACK** để xác nhận.',
  'After these three steps both sides know the other is alive and have agreed on starting sequence numbers. Only then does the application get to send real data.':
    'Sau ba bước này, hai bên đều biết bên kia còn hoạt động và đã thống nhất số thứ tự bắt đầu. Chỉ khi đó ứng dụng mới được gửi dữ liệu thật.',
  ' SYN — client: “I want to connect. My sequence number starts here.”': ' SYN — client: “Tôi muốn kết nối. Số thứ tự của tôi bắt đầu từ đây.”',
  ' SYN-ACK — server: “I heard you. Mine starts here.”': ' SYN-ACK — server: “Tôi nghe rồi. Số của tôi bắt đầu từ đây.”',
  ' ACK — client: “Great, we’re connected.”': ' ACK — client: “Tốt, ta đã kết nối.”',
  '**Why three, not two?** Both sides must prove they can receive. A two-message exchange could be completed by a stale packet from an old connection.':
    '**Sao lại ba mà không phải hai?** Cả hai bên đều phải chứng minh mình nhận được. Một lượt trao đổi hai thông điệp có thể bị “hoàn tất” bởi một packet (gói tin) cũ từ kết nối trước.',
  'Client': 'Máy khách',
  'active opener': 'bên chủ động mở',
  'Server': 'Máy chủ',
  'passive listener': 'bên thụ động nghe',
  'TCP CONNECTION SETUP': 'THIẾT LẬP KẾT NỐI TCP',
  'The TCP three-way handshake: SYN, SYN-ACK, ACK': 'Bắt tay ba bước của TCP: SYN, SYN-ACK, ACK',
  'SYN · seq=100': 'SYN · seq=100',
  'client proposes an initial sequence number': 'client đề xuất số thứ tự ban đầu',
  'SYN-ACK · seq=300, ack=101': 'SYN-ACK · seq=300, ack=101',
  'server acknowledges and proposes its own': 'server xác nhận và đề xuất số của mình',
  'ACK · ack=301': 'ACK · ack=301',
  'connection established — both directions ready': 'đã thiết lập kết nối — cả hai chiều sẵn sàng',
  'Three messages, two sequence numbers, one working connection.': 'Ba thông điệp, hai số thứ tự, một kết nối chạy được.',

  /* step 2 */
  'Sequence & ACKs': 'Số thứ tự & ACK',
  'Sequence numbers and acknowledgements': 'Số thứ tự và xác nhận',
  'TCP does not number packets — it numbers **bytes**. A segment carries a sequence number for its first byte, and an acknowledgement number meaning “I have received everything up to (but not including) this byte.”':
    'TCP không đánh số packet — nó đánh số **byte**. Một segment (đoạn) mang số thứ tự của byte đầu tiên trong nó, và một số xác nhận có nghĩa “Tôi đã nhận mọi thứ cho tới (nhưng không gồm) byte này.”',
  'If the client sends bytes 1–100, the server replies `ACK 101`. That single number confirms a whole range. Because ACKs are cumulative, losing one ACK does not necessarily mean resending data.':
    'Nếu client gửi byte 1–100, máy chủ trả lời `ACK 101`. Chỉ một con số đó xác nhận cả một dải. Vì ACK mang tính tích lũy, mất một ACK chưa chắc phải gửi lại dữ liệu.',
  'Field': 'Trường',
  'Meaning': 'Ý nghĩa',
  'Sequence number': 'Số thứ tự',
  'Byte position of the first byte in this segment': 'Vị trí của byte đầu tiên trong segment này',
  'Acknowledgement number': 'Số xác nhận',
  'Next byte the receiver expects': 'Byte kế tiếp mà bên nhận chờ',
  'ACK flag': 'Cờ ACK',
  'Says the acknowledgement field is valid': 'Cho biết trường xác nhận có hiệu lực',
  'Window': 'Window',
  'How many bytes the receiver is willing to accept now': 'Số byte bên nhận sẵn lòng nhận ngay lúc này',
  'send bytes 1–100  →  receiver replies ACK 101': 'gửi byte 1–100  →  bên nhận trả lời ACK 101',
  '“I have 1–100. Send me 101 next.”': '“Tôi có 1–100 rồi. Gửi tiếp 101 nhé.”',
  'sends bytes': 'gửi byte',
  'acknowledges bytes': 'xác nhận byte',
  'BYTE-STREAM ACCOUNTING': 'KẾ TOÁN DÒNG BYTE',
  'Two data segments and two cumulative acknowledgements': 'Hai segment dữ liệu và hai xác nhận tích lũy',
  'data · seq=1 (100 B)': 'data · seq=1 (100 B)',
  'bytes 1–100 are on the wire': 'byte 1–100 đang trên đường truyền',
  'ACK · ack=101': 'ACK · ack=101',
  '“I have everything through byte 100.”': '“Tôi đã có đủ tới byte 100.”',
  'data · seq=101 (80 B)': 'data · seq=101 (80 B)',
  'next chunk starts where the last ended': 'phần tiếp bắt đầu nơi phần trước dừng',
  'ACK · ack=181': 'ACK · ack=181',
  'cumulative confirmation': 'xác nhận tích lũy',
  'Sequence numbers count bytes; ACKs name the next byte expected.': 'Số thứ tự đếm byte; ACK nêu byte kế tiếp đang chờ.',

  /* step 3 */
  'Retransmission': 'Gửi lại',
  'Recovering from a lost segment': 'Khắc phục một segment bị mất',
  'Packets get dropped on congested links. When a segment is missing, the segments after it still arrive, and the receiver answers each of them by repeating the ACK number of the gap. After several such **duplicate ACKs** — or after a **retransmission timeout** if nothing comes back — the sender sends the missing bytes again.':
    'Packet bị bỏ trên những liên kết tắc nghẽn. Khi thiếu một segment, các segment sau nó vẫn tới nơi, và bên nhận đáp lại mỗi segment bằng cách lặp lại số ACK của chỗ trống. Sau vài **duplicate ACK** (ACK trùng lặp) như vậy — hoặc sau **retransmission timeout** (hết thời gian chờ gửi lại) nếu không có gì quay về — bên gửi sẽ gửi lại các byte còn thiếu.',
  'The receiver uses sequence numbers to notice duplicates and discard them. From the application’s point of view the gap simply never existed.':
    'Bên nhận dùng số thứ tự để phát hiện bản trùng và loại bỏ chúng. Từ góc nhìn của ứng dụng, khoảng trống đó coi như chưa từng có.',
  '**Loss is normal.** TCP assumes the network is lossy and plans for it. That is why it keeps a copy of unacknowledged data until it hears back.':
    '**Mất mát là chuyện bình thường.** TCP coi mạng là nơi hay mất dữ liệu và chuẩn bị sẵn cho điều đó. Vì vậy nó giữ bản sao của dữ liệu chưa được xác nhận cho tới khi nhận được phản hồi.',
  'Segment seq=1 disappears somewhere in the network': 'Segment seq=1 biến mất đâu đó trong mạng',
  'Segment seq=101 arrives, so the receiver repeats ACK 1 (“still waiting for byte 1”)':
    'Segment seq=101 tới nơi, nên bên nhận lặp lại ACK 1 (“vẫn đang chờ byte 1”)',
  'Duplicate ACKs or a timeout make the sender retransmit seq=1':
    'Các ACK trùng lặp hoặc timeout khiến bên gửi gửi lại seq=1',
  'Receiver already holds bytes 101–200, so it jumps to ACK 201':
    'Bên nhận đã giữ sẵn byte 101–200, nên nhảy thẳng tới ACK 201',
  'sender': 'bên gửi',
  'receiver': 'bên nhận',
  'LOSS & RECOVERY': 'MẤT & KHÔI PHỤC',
  'A lost TCP segment is noticed through a repeated ACK, retransmitted and then acknowledged':
    'Một segment TCP bị mất được phát hiện nhờ ACK lặp lại, được gửi lại rồi được xác nhận',
  'data · seq=1': 'data · seq=1',
  'lost in transit — never arrives': 'mất trên đường — không bao giờ tới',
  'ACK · ack=1': 'ACK · ack=1',
  '“I am still waiting for byte 1.”': '“Tôi vẫn đang chờ byte 1.”',
  'retransmit · seq=1': 'gửi lại · seq=1',
  'duplicate ACKs or timeout — send it again':
    'ACK trùng lặp hoặc timeout — gửi lại',
  'gap filled — both segments confirmed':
    'đã lấp chỗ trống — xác nhận cả hai segment',
  'Keep a copy, watch for ACKs, resend when silence gets too long.': 'Giữ bản sao, chờ ACK, gửi lại khi im lặng quá lâu.',

  /* step 4 */
  'Flow control': 'Kiểm soát luồng',
  'Flow control: the sliding window': 'Kiểm soát luồng: cửa sổ trượt',
  'A fast server can easily overwhelm a phone. Every TCP acknowledgement includes a **window** — the number of bytes the receiver can currently buffer. The sender may only have that much **unacknowledged data in flight**.':
    'Một máy chủ nhanh dễ dàng làm quá tải một chiếc điện thoại. Mỗi xác nhận TCP đều kèm một **window** (cửa sổ) — số byte bên nhận hiện còn chứa được trong bộ đệm. Bên gửi chỉ được có tối đa chừng đó **dữ liệu đang bay chưa được xác nhận**.',
  'As the application reads data, the window slides open and the sender can transmit more. If the receiver is overloaded, it advertises a zero window and the sender pauses. This is **flow control**: protecting the receiver, not the network.':
    'Khi ứng dụng đọc dữ liệu, cửa sổ trượt mở ra và bên gửi được truyền thêm. Nếu bên nhận quá tải, nó báo cửa sổ bằng 0 và bên gửi tạm dừng. Đó là **flow control** (kiểm soát luồng): bảo vệ bên nhận, không phải bảo vệ mạng.',
  'in-flight ≤ receiver window': 'đang bay ≤ cửa sổ bên nhận',
  'The “window” advances as ACKs arrive — hence sliding window.': '“Cửa sổ” tiến lên khi ACK tới — vì thế gọi là cửa sổ trượt.',
  'Situation': 'Tình huống',
  'Receiver advertises': 'Bên nhận báo',
  'Sender does': 'Bên gửi làm gì',
  'Application reading fast': 'Ứng dụng đọc nhanh',
  'Large window': 'Cửa sổ lớn',
  'Sends many segments before waiting': 'Gửi nhiều segment rồi mới chờ',
  'Buffer almost full': 'Bộ đệm gần đầy',
  'Small window': 'Cửa sổ nhỏ',
  'Slows down, fewer segments in flight': 'Chậm lại, ít segment đang bay hơn',
  'Buffer full': 'Bộ đệm đầy',
  'Window = 0': 'Window = 0',
  'Stops sending until a window update arrives': 'Ngừng gửi cho tới khi có cập nhật cửa sổ',
  'Fast sender': 'Bên gửi nhanh',
  'server': 'máy chủ',
  'Slow receiver': 'Bên nhận chậm',
  'phone · window=2': 'điện thoại · window=2',
  'SLIDING WINDOW · WINDOW = 2 SEGMENTS': 'CỬA SỔ TRƯỢT · WINDOW = 2 SEGMENT',
  'A sender transmits two segments per window and waits for acknowledgements': 'Bên gửi truyền hai segment mỗi cửa sổ rồi chờ xác nhận',
  'segment 1 of window': 'segment 1 của cửa sổ',
  'data · seq=2': 'data · seq=2',
  'segment 2 of window — now full': 'segment 2 của cửa sổ — đã đầy',
  'ACK · ack=3 · win=2': 'ACK · ack=3 · win=2',
  'buffer drained — window slides forward': 'bộ đệm đã rút — cửa sổ trượt lên',
  'data · seq=3': 'data · seq=3',
  'sender may now continue': 'bên gửi giờ được gửi tiếp',
  'ACK · ack=4 · win=1': 'ACK · ack=4 · win=1',
  'receiver tightens the window': 'bên nhận thu hẹp cửa sổ',
  'The receiver controls the pace by advertising how much it can hold.': 'Bên nhận điều khiển nhịp độ bằng cách báo nó chứa được bao nhiêu.',

  /* step 5 */
  'Reordering': 'Sắp xếp lại',
  'Putting out-of-order data back together': 'Ghép lại dữ liệu đến sai thứ tự',
  'Packets on the Internet can take different paths and arrive out of order. TCP does not care: it buffers arriving segments and uses their sequence numbers to place each one in the right position.':
    'Packet trên Internet có thể đi những đường khác nhau và đến sai thứ tự. TCP không bận tâm: nó lưu các segment vừa tới vào bộ đệm và dùng số thứ tự để đặt từng cái vào đúng vị trí.',
  'There is a gap until the missing segment arrives. Once it does, TCP can hand a continuous block of bytes to the application. Duplicate segments are simply discarded.':
    'Sẽ có một khoảng trống cho tới khi segment còn thiếu đến. Khi nó tới, TCP có thể giao một khối byte liền mạch cho ứng dụng. Các segment trùng lặp đơn giản là bị loại bỏ.',
  '**The receiver reassembles.** Sequence numbers are the coordinates that let TCP rebuild the original byte stream, no matter how the pieces arrive.':
    '**Bên nhận ráp lại.** Số thứ tự là tọa độ giúp TCP dựng lại dòng byte ban đầu, bất kể các mảnh đến theo cách nào.',
  'Segment seq=3 arrives first — buffered, cannot be delivered yet.': 'Segment seq=3 đến trước — lưu vào bộ đệm, chưa giao được.',
  'Segment seq=1 arrives — still a gap at byte 2.': 'Segment seq=1 đến — vẫn còn trống ở byte 2.',
  'Segment seq=2 arrives — the gap is filled.': 'Segment seq=2 đến — khoảng trống đã được lấp.',
  'TCP delivers bytes 1–3 to the application in order.': 'TCP giao byte 1–3 cho ứng dụng theo đúng thứ tự.',
  'Sender': 'Bên gửi',
  'sends three segments': 'gửi ba segment',
  'Receiver': 'Bên nhận',
  'reassembles by sequence': 'ráp lại theo số thứ tự',
  'OUT-OF-ORDER ARRIVAL': 'ĐẾN SAI THỨ TỰ',
  'Three TCP segments arrive out of sequence and are reassembled': 'Ba TCP segment đến sai thứ tự và được ráp lại',
  'arrives: seq=3': 'đến: seq=3',
  'buffer it — still missing 1 and 2': 'lưu đệm — còn thiếu 1 và 2',
  'arrives: seq=1': 'đến: seq=1',
  'buffer it — still missing 2': 'lưu đệm — còn thiếu 2',
  'arrives: seq=2': 'đến: seq=2',
  'gap filled — deliver 1, 2, 3 in order': 'đã lấp trống — giao 1, 2, 3 đúng thứ tự',
  'ACK · ack=4': 'ACK · ack=4',
  '“Everything through byte 3 received.”': '“Đã nhận đủ tới byte 3.”',
  'TCP turns a messy packet stream back into one tidy byte stream.': 'TCP biến dòng packet lộn xộn trở lại thành một dòng byte gọn gàng.',

  /* step 6 */
  'Four-way teardown': 'Đóng bốn bước',
  'Closing: the four-way teardown': 'Kết thúc: đóng kết nối bốn bước',
  'Because a TCP connection is **full-duplex**, each side must close its own direction independently. The initiator sends **FIN**; the other side acknowledges it. It then sends its own **FIN**, which the initiator acknowledges.':
    'Vì kết nối TCP là **full-duplex** (song công toàn phần), mỗi bên phải tự đóng chiều của mình một cách độc lập. Bên khởi xướng gửi **FIN**; bên kia xác nhận. Sau đó bên kia gửi **FIN** của riêng nó, và bên khởi xướng xác nhận.',
  'The initiator waits a short **TIME_WAIT** period before fully forgetting the connection. That delay catches any late duplicates from the old conversation so they cannot be mistaken for a brand-new one.':
    'Bên khởi xướng chờ một khoảng **TIME_WAIT** ngắn trước khi quên hẳn kết nối. Khoảng chờ đó đón mọi bản trùng đến muộn của cuộc trò chuyện cũ để chúng không bị nhầm thành một cuộc trò chuyện mới.',
  'Client → FIN: “I’m done sending.”': 'Client → FIN: “Tôi gửi xong rồi.”',
  'Server → ACK: “I got your FIN.”': 'Server → ACK: “Tôi nhận được FIN của bạn.”',
  'Server → FIN: “I’m done sending too.”': 'Server → FIN: “Tôi cũng gửi xong rồi.”',
  'Client → ACK: “Got it — connection closed.”': 'Client → ACK: “Đã rõ — kết nối đã đóng.”',
  '**Half-close:** after the first FIN, the client can no longer send but can still receive. This is useful when one side finishes early.':
    '**Half-close (đóng một nửa):** sau FIN đầu tiên, client không gửi được nữa nhưng vẫn nhận được. Điều này hữu ích khi một bên xong việc sớm.',
  'initiates close': 'khởi xướng đóng',
  'closes other direction': 'đóng chiều còn lại',
  'TCP CONNECTION TEARDOWN': 'ĐÓNG KẾT NỐI TCP',
  'The TCP four-way teardown: FIN, ACK, FIN, ACK': 'Đóng kết nối bốn bước của TCP: FIN, ACK, FIN, ACK',
  'FIN · seq=181': 'FIN · seq=181',
  'client is done sending': 'client đã gửi xong',
  'ACK · ack=182': 'ACK · ack=182',
  'server acknowledges the FIN': 'server xác nhận FIN',
  'FIN · seq=520': 'FIN · seq=520',
  'server is done sending too': 'server cũng gửi xong',
  'ACK · ack=521': 'ACK · ack=521',
  'client enters TIME_WAIT, then closes': 'client vào TIME_WAIT, rồi đóng',
  'Two directions, two FINs — a clean goodbye.': 'Hai chiều, hai FIN — một lời tạm biệt gọn gàng.',

  /* step 7 */
  'Recap': 'Tóm tắt',
  'The whole TCP lifecycle': 'Toàn bộ vòng đời TCP',
  'TCP opens with a handshake, counts every byte, acknowledges ranges, retransmits losses, respects the receiver’s window, reassembles out-of-order pieces and finally closes both directions with a four-way teardown.':
    'TCP mở bằng handshake, đếm từng byte, xác nhận theo dải, gửi lại phần bị mất, tôn trọng cửa sổ của bên nhận, ráp lại các mảnh đến sai thứ tự và cuối cùng đóng cả hai chiều bằng bốn bước.',
  'That is a lot of machinery — but it is why a web page arrives intact even when the underlying packets take different paths, get delayed or occasionally disappear.':
    'Bộ máy khá đồ sộ — nhưng nhờ nó mà trang web đến nguyên vẹn, ngay cả khi các packet bên dưới đi đường khác nhau, bị trễ hay thỉnh thoảng biến mất.',
  'SYN → SYN-ACK → ACK opens the connection': 'SYN → SYN-ACK → ACK mở kết nối',
  'Sequence numbers count bytes; ACKs name the next expected byte': 'Số thứ tự đếm byte; ACK nêu byte kế tiếp đang chờ',
  'Lost segments are retransmitted after timeout or duplicate ACKs': 'Segment bị mất được gửi lại sau khi hết thời gian chờ hoặc khi có ACK trùng',
  'The receiver’s window controls how much can be in flight': 'Cửa sổ của bên nhận quyết định lượng dữ liệu được phép đang bay',
  'Out-of-order segments are buffered and reassembled': 'Segment đến sai thứ tự được lưu đệm và ráp lại',
  'FIN / ACK in each direction closes the connection': 'FIN / ACK ở mỗi chiều đóng kết nối',
  'A completed TCP conversation between a client and a server': 'Một cuộc trò chuyện TCP trọn vẹn giữa client và máy chủ',
  'TCP socket': 'TCP socket',
  'IP network': 'Mạng IP',
  'packets may reorder': 'packet có thể đảo thứ tự',
  'handshake · data': 'handshake · dữ liệu',
  'ACK · response': 'ACK · phản hồi',
  'SYN → ACK → data → FIN': 'SYN → ACK → dữ liệu → FIN',
  'loss · reorder · delay': 'mất · đảo · trễ',
  'reliable byte stream ✓': 'dòng byte tin cậy ✓',
  'data · seq=101': 'dữ liệu · seq=101',
  'arrives, but bytes 1–100 are missing': 'tới nơi, nhưng thiếu byte 1–100',
  'ACK · ack=201': 'ACK · ack=201'
};
