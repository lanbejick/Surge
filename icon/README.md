# Qure 全拼图标库

将需要的 JSON 链接复制到 Surge 图标库订阅入口。白色和彩色可以同时导入，国旗单独订阅一次即可。

1. **[白色 · Qure Light](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/QureLight-All.json)**　284 个白色应用、品牌及策略图标，适合深色背景
2. **[阴影 · Qure Ink](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Ink/QureInk-All.json)**　1,043 个图标，保留浅阴影、地区简称和旗帜
3. **[彩色 · Qure Chroma](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Chroma/QureChroma-All.json)**　578 个彩色应用、品牌及策略图标，搜索 `Prism` 可筛选 284 个青粉渐变款
4. **[完整国旗 · Qure Flags](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/QureFlags-All.json)**　1,012 个图标，覆盖 253 个国家和地区条目，每个条目有四种旗帜

已订阅白色或彩色的用户，刷新原订阅后即可移除其中的旗帜和地区简称。要保留旗帜，请添加「完整国旗」。已选用图标的图片地址保持不变。

## 完整国旗

![香港等地区的四种旗帜样式](flags-preview.png)

按地区排列，依次为白色镂空旗、渐变矩形旗、圆角方旗、原色横旗。两套旧库共有的原色横旗只收录一次。地区代码保留在文件名中，方便检索，清单不包含两字母字标。

用连续全拼搜索，例如 `xianggang`、`meiguo`、`deguo`。搜索 `HK-Square` 可以找到香港方旗。不同地区共用同一面旗帜时，仍可按各自的名称检索。

<details>
<summary>旧版地区订阅与重复项说明</summary>

[白色地区版](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/QureLight-Countries.json)（506 个）、[彩色地区版](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Chroma/QureChroma-Countries.json)（759 个）和[仅方旗](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Chroma/QureChroma-Squares.json)（253 个）均为「完整国旗」的子集。已添加「完整国旗」时，无需同时订阅这些清单。

[阴影地区版](https://raw.githubusercontent.com/lanbejick/Surge/main/icon/Ink/QureInk-Countries.json)（759 个）和阴影完整版保留原内容，与「完整国旗」有 253 面原色横旗重合。

</details>

## 搜索应用和品牌

可按品牌名搜索 `Netflix`、`Antigravity`、`OpenAI`、`Codex`、`Rex`，也可分别输入 `naifei`、`fanzhongli`、`kaifangrengongzhineng`、`biancheng`、`bofangqi`。

## 文件说明

白色版收录 Original 目录中的 279 个图标和 Brands 目录中的 5 个图标。彩色版另外提供渐变 TikTok 和粉色哔哩哔哩。旧图标文件保留，供已有配置继续使用。

Netflix 的 N 在完整清单中采用 44 × 66 像素的加宽版，画布仍为 108 × 108。原版 N 保留在 Original 文件夹，NETFLIX 字标保持不变。

## 素材来源

- [Koolson/Qure](https://github.com/Koolson/Qure) 的 [Qure Light 原版清单](https://github.com/Koolson/Qure/blob/master/Other/QureLight-All.json)。本目录是非官方扩展，仅供个人学习与交流，原图及商标权利归各自权利人所有，请遵守原项目的使用说明，勿用于商业用途或牟利。
- 补充图标参照原版尺寸绘制，旗帜图形参考 [flag-icons](https://github.com/lipis/flag-icons)，附 [MIT 许可](flag-icons-LICENSE.txt)。
- 国家与地区代码参考 ISO 3166-1，名称参考 [Unicode CLDR](https://github.com/unicode-org/cldr-json)，附 [Unicode 许可](CLDR-LICENSE.txt)。另收录 UK、EU、UN、XK。
- Brands 目录中的 Antigravity、OpenAI、Codex 使用 [Lobe Icons](https://github.com/lobehub/lobe-icons) 的单色 SVG（`@lobehub/icons-static-svg` 1.107.0），按本库尺寸导出为透明底白色 PNG，附 [MIT 许可](lobe-icons-LICENSE.txt)。品牌标志归各自权利人所有。
- Rex 图标参照 [Rex 官网](https://rexnow.tv/) 的 [品牌标志](https://rexnow.tv/assets/rex-mark.png) 绘制为白色单色版，品牌标志归原权利人所有。
