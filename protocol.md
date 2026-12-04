# 维修网段的设备发现设备资料

诊断服务使用 DNS-SD 的 _gse-diag._tcp.local. 服务类型。各网络独立解释 PTR、SRV、TXT 和 A、AAAA，字段、名称压缩和记录的存活期按 RFC 6762、RFC 6763。样本记录链路 ID 和十六进制 DNS 报文。虚拟链路以独立的本地 UDP socket 表示，跨链路不假定 IP 唯一。TTL 单位秒。设备的响应端口取 SRV 字段，响应进程在 TCP 接入后交换 UTF-8 JSON 行。首条请求可以是 {"op":"identify"}，确认回执为 {"serial":"<铭牌号>","service":"gse-diag","session":"<设备生成的会话>"}。同站已有会话的检查仍走已连接的 socket，不能凭 mDNS 包替代。
设备发展清册中 type 为 ipv4-only 的实现只响应 A 的查询，首次发现也需实际发送 PTR 查询。网络配置中的 datagramsPerSecond 是每条链路可用的发现查询预算，正常 TCP 诊断另计。缓存记录和 TCP 结果分别保存来源，归属本表登记的 link 不作为身份验证的替代。
