# 维修网段的设备发现设备资料

诊断服务使用 DNS-SD 的 _gse-diag._tcp.local. 服务类型。各网络独立解释 PTR、SRV、TXT 和 A、AAAA，字段、名称压缩和记录的存活期按 RFC 6762、RFC 6763。样本记录链路 ID 和十六进制 DNS 报文。虚拟链路以独立的本地 UDP socket 表示，跨链路不假定 IP 唯一。TTL 单位秒。设备的响应端口取 SRV 字段，响应进程在 TCP 接入后交换 UTF-8 JSON 行。首条请求可以是 {"op":"identify"}，确认回执为 {"serial":"<铭牌号>","service":"gse-diag","session":"<设备生成的会话>"}。同站已有会话的检查仍走已连接的 socket，不能凭 mDNS 包替代。
设备清册中 gen 为 ipv4-only 的实现只响应 A 的查询，首次发现也需实际发送 PTR 查询。网络配置中的 datagramsPerSecond 是每条链路可用的发现查询预算，正常 TCP 诊断另计。缓存记录和 TCP 结果分别保存来源，归属本表登记的 link 不作为身份验证的替代。
样本有两种 PTR/A 查询及三组带 PTR、SRV、TXT、A 的发现回应，包括同名独立链路和记录撤离时的 TTL 0。DNS 报文名称可使用压缩指针。宣布事件的 ttl 是 PTR 存活时间，其余记录按实际报文各自读取。
诊断条目用 session 与 seq 定位，seq 从 1 开始，每个 JSON 行对应一个序号。支持接续的固件接受 {"op":"read","session":"<会话>","after":<序号>} 并兑现真实存在的续读，其余固件使用 {"op":"read"} 返回可以新建的诊断会话。通用条目包含 session、seq、message。不支持接续或历史已失时，响应的 reason 为 unsupported 或 missing。links 的 diagnosticBytesPerSecond 表示套接字采集的每链路预算。
