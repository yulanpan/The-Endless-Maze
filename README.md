<p align="center"><strong>English</strong>　/　<a href="README.zh-CN.md">简体中文</a></p>

[![The Endless Maze — Play the film](docs/cover.svg)](https://yulanpan.github.io/The-Endless-Maze/)

<p align="center">
  <a href="https://yulanpan.github.io/The-Endless-Maze/"><strong>▶ Watch the film</strong></a>　 · 　
  <a href="https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/The_Endless_Maze_Final.mp4">Download 1080p</a>　 · 　
  <a href="https://github.com/yulanpan/The-Endless-Maze/releases/latest">Project files</a>
</p>

## The Endless Maze

<a href="docs/poster.jpg"><img align="right" src="docs/poster.jpg" width="26%" alt="Film poster showing Xiaolin on the rooftop above four memories arranged inside a maze"></a>

Xiaolin keeps count. At his desk, he counts the hours he studies. On the track, he counts the runners who pass him.

Then an interviewer asks what he wants to do with everything he’s learned. For once, Xiaolin has no answer. Later, a classmate pulls up a chair. There’s a bug in her code. Could he take a look?

> “When I stopped worrying about how fast I was going, I could actually focus again.”

A short film by **Yulan Pan, Xuanning Huang, Sitong Wu and Sihan Du** for CS317FZ Digital Visual Technologies.

[View the poster](docs/poster.jpg)　·　[Download the layered PSD, artwork, fonts and design notes](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/03_Poster.zip)

<br clear="right">

## The film in five acts

[![Xiaolin runs behind the other students](docs/pace.jpg)](https://yulanpan.github.io/The-Endless-Maze/?t=18) | [![Xiaolin listens to the interviewer](docs/interview.jpg)](https://yulanpan.github.io/The-Endless-Maze/?t=128) | [![The reflection looks up while Xiaolin bows his head](docs/reflection.jpg)](https://yulanpan.github.io/The-Endless-Maze/?t=184) | [![Xiaolin looks out from the landing](docs/landing.jpg)](https://yulanpan.github.io/The-Endless-Maze/?t=255) | [![Xiaolin and XiaoWu work through the code together](docs/together.jpg)](https://yulanpan.github.io/The-Endless-Maze/?t=315)
:---:|:---:|:---:|:---:|:---:
**Act I**<br>[Keeping Pace](https://yulanpan.github.io/The-Endless-Maze/?t=18)<br>00:18 | **Act II**<br>[The Interview](https://yulanpan.github.io/The-Endless-Maze/?t=128)<br>02:08 | **Act III**<br>[The Mirror](https://yulanpan.github.io/The-Endless-Maze/?t=184)<br>03:04 | **Act IV**<br>[Looking Up](https://yulanpan.github.io/The-Endless-Maze/?t=255)<br>04:15 | **Act V**<br>[Side by Side](https://yulanpan.github.io/The-Endless-Maze/?t=315)<br>05:15

## Inside the edit

We filmed Xiaolin at a desk twice. Early on, he barely looks up from the page. When we return to the classroom, the camera has to make room for two people.

1. Extract [01 · Premiere project](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/01_Premiere_Project.zip) and [02 · Additional media](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/02_Additional_Media.zip).
2. Copy the 52 files inside `Additional_Media` into `Premiere_Project/Media`, alongside the 16 files already there.
3. Open `The_Endless_Maze_Synced.prproj` in Premiere Pro and select **The Endless Maze**.

<details>
<summary><strong>Timeline guide and report references</strong></summary>

| Film time | What to look for | Report |
| --- | --- | --- |
| 01:26–01:40 | A frontal view of the run gives way to a handheld pan and a lateral tracking shot. | §2.8 |
| 02:43–02:45 | Impact Typewriter reveals the interview question against black. | §2.7 |
| 03:18.48–03:25.72 | Two adjustment layers on V2 change the angle and strength of Directional Blur. | §2.5 |
| 04:00–04:08 | A mask and opacity keyframes let Xiaolin and his reflection move independently. V4 briefly drains the colour. | §§2.3, 2.6 |
| 05:25–06:16 | The classroom scene follows the six storyboard panels. | §2.9 |
| 06:35.40–07:04.52 | The closing title and credits play on V5. | §2.7 |

To inspect the original title animation, hide V5, select the title on V2 around 06:40 and open **Effect Controls → Motion**. The Position and Scale keyframes are here. The original rolling credits are on V4. Switch V5 back on for the final cut.

The [original MP4](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/The_Endless_Maze_Final.mp4) runs for 07:04.52 at 1920 × 1080, 50 fps, with H.264 video and 48 kHz stereo AAC audio. Its final timecode is `00:07:04:26`. The web player uses a 720p, 25 fps copy with the original audio.

</details>

<details>
<summary><strong>Three AI-assisted shots</strong></summary>

We used campus photographs as references in Doubao and animated the stills with Seedance 2.0. The three inserts occupy 16 seconds, or 3.77% of the film.

| Shot | Final cut | Duration |
| --- | --- | --- |
| 38 · Study room | 00:40.00–00:42.00 | 2 s |
| 39 · Red corridor | 03:18.72–03:25.72 | 7 s |
| 40 · Repeating desks | 03:25.72–03:32.72 | 7 s |

[Shot notes and prompts](Premiere_Project/AI_Prompts/) include the screenplay prompts from Appendix A in file 04.

</details>

## Credits

| Team | Roles |
| --- | --- |
| Yulan Pan | Director, screenwriter, cinematographer and report writer |
| Xuanning Huang | Assistant director, cinematographer and assistant editor |
| Sitong Wu | XiaoWu and visual effects |
| Sihan Du | Editing, visual effects and sound editing |

**Cast**　Huikai Lin as Xiaolin and Sitong Wu as XiaoWu, with Ruizhe Lu, Zhiran Wang and Hanjie Shi. The cast and crew recorded the voices.

**Music**　“You’re Somebody Else” by flora cash and “Go Solo” by Zwette featuring Tom Rosenthal.

**Poster**　The rooftop portrait and four smaller frames come from the film. The title uses [Barlow Condensed](docs/fonts/OFL.txt). The design report in the poster package shows how the runner became the way out of the maze.
