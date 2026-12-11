# dsh-sidebar-icon-mode

DeepSeek Harness（DSH）Windows 桌面端插件：收起左侧栏时保留一条 **56px 可点击图标轨道**，而不是让整列消失。轨道空间不够时，放不下的图标自动收进一个「…」弹出菜单，宽度足够或侧栏展开时原样还原，不留任何残留 DOM/CSS。

## 功能

- **两种收起方式**：在「设置 → 通用」里选择「全部收起」（原生行为）或「图标轨道」。
- **图标轨道**：收起后保留新建会话、各导航/面板图标，折叠开关固定在标题栏左侧；品牌 logo 行隐藏，轨道从标题栏下方齐平开始。
- **溢出收纳「…」**：当窗口高度不足以放下所有图标时，轨道底部出现「…」按钮，点开即可看到被收纳的图标并触发它们。空间恢复后自动撤销，原图标回到原位。
- **完全可逆**：溢出逻辑只在真正放不下时注入样式、移动 DOM；侧栏展开或空间足够时逐字节还原，正常轨道不受任何影响。
- **设置持久化**：模式保存在插件自身配置（`mode: hidden | rail`），跟随 profile，重启后保留。

> 仅对开启 Windows 原生标题栏的桌面端生效；其他平台收起侧栏时本就保留图标轨道。

## 安装

把本仓库放到 DSH 的本地插件目录，并确认 profile 的 `cordis.patch.yml` 里注册了该插件：

```yaml
- insert:
    - id: sidebar-rail-mode
      name: '@local/sidebar-rail-mode'
      config:
        mode: hidden   # 或 rail
```

常见做法（任选其一）：

1. 把仓库克隆/复制到 `C:\Users\<你>\.dsh\local-plugins\sidebar-rail-mode`；
2. 或在 profile 的 `node_modules/@local/sidebar-rail-mode` 建立指向本仓库的软链接。

改完重启 DSH，在「设置 → 通用」即可看到「侧边栏收起方式」开关。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `client.js` | 浏览器侧逻辑：设置项 UI、轨道 CSS 注入、溢出收纳控制器 |
| `index.js` | Node 侧配置定义（`mode: hidden \| rail`） |
| `cordis.patch.yml` | 插件注册与默认配置片段 |
| `locale/{zh,en}.json` | 插件元数据与详情入口 |
| `docs/DETAIL.md` | 功能与实现细节 |
| `icon.svg` | 插件图标 |

## 实现说明

收起后的侧栏是一个 56px 宽的列：滚动视口（`[data-sidebar-scrollport]` / `.scrollArea`）里放面板列表和工作区区域，上下还有独立固定的新建会话行与底部操作区。溢出控制器只折叠滚动视口里的图标行，把它们从 DOM 临时移到「…」菜单；用 `ResizeObserver` 监听尺寸变化、用 `MutationObserver` 感知轨道模式切换，全程可通过 history 记录还原。

布局列宽由应用以内联样式控制，因此轨道模式下需要持续观察并修正该内联值。若未来 DSH 版本改动了收起布局的内部结构，本插件可能需要相应更新。
