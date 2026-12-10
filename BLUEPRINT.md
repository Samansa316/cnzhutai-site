# 外贸官网蓝图（B 端示例）

- 路径：B 端（卖给公司）
- 切口：礼品店 / 柜台项目，可改尺寸的展示架；不做零售（**示例，待换成真实切口**）
- 目标市场 / 语言：欧美 / 英语，手机优先
- 主要来路：搜索
- 本站先做到：能询盘（不直接收款）
- 当前阶段：第三步「骨架」。第一步蓝图已完成；第二步「地基」中域名与表单后台仍待补。

> 蓝图中所有产品、规格、交期、证书均为结构占位，不是事实。上线前必须换成可核对内容。

## 页面清单 × 任务 × 按钮去向 × 锁定搜索词

| 页面 | 路径 | 这一页回答什么 | 主要按钮去向 | 锁进该页的搜索词 | 首屏必须说清的一句话（B 端） |
| --- | --- | --- | --- | --- | --- |
| 首页 | `index.html` | 给哪类公司做什么、能否改规格、如何拿报价 | 产品目录 / 询盘 | `custom display stands for retail counters` | We build custom-size display stands for gift shops and counter projects. |
| 产品目录 | `products.html` | 有哪些可改规格的展示架系列 | 核心产品页 / 询盘 | `counter display stand manufacturer`, `custom size display rack` | Browse counter display stand options and see what can be changed. |
| 核心产品页 | `product-display-stand.html` | 规格、可改项、起订与交期怎么问 | 询盘 / 资质页 | `adjustable counter display stand` | See the structure, size range and custom options, then request a quote. |
| 工厂 / 交付 | `capability.html` | 能做什么、在哪做、交期与起订怎么说 | 询盘 / 资质页 | `display stand factory lead time`, `MOQ display stands` | What we can produce, what can be changed, and how MOQ and lead time are confirmed. |
| 认证与资质 | `certifications.html` | 只列真实持有且可核验的证书 | 联系 / 询盘 | `verified display stand supplier`（具体证书词待真实证书补齐后锁定） | Certificates shown here must be held by us and verifiable. Currently 待补. |
| 询盘 | `inquiry.html` | 用最短表单拿到报价所需信息 | 提交 → 感谢页 | `request display stand quote` | Send counter width, quantity and target timing; we reply with MOQ and quote. |
| 感谢页 | `thank-you.html` | 确认提交成功，作为转化页 | 回首页 / 产品页 | 不锁词 | Your request is received. We will reply by email. |
| 配送与退货 | `shipping-returns.html` | 运费谁承担、关税、交期、退货条件 | 联系 / 询盘 | `display stand shipping lead time` | Shipping cost and destination duties are confirmed with the quote. |
| 联系方式 | `contact.html` | 邮箱与即时通讯，客人可直接找到你 | 询盘 | `contact display stand supplier` | Reach us by email or messaging; details 待补. |
| 隐私 | `privacy.html` | 按目标市场要求说明数据怎么用 | 首页 | 不锁词 | How we handle inquiry data. 待补正式条款。 |
| 条款 | `terms.html` | 报价、订单与责任的基本说明 | 首页 | 不锁词 | Terms of quotation and supply. 待补正式条款。 |
| 404 | `404.html` | 死链兜底，回到可用页面 | 首页 / 产品目录 | 不锁词 | Page not found — go back to products. |

## 暂不进骨架的页面

- 博客 / 文章：第四步「血肉」跑通首页、产品页、政策页之后再建。
- 关于我们品牌画册：B 端优先做「工厂 / 交付」和「资质」，不做只有情绪的故事页。
- 任何证书编号、客户评价、交期数字：没有可核对来源就不写。

## 模板改掉清单（上线前）

- [ ] 所有 `YOUR COMPANY` 换成真实公司名
- [ ] 产品实拍图替换所有「实拍图待补」占位块
- [ ] 示例文案换成真实切口与差异点
- [ ] MOQ / 交期 / 可改规格填真实值或「需向工厂确认」
- [ ] 证书页只放真实持有、可核验项；没有就保持待补
- [ ] 表单端点替换为自己的后台，提交落到自己邮箱
- [ ] 统计代码与感谢页转化装好（追踪三件）
- [ ] 用户自己完成一次修改并验证手机端
