# Li Yuan 袁粒 · Peking University

这是适用于 [yuanli2333.github.io](https://yuanli2333.github.io/) 的中英文学术主页。使用原生 HTML、CSS 和 JavaScript，无需安装依赖或配置数据库。图片、字体和论文数据均随站点提供，可直接打开 index.html。

## 发布与更新

将本目录中的文件放在 `yuanli2333/yuanli2333.github.io` 仓库默认分支的根目录中，保留隐藏的 `.github/workflows/publications.yml` 和 `.nojekyll`。GitHub Pages 的发布源应为默认分支根目录。已有旧站文件可以保留，新的 index.html 不依赖 jemdoc。

进入仓库的 **Actions → Refresh publications → Run workflow** 可立即更新论文索引。脚本同时安排在每周一北京时间 05:23 运行。它需要仓库允许 Actions 写入 contents、触发 Pages 构建，且默认分支允许机器人提交。若 GitHub 暂停了长期不活跃仓库的计划任务，请在 Actions 中重新启用。手动执行也可运行 `python3 scripts/sync_dblp.py`（Python 3.10 或更新版，仅使用标准库）。

| 文件 | 内容 |
| --- | --- |
| data/profile.js | 邮箱、双语简介、研究主题和新闻。新消息加在 news 开头。 |
| data/selected.js | 人工精选的论文、正式期刊与代码地址。修改已有项目时保留 id。 |
| data/dblp.js | 缓存的论文索引，由脚本增量更新。 |
| data/scholar.js | 对照过的 Google Scholar 文章链接。 |
| index.html | 招生、学术服务、学院链接和页面标题。 |
| app.js | 交互、精选排序和教育工作经历。 |
| assets/ | 照片、校名、插画、图标及字体授权。 |

## 数据与展示

- 英文为默认语言，中文入口为 `?lang=zh`。访客的语言选择保存在本机。直接访问 `#publications`、`#news` 或 `#join` 可定位相应栏目。
- 使用 [DBLP 个人编号 98/4583-7](https://dblp.org/pid/98/4583-7.html) 和 [ORCID 0000-0002-2120-5588](https://orcid.org/0000-0002-2120-5588)。ORCID 新论文同时用 Crossref 核对 DOI、题名和署名。同题优先正式出版，源站不可用时保留上次结果。不同题名的版本可能需要人工合并。
- 本次整理参考本人 [Google Scholar](https://scholar.google.com/citations?user=-5juAR0AAAAJ) 的历史导出。只给核对过的论文添加 Scholar 直达链接，周更不会自动抓取 Scholar 或改写精选项、新闻与履历。
- 资料来自[科学智能学院](https://ai4s.pkusz.edu.cn/info/1145/1258.htm)、[信息工程学院](https://www.ece.pku.edu.cn/info/1046/2678.htm)、[课题组](https://github.com/PKU-YuanGroup)与各条目附带的来源。背景和三张研究封面是概念插画，实际研究结果请查看论文与项目仓库。
- Inter、Source Serif 4 与马善政楷体采用 SIL Open Font License，Lucide 图标许可见 assets 中对应文件。
