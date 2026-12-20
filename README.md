<p align="center">
  <a href="icon/Chroma/README.md"><img src="icon/Chroma/Prism/guge-Google-Prism-Chroma.png" width="44" alt="Google"><img src="icon/Chroma/Prism/naifei-wangfei-Netflix-Wide-Prism-Chroma.png" width="44" alt="Netflix"><img src="icon/Chroma/Prism/biancheng-Codex-Prism-Chroma.png" width="44" alt="Codex"><img src="icon/Chroma/Prism/dianbao-zhifeiji-Telegram-Prism-Chroma.png" width="44" alt="Telegram"><img src="icon/Chroma/Prism/weixin-WeChat-Prism-Chroma.png" width="44" alt="微信"><img src="icon/Chroma/Prism/pingguo-Apple-Prism-Chroma.png" width="44" alt="Apple"></a>
</p>

<h1 align="center">Surge 资源库</h1>

<p align="center">
  <a href="#图标订阅"><strong>图标订阅</strong></a>　 · 　<a href="#ai-分流"><strong>AI 分流</strong></a>　 · 　<a href="#小程序去广告"><strong>小程序去广告</strong></a>
</p>

为策略组挑选图标，让 AI 服务走指定线路，或过滤微信小程序广告。三类资源都能单独添加到现有的 Surge 配置中。

## 图标订阅

复制下表中的 **JSON 链接**，粘贴到 Surge 图标库的订阅入口。想同时使用彩色图标和地区旗帜，选 **Chroma + Flags** 即可。

| 图标库 | 数量 | 图标风格 | 订阅 |
| :--- | ---: | :--- | :--- |
| [Chroma](icon/Chroma/README.md) | 578 | 彩色应用与策略图标，含 284 款 Prism 青粉渐变 | [彩色版 JSON](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Chroma/QureChroma-All.json) |
| [Light](icon/README.md) | 284 | 透明底白色图标，适合深色背景 | [白色版 JSON](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/QureLight-All.json) |
| [Ink](icon/Ink/README.md) | 1,043 | 白色主体带浅阴影，含地区简称和旗帜 | [阴影版 JSON](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Ink/QureInk-All.json) |
| [Slate](icon/Slate/README.md) | 1,043 | 蓝灰色图标，适合经常切换深浅主题的用户 | [日夜版 JSON](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Slate/QureSlate-All.json) |
| [Flags](icon/README.md#完整国旗) | 1,012 | 253 个国家和地区，每个提供 4 种旗帜样式 | [国旗版 JSON](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/QureFlags-All.json) |

**搜索技巧**　输入 `biancheng` 找 Codex，输入 `Prism` 找页头的渐变款。搜索 `xianggang` 可查看香港相关图标，`HK-Square` 可直接定位圆角方旗。

<details>
<summary>查看彩色图标、深浅背景和国旗效果</summary>

![Chroma 彩色图标在深浅背景上的效果](icon/Chroma/preview.png)

![Prism 渐变图标及策略组名称搭配](icon/Chroma/prism-preview.png)

![同一地区的四种旗帜样式](icon/flags-preview.png)

</details>

## AI 分流

[AI.list](rule/AI.list) 收录 Claude、Claude Code、ChatGPT、OpenAI API、Codex、Gemini、AI Studio、Vertex AI 和 Antigravity 等服务的域名。清单负责匹配请求，策略组决定这些请求走哪条线路。

把下面这一行加入配置的 `[Rule]` 段，放在可能先匹配的通用规则和 `FINAL` 之前。将末尾的 `AI` 换成已有的策略组名称。

```ini
RULE-SET,https://raw.githubusercontent.com/lanbejick/Surge/main/rule/AI.list,AI
```

清单也包含 `accounts.google.com` 和 `oauth2.googleapis.com`。如果其他 Google 应用的登录请求需要走不同线路，请将对应规则放在这行之前。

[查看全部规则](rule/AI.list) · [Surge 规则集说明](https://manual.nssurge.com/rules/ruleset.html)

## 小程序去广告

**Mini Program Ad Blocker** 适用于 Surge iOS。所有支持的微信小程序共用一个模块，每个小程序的脚本在 [MiniPrograms](adblock/MiniPrograms/) 目录中独立维护。

| 已支持的小程序 | 处理范围 | 脚本 |
| :--- | :--- | :--- |
| Yan 集结工具箱 | 首页悬浮广告、兑换码列表中的广告卡片 | [YanAdFree.js](adblock/MiniPrograms/YanAdFree.js) |

在 Surge 的模块管理中粘贴下方链接，安装并启用模块。模块会自动加载脚本，无需逐个导入 JS 文件。

```text
https://raw.githubusercontent.com/lanbejick/Surge/refs/heads/main/adblock/MiniProgramAdBlocker.sgmodule
```

> [!IMPORTANT]
> 请先阅读[模块源码](adblock/MiniProgramAdBlocker.sgmodule)和 [MITM 说明](https://manual.nssurge.com/http/mitm.html)。使用前需启用脚本和 MITM，并在 iOS 上信任本机 Surge 生成的证书。
>
> 模块将 `api.lxyaizyn.cn` 加入 HTTPS 解密范围。当前脚本只改写 `/api/index/checkAdFree` 的响应。

**旧版迁移**　如果旧订阅路径含大写 `AdBlock`，请换用上方小写 `adblock` 链接。本地版和订阅版只需启用一个。切换后重新打开小程序。

---

图标库基于 [Koolson/Qure](https://github.com/Koolson/Qure) 做了非官方扩展，仅供个人学习与交流，请勿用于商业用途。原图和商标归各自权利人所有，详见[素材来源与许可](icon/README.md#素材来源)。
