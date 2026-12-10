# 外贸官网骨架（GitHub Pages 静态站）

这是一个**结构骨架**，不是可直接上线的成品。所有产品名称、规格、交期、证书、联系方式都标为「示例 / 待补」，需要你换成可核对的事实后再对外。

## 当前在七步的哪一步

1. 蓝图：已完成，见 `BLUEPRINT.md`
2. 地基：后台选定为 GitHub Pages；域名仍待你确认并在自己名下
3. 骨架：本目录（当前）
4. 血肉：首页 / 核心产品页 / 政策页的填充，待真实资料后继续
5. 素材：实拍图待补，禁止用 AI 造产品结构
6. 埋伏：搜索词已写进页面标题、路径、导航与 alt，细查留到 SEO 阶段
7. 验收：表单、统计、手机走查未完成前，不能对外宣称建好，更不能开广告

## 本地预览

在项目目录执行：

```bash
python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。所有页面都是静态 HTML，不需要安装依赖。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个**公有**仓库（例如 `your-company-site`），仓库在你自己账号下。
2. 把本目录的文件上传到仓库根目录（保持 `assets/` 层级）。
   - 可以用网页上传，也可以在终端执行（把地址换成你的仓库）：
     ```bash
     git init
     git add .
     git commit -m "Add trade site skeleton"
     git branch -M main
     git remote add origin https://github.com/<你的用户名>/<仓库名>.git
     git push -u origin main
     ```
3. 进入仓库 **Settings → Pages**。
4. Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`，保存。
5. 默认访问地址：`https://<你的用户名>.github.io/<仓库名>/`。
   - 若用用户名仓库 `<用户名>.github.io`，地址就是 `https://<用户名>.github.io/`。
6. 自有域名：在仓库根目录新建 `CNAME` 文件，内容只写你的域名（如 `www.example.com`），并在域名 DNS 里设置 CNAME 指向 `<用户名>.github.io`。域名必须在你自己名下，并启用 HTTPS。

> 顺序提醒：后台已经确定为 GitHub Pages，所以域名可以后续再接，不会重做页面结构；但接域名时要改 DNS，且域名必须是你自己的账号持有。

## 表单端点（接通询盘）

已选用 **FormSubmit.co**：免费、无需注册账号、无提交条数上限，留言直接进你的邮箱。

### 当前状态：已配置并用别名隐藏邮箱

表单 `action` 现在指向 FormSubmit 生成的随机别名，而不是裸邮箱：

```
action="https://formsubmit.co/a9750e73d364f41ce86decd2abf07cc7"
```

这个别名转发到 `cici@cnzhutai.com`，但邮箱地址不会出现在网页源码里，避免被垃圾机器人抓取。**不要把它改回邮箱地址**。

### 激活与验证（只需做一次）

1. 第一次在表单页提交时，FormSubmit 会发一封确认邮件到 `cici@cnzhutai.com`。
2. 到邮箱点邮件里的 **Activate Form** 链接，表单才算激活；激活前提交的留言会在激活后自动补发。
3. 激活邮件里给出的随机字符串就是上面的别名，已填好，无需再动。
4. 再提交一条测试：确认邮箱收到、浏览器跳到 `thank-you.html`。
5. 用**手机**再走一遍完整流程（手机端导航 + 提交 + 收到邮件）。

### 如果以后要换收件邮箱

去 FormSubmit 官网按新邮箱重新走一次"提交 → 收确认邮件 → 点 Activate Form"，它会生成一个新的别名；把新别名填进 `inquiry.html` 的 `action` 即可。**不要直接手改别名里的字符**，那不是有效地址。

### 已经配好的行为

- 邮件主题带来源：`New display stand inquiry - cnzhutai.com`，方便筛出官网询盘。
- 客户的工作邮箱会写入回复地址，你在邮箱里点「回复」就直接回到客户。
- 邮箱表格模板（`_template=table`）：字段对齐，便于阅读。
- 蜜罐字段（`_honey`）隐藏真实访客；FormSubmit 默认开启 reCAPTCHA 防垃圾。
- 提交成功后跳转到 `https://www.cnzhutai.com/thank-you.html`，这一页后续用于统计转化。

### 隐私

`privacy.html` 已写明表单收集哪些字段、交给 FormSubmit 处理、用途仅限回复询盘。上线前把「数据请求联系方式」的 TBD 换成真实邮箱。

## 待补清单（上线前逐项替换）

- [ ] 公司英文名、Logo、真实联系方式
- [ ] 产品实拍图与结构 / 规格图（主图必须真拍，不能用 AI 造结构）
- [ ] 真实切口：卖给谁、什么场景、不做什么（当前是示例）
- [ ] 可改规格范围、MOQ、交期、包装细节（向工厂确认后再写）
- [ ] 真实持有且可核验的证书：主体、编号、有效期、适用市场、查询地址；没有就不写
- [ ] 配送 / 关税 / 退货政策
- [ ] 隐私政策、条款（按目标市场要求）
- [ ] 表单端点与通知邮箱
- [ ] 网站统计与询盘事件、感谢页转化
- [ ] 多语言版本（当前仅英语）

## 以后你自己在哪改

- 改首页首屏：编辑 `index.html` 里 `id="hero"` 的区块。
- 加一个产品：复制 `product-display-stand.html` 改名，替换标题、规格表和图片路径。
- 改一句文案：在文件里搜索 `YOUR COMPANY` 或 `示例`；搜索词对应关系见 `BLUEPRINT.md`。
- 本地预览：在本目录运行 `python3 -m http.server 8000`，浏览器打开 `http://localhost:8000`。

## 还没做的事

追踪三件（全站统计 / 询盘事件 / 感谢页转化）尚未安装，且未用手机走通真实提交。**在补齐之前不要开始投广告。**
