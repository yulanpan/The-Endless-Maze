# The Endless Maze

**CS317FZ · Digital Visual Technologies**  
A short film by Yulan Pan, Xuanning Huang, Sitong Wu and Sihan Du

Xiaolin counts the hours he studies and the runners who pass him on the track. Then an interviewer asks him what he wants to do with everything he has learned. He begins to find an answer when a classmate pulls up a chair and asks for help with her code.

## Watch the film

[Download the film (MP4, 511 MiB)](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/The_Endless_Maze_Final.mp4) or open `The_Endless_Maze_Final.mp4` in the local `Release` folder. This is the complete film, including the opening title, English captions and closing credits. You can watch it without Premiere Pro.

| Running time | Picture | Sound |
| --- | --- | --- |
| 07:04.52 | 1920 × 1080, 50 fps, H.264 | AAC stereo, 48 kHz |

## Open the edit

GitHub’s **Download ZIP** and **Source code** archives omit the footage. If `Premiere_Project/Media` already contains 68 files, skip to step 3.

1. Download [01_Premiere_Project.zip](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/01_Premiere_Project.zip) and [02_Additional_Media.zip](https://github.com/yulanpan/The-Endless-Maze/releases/latest/download/02_Additional_Media.zip) from [Releases](https://github.com/yulanpan/The-Endless-Maze/releases/latest). Extract both archives separately. The first contains the project and the first 16 media files.
2. Copy all 52 files **inside** `Additional_Media` into `Premiere_Project/Media`, beside the first 16. Keep the filenames unchanged. The numbering skips 53. The 68 files include `Closing_titles_50fps.mp4`.
3. Open `Premiere_Project/The_Endless_Maze_Synced.prproj` and select the sequence **The Endless Maze**. Use Premiere Pro 26.5.2, the version that saved the project, with the Impact effects and transitions installed. **Premiere Pro 25.5 cannot open this project directly.**
4. If Premiere asks for missing media, choose **Locate**, select the matching file in `Media` and enable **Relink others automatically**. Allow time for Premiere to rebuild the audio waveforms.

## Where to look in the timeline

Times below use minutes and decimal seconds. At 50 fps, the end of the film is 00:07:04:26 in hours, minutes, seconds and frames.

| Film time | What to inspect | Report |
| --- | --- | --- |
| 01:26–01:40 | The night run changes from a frontal view to a handheld pan and a lateral tracking shot. | §2.8 |
| 02:43–02:45 | Impact Typewriter reveals the interview question on black. | §2.7 |
| 03:18.48–03:25.72 | Two adjustment layers on V2 change the angle and strength of Directional Blur. | §2.5 |
| 04:00–04:08 | The mirror mask and opacity keyframes separate two performances. Short V4 adjustments switch the scene to black and white. | §§2.3, 2.6 |
| 05:25–06:16 | The classroom sequence follows the six storyboard panels. | §2.9 |
| 06:35.40–07:04.52 | V5 plays the final closing sequence, including the cream title and credits. | §2.7 |

**To inspect the original title animation**, temporarily hide V5. On V2, select the title around 06:40 and open **Effect Controls → Motion** to see Position and Scale. The original rolling credits are on V4. Restore V5 before playback or export. The underlying graphics use earlier typography. `Artwork/Credits.png` is a reference image for the final credits.

## Generated footage and sound

We used our own campus images as references in Doubao and animated the stills with Seedance 2.0. The three inserts total 16 seconds, or 3.77% of the film. The shot notes in `Premiere_Project/AI_Prompts` give the final timings. File 04 contains the prepared screenplay prompts reproduced in Appendix A.

| Media | Final cut | Duration |
| --- | --- | --- |
| 38 · Study room | 00:40.00–00:42.00 | 2 s |
| 39 · Red corridor | 03:18.72–03:25.72 | 7 s |
| 40 · Repeating desks | 03:25.72–03:32.72 | 7 s |

The cast and crew recorded the voices. The soundtrack includes “You’re Somebody Else” by flora cash and “Go Solo” by Zwette featuring Tom Rosenthal. See the end credits and the technical report for the full cast, production roles, music credits and usage terms.

Prepared for course assessment. No redistribution rights to the music are granted.
