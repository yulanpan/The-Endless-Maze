<p align="center"><a href="README.md">English</a>　/　<strong>简体中文</strong></p>

[![无尽迷宫 The Endless Maze，点击观看完整短片](docs/cover.svg)](https://yulanpan.github.io/The-Endless-Maze/?lang=zh)

<p align="center">
  <a href="https://yulanpan.github.io/The-Endless-Maze/?lang=zh"><strong>▶ 在线看全片</strong></a>　 · 　
  <a href="https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/The_Endless_Maze_Final.mp4">下载 1080p 原片</a>　 · 　
  <a href="https://github.com/yulanpan/The-Endless-Maze/releases/latest">工程与素材</a>
</p>

## 无尽迷宫 · The Endless Maze

<a href="docs/poster.jpg"><img align="right" src="docs/poster.jpg" width="26%" alt="电影海报。天台上的小林俯瞰着迷宫里的四段回忆"></a>

小林总在数。坐在自习室里，他数今天又学了几个小时。到了操场上，他数今晚又有几个人从身边跑过。

面试官问他，学了这么多，以后想拿来做什么？小林突然答不上来。

后来，同学搬了把椅子在他身边坐下。她的代码有个地方怎么也跑不通，想请他一起看看。

> “当我不再担心自己走得够不够快，我终于又能专心做眼前的事了。”

**Yulan Pan、Xuanning Huang、Sitong Wu、Sihan Du** 联合创作，CS317FZ 数字视觉技术与应用课程短片。

[查看完整海报](docs/poster.jpg)　·　[下载分层 PSD、成图、字体和设计说明](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/03_Poster.zip)

<br clear="right">

## 五幕故事

[![小林追赶前面的跑者](docs/pace.jpg)](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=18) | [![小林听面试官提问](docs/interview.jpg)](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=128) | [![小林低下头，镜中的他却抬起头](docs/reflection.jpg)](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=184) | [![小林在栏杆前抬头远望](docs/landing.jpg)](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=255) | [![小林和同学一起检查代码](docs/together.jpg)](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=315)
:---:|:---:|:---:|:---:|:---:
**Act I**<br>[追赶](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=18)<br>00:18 | **Act II**<br>[面试](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=128)<br>02:08 | **Act III**<br>[镜中对峙](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=184)<br>03:04 | **Act IV**<br>[抬头](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=255)<br>04:15 | **Act V**<br>[并肩](https://yulanpan.github.io/The-Endless-Maze/?lang=zh&t=315)<br>05:15

## 打开剪辑工程

我们拍了两次坐在课桌前的小林。第一次，他埋头写字，几乎没抬过头。再回到教室，镜头里要给两个人留出位置。

1. 分别解压 [01 · Premiere 工程](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/01_Premiere_Project.zip) 和 [02 · 补充素材](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/02_Additional_Media.zip)。
2. 把 `Additional_Media` 里的 52 个文件复制到 `Premiere_Project/Media`，和原有的 16 个文件放在一起，共 68 个。
3. 用 Premiere Pro 打开 `The_Endless_Maze_Synced.prproj`，选择 **The Endless Maze** 序列。

<details>
<summary><strong>时间线与技术报告对照</strong></summary>

| 影片时间 | 镜头与处理方式 | 报告章节 |
| --- | --- | --- |
| 01:26–01:40 | 夜跑从正面机位切到手持摇摄，再转为侧面跟拍。 | §2.8 |
| 02:43–02:45 | 用 Impact Typewriter 让面试问题逐字浮现在黑底上。 | §2.7 |
| 03:18.48–03:25.72 | V2 上的两个调整图层改变方向模糊的角度和强度。 | §2.5 |
| 04:00–04:08 | 用蒙版和不透明度关键帧分开控制小林与镜中人的动作，V4 让画面短暂转为黑白。 | §§2.3、2.6 |
| 05:25–06:16 | 教室这一场对应报告里的六格分镜。 | §2.9 |
| 06:35.40–07:04.52 | V5 播放最终版片名动画和演职员表。 | §2.7 |

查看片名动画时，先隐藏 V5，在 06:40 左右选中 V2 上的标题，打开「效果控件 → 运动」，就能看到位置和缩放关键帧。原始滚动字幕在 V4。看成片效果时重新打开 V5。

[原片](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/The_Endless_Maze_Final.mp4) 时长 7 分 04.52 秒，分辨率 1920 × 1080，50 fps，采用 H.264 视频与 48 kHz AAC 立体声，序列结束时间码为 `00:07:04:26`。在线播放版为 720p、25 fps，保留原音轨。

</details>

<details>
<summary><strong>三个 AI 辅助镜头</strong></summary>

我们用自己拍摄的校园照片作为参考，在豆包中生成静帧，再用 Seedance 2.0 制作动态镜头。三段共 16 秒，占全片 3.77%。

| 素材 | 成片位置 | 时长 |
| --- | --- | --- |
| 38 · 自习室 | 00:40.00–00:42.00 | 2 秒 |
| 39 · 红色走廊 | 03:18.72–03:25.72 | 7 秒 |
| 40 · 无限延伸的课桌 | 03:25.72–03:32.72 | 7 秒 |

[镜头说明与提示词](Premiere_Project/AI_Prompts/)中的 04 号文件对应报告附录 A 里的剧本提示词。

</details>

## 演职员

| 主创 | 分工 |
| --- | --- |
| Yulan Pan | 导演、编剧、摄影、报告撰写 |
| Xuanning Huang | 副导演、摄影、协助剪辑 |
| Sitong Wu | 饰演 XiaoWu，负责视觉特效 |
| Sihan Du | 剪辑、视觉特效、声音剪辑 |

**演员**　Huikai Lin 饰小林，Sitong Wu 饰 XiaoWu。Ruizhe Lu、Zhiran Wang 和 Hanjie Shi 参与群演。片中人声由演员和摄制组录制。

**配乐**　flora cash《You’re Somebody Else》、Zwette 与 Tom Rosenthal 合作的《Go Solo》。

**海报**　天台侧影和迷宫里的四个画面都取自短片，片名采用 [Barlow Condensed](docs/fonts/OFL.txt) 字体。海报包里的设计说明记录了我们如何把跑道上的小林放到迷宫出口。
