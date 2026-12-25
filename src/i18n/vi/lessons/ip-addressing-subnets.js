/* Lesson 6 · IP Addressing & Subnets (src/data/lessons/addressing.js) */
export default {
  'IP Addressing & Subnets': 'Địa chỉ IP & subnet',
  'Every interface gets an address — and a mask that splits it into a network part and a host part.':
    'Mỗi giao diện mạng có một địa chỉ — và một mask chia địa chỉ đó thành phần mạng và phần host.',

  /* goals */
  'What an IPv4 address really is': 'Địa chỉ IPv4 thực chất là gì',
  'Private addresses and NAT': 'Địa chỉ private và NAT',
  'Network bits vs. host bits': 'Bit mạng và bit host',
  'Subnetting a network by hand': 'Tự tay chia subnet cho một mạng',
  'Borrowing bits: the CIDR table': 'Mượn bit: bảng CIDR',
  'Putting subnets together': 'Ghép các subnet lại với nhau',

  /* step 1 */
  'Anatomy of an IP': 'Cấu tạo của một IP',
  'Every interface needs an address': 'Giao diện nào cũng cần một địa chỉ',
  'An **IPv4 address** is a 32-bit number written as four decimal octets, like `192.168.1.10`. Each octet is 8 bits, so the address is really a string of 32 ones and zeros: `11000000.10101000.00000001.00001010`.':
    '**Địa chỉ IPv4** là một số 32 bit, viết thành bốn octet thập phân, ví dụ `192.168.1.10`. Mỗi octet gồm 8 bit, nên thực chất địa chỉ là một chuỗi 32 số một và số không: `11000000.10101000.00000001.00001010`.',
  'The address belongs to an **interface**, not to the whole computer. A router has one IP address on every network it connects to — one for the LAN, another for the ISP link — which is exactly why it can sit between them.':
    'Địa chỉ thuộc về một **giao diện mạng** (interface), không phải cả chiếc máy. Một router (bộ định tuyến) có một địa chỉ IP trên mỗi mạng nó nối vào — một cho LAN, một cho liên kết tới nhà mạng (ISP) — chính vì vậy nó đứng được ở giữa các mạng.',
  'IPv4': 'IPv4',
  '32 bits, about 4.3 billion addresses, written as four dotted decimals.': '32 bit, khoảng 4,3 tỷ địa chỉ, viết thành bốn số thập phân ngăn bằng dấu chấm.',
  'IPv6': 'IPv6',
  '128 bits, written in hex with colons — enough for every grain of sand on Earth.': '128 bit, viết bằng hex ngăn bằng dấu hai chấm — đủ cho từng hạt cát trên Trái Đất.',
  'Interface': 'Interface',
  'One network attachment (Wi-Fi card, Ethernet port, router port) with its own address.': 'Một điểm gắn vào mạng (card Wi-Fi, port Ethernet, port của router) có địa chỉ riêng.',
  '4 octets × 8 bits = 32 bits': '4 octet × 8 bit = 32 bit',
  'A laptop and router have private addresses while the web server has a public address': 'Laptop và router có địa chỉ private, còn máy chủ web có địa chỉ public',
  'Laptop': 'Laptop',
  'Switch': 'Switch',
  'LAN': 'LAN',
  'Router': 'Router',
  'Internet': 'Internet',
  'public networks': 'các mạng public',
  'Web server': 'Máy chủ web',
  'private · 192.168.1.10': 'private · 192.168.1.10',
  'two interfaces, two IPs': 'hai interface, hai IP',
  'public · 93.184.216.34': 'public · 93.184.216.34',

  /* step 2 */
  'Private vs public': 'Private và public',
  'Some IPv4 ranges are reserved for **private networks**. They are reused in millions of homes and offices because they never appear on the public Internet: `10.0.0.0/8`, `172.16.0.0/12`, and `192.168.0.0/16`.':
    'Một số dải IPv4 được dành riêng cho **mạng private** (mạng riêng). Chúng được dùng lại ở hàng triệu gia đình và văn phòng vì không bao giờ xuất hiện trên Internet công cộng: `10.0.0.0/8`, `172.16.0.0/12` và `192.168.0.0/16`.',
  'When a private host talks to the Internet, the router performs **NAT** (Network Address Translation), swapping the private source address for the router’s public address. Returning packets are translated back. To the outside world, the whole home looks like one public IP.':
    'Khi một host (máy đầu cuối) dùng địa chỉ private nói chuyện với Internet, router thực hiện **NAT** (Network Address Translation — dịch địa chỉ mạng), đổi địa chỉ nguồn private thành địa chỉ public của router. Các packet (gói tin) trả về được dịch ngược lại. Với thế giới bên ngoài, cả ngôi nhà trông như một IP public duy nhất.',
  'Range': 'Dải địa chỉ',
  'CIDR': 'CIDR',
  'Typical use': 'Dùng cho',
  'Large enterprise networks': 'Mạng doanh nghiệp lớn',
  'Medium networks, Docker': 'Mạng cỡ vừa, Docker',
  'Home and small office LANs': 'LAN gia đình và văn phòng nhỏ',
  '**NAT in one line:** the router rewrites the source address on the way out and remembers the translation to send replies back.':
    '**NAT trong một câu:** router viết lại địa chỉ nguồn trên đường đi ra và ghi nhớ phép dịch đó để gửi phản hồi về đúng chỗ.',
  'Private addresses on the home LAN are translated to a public address at the router': 'Địa chỉ private trong LAN gia đình được router dịch sang một địa chỉ public',
  'src rewritten': 'đã đổi nguồn',
  'NAT: 192.168.1.10 → 203.0.113.7': 'NAT: 192.168.1.10 → 203.0.113.7',
  'private': 'private',
  'public Internet': 'Internet công cộng',

  /* step 3 */
  'Network vs host bits': 'Bit mạng và bit host',
  'Masking: street address vs house number': 'Mask: tên đường và số nhà',
  'A subnet mask splits the 32 bits into a **network part** (the street) and a **host part** (the house number). A `/24` mask, `255.255.255.0`, says the first 24 bits identify the network and the last 8 bits identify the host.':
    'Subnet mask (mặt nạ mạng con) chia 32 bit thành **phần mạng** (tên đường) và **phần host** (số nhà). Mask `/24`, tức `255.255.255.0`, nói rằng 24 bit đầu nhận diện mạng và 8 bit cuối nhận diện host.',
  'The network address is found with a bitwise **AND** between the IP address and the mask: every host bit becomes zero. The broadcast address sets every host bit to one. Try the interactive explorer — move the prefix slider and watch the bits change colour.':
    'Địa chỉ mạng được tính bằng phép **AND** từng bit giữa địa chỉ IP và mask: mọi bit host đều thành 0. Địa chỉ broadcast (quảng bá) thì đặt mọi bit host thành 1. Hãy thử công cụ tương tác — kéo thanh trượt prefix (tiền tố) và xem các bit đổi màu.',
  'network = IP AND mask    ·    host bits = 32 − prefix': 'mạng = IP AND mask    ·    bit host = 32 − prefix',
  'A /24 leaves 8 host bits → 2⁸ = 256 addresses': 'Một /24 để lại 8 bit host → 2⁸ = 256 địa chỉ',
  '**Try it:** the explorer below is live. Change the prefix, switch presets, and notice which bits flip from host (blue) to network (terracotta).':
    '**Thử xem:** công cụ bên dưới tương tác được. Đổi prefix, chuyển giữa các ví dụ có sẵn, và để ý những bit nào chuyển từ host (xanh) sang mạng (màu đất nung).',

  /* step 4 */
  'Subnetting by hand': 'Tự chia subnet',
  'Subnetting by hand: 192.168.1.0/24 → /26': 'Tự chia subnet: 192.168.1.0/24 → /26',
  'Your manager gives you `192.168.1.0/24` and asks for four smaller networks for four departments. You **borrow 2 bits** from the host part: `/24` becomes `/26`, leaving 6 host bits (64 addresses) per subnet.':
    'Sếp đưa bạn dải `192.168.1.0/24` và yêu cầu chia thành bốn mạng nhỏ hơn cho bốn phòng ban. Bạn **mượn 2 bit** từ phần host: `/24` thành `/26`, mỗi subnet còn 6 bit host (64 địa chỉ).',
  'Each /26 block has 62 usable hosts (64 minus the network and broadcast addresses). The four subnets are `192.168.1.0`, `.64`, `.128` and `.192` — all with mask `255.255.255.192`.':
    'Mỗi khối /26 có 62 host dùng được (64 trừ đi địa chỉ mạng và địa chỉ broadcast). Bốn subnet là `192.168.1.0`, `.64`, `.128` và `.192` — tất cả đều có mask `255.255.255.192`.',
  'Subnet': 'Subnet',
  'Usable hosts': 'Host dùng được',
  '.1 – .62 · 62 hosts': '.1 – .62 · 62 host',
  '.65 – .126 · 62 hosts': '.65 – .126 · 62 host',
  '.129 – .190 · 62 hosts': '.129 – .190 · 62 host',
  '.193 – .254 · 62 hosts': '.193 – .254 · 62 host',
  '**Classic exam trap:** 2⁶ = 64 addresses, but only 62 are usable. The first is the network address; the last is broadcast.':
    '**Bẫy kinh điển trong đề thi:** 2⁶ = 64 địa chỉ, nhưng chỉ 62 dùng được. Địa chỉ đầu là địa chỉ mạng; địa chỉ cuối là broadcast.',

  /* step 5 */
  'Borrowing bits': 'Mượn bit',
  'Borrowing bits: the CIDR cheat sheet': 'Mượn bit: bảng tra CIDR',
  'Borrowing host bits adds subnets but shrinks each one: every extra prefix bit **doubles the number of subnets** and **halves the hosts per subnet**. The table below is worth knowing by heart.':
    'Mượn bit host giúp có thêm subnet nhưng làm mỗi subnet nhỏ đi: mỗi bit prefix thêm vào **nhân đôi số subnet** và **giảm một nửa số host mỗi subnet**. Bảng dưới đây rất đáng để thuộc lòng.',
  'Notice the pattern: the mask always marks the boundary between the network and host portions. Once you know the prefix length, you can find the network, broadcast and usable range for any address.':
    'Để ý quy luật: mask luôn đánh dấu ranh giới giữa phần mạng và phần host. Khi đã biết độ dài prefix, bạn tìm được địa chỉ mạng, broadcast và dải dùng được cho bất kỳ địa chỉ nào.',
  'Prefix': 'Prefix',
  'Mask': 'Mask',
  'Addresses': 'Số địa chỉ',

  /* step 6 */
  'An IPv4 address is 32 bits; the prefix says how many belong to the network': 'Địa chỉ IPv4 dài 32 bit; prefix cho biết bao nhiêu bit thuộc về mạng',
  'Network address = IP AND mask; broadcast = all host bits set to 1': 'Địa chỉ mạng = IP AND mask; broadcast = mọi bit host đặt thành 1',
  'Usable hosts = 2^(host bits) − 2 (for prefixes up to /30)': 'Số host dùng được = 2^(số bit host) − 2 (với prefix đến /30)',
  'Borrowing one bit doubles subnets and halves hosts per subnet': 'Mượn một bit thì số subnet gấp đôi, số host mỗi subnet giảm một nửa',
  'Two hosts can talk directly only if they agree on the network part of the address. If they don’t, they must send traffic through a router — and that router needs one interface in each subnet.':
    'Hai host chỉ nói chuyện trực tiếp được khi phần mạng trong địa chỉ của chúng trùng nhau. Nếu không, chúng phải gửi lưu lượng qua một router — và router đó cần một interface trong mỗi subnet.',
  'You now have the addressing toolkit: an IP identifies an interface, a mask splits network from host, and a router joins the resulting subnets. Next we climb to Layer 4 to see how two programs carry on a reliable conversation.':
    'Giờ bạn đã có bộ đồ nghề về địa chỉ: IP nhận diện một interface, mask tách phần mạng khỏi phần host, và router nối các subnet tạo ra. Tiếp theo, ta leo lên tầng 4 để xem hai chương trình duy trì một cuộc trò chuyện tin cậy ra sao.',
  'Routers connect subnets; each interface belongs to exactly one of them': 'Router nối các subnet; mỗi interface thuộc về đúng một subnet',
  'A router connecting two subnets, one for each department': 'Router nối hai subnet, mỗi phòng ban một subnet',
  'Dept A': 'Phòng A',
  'Switch A': 'Switch A',
  'subnet .0/26': 'subnet .0/26',
  'one interface per subnet': 'mỗi subnet một interface',
  'Switch B': 'Switch B',
  'subnet .64/26': 'subnet .64/26',
  'Dept B': 'Phòng B',
  'via router': 'qua router',
  'routes between subnets': 'định tuyến giữa các subnet'
};
