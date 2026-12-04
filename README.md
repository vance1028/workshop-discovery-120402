# 维修网段的设备发现

维护诊断设备通过各自链路宣布服务。合成网段配置及抓包资料用于准备局部网络演练。

设备格式和单位参见 [设备资料](protocol.md)。合成数据在 `data/workshop.json`。

## 本机运行

使用 Node.js 22.14.0，依赖均来自 Node.js 自带模块。

- `npm ci --offline --ignore-scripts` 核对安装清单。
- `npm run inspect` 查看合成资料的分类和记录数量。也可给命令传入其他符合格式的 JSON 文件路径。
- `npm run build` 检查资料查看入口的 JavaScript 语法。
- `npm test` 校核设备资料与样本的关键关联。

## 容器运行

使用 `docker build -t workshop-discovery .` 创建同版本运行环境，再执行 `docker run --rm workshop-discovery` 校核合成资料。
