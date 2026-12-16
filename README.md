# The Extraordinary Within Us

**Reimagining Berkeley student life through cinema.**
*Who we could become × who we already are.*

A UC Berkeley CS180 (Introduction to Computer Vision and Computational Photography) final project, Fall 2026.

**Made by** Anzhe Lyu · Jingqi Mao · Shu Cao · Zhenyan Zhu

▶ **Watch the film (2:34):** on the project website, or [on YouTube](https://youtu.be/Msa-qtKqZqw)

---

## About the project

Cinema is a shared visual language. A familiar gesture, a determined expression or an ordinary place can evoke something much larger than itself. Our short film brings cinematic characters into conversation with the everyday lives of Berkeley students. Through match cuts and subject-aware transitions, we suggest that the qualities people celebrate on screen, such as conviction, curiosity, perseverance and confidence, already exist in ordinary students.

The film cuts from student to film character and back to student. Each round trip highlights a human quality the two share, and the return to Berkeley is the point: cinema works as a mirror of student life, not as a way to escape it.

The creative question behind it all: **how can computer vision turn visual similarity into meaningful connection?**

## How it evolved

| Version | Artistic direction | Technical approach |
|---|---|---|
| **V1 · Narrative matching** | A linear student story with matching film plots | Manual scene search |
| **V2 · Visual transformation** | A student becomes many cinematic characters | Automated frame retrieval and full-frame morphing |
| **V3 · The extraordinary within us** | Student → film character → student, organized around shared qualities | Controllable retrieval and subject-aware transitions |

At each stage, making the film exposed a technical problem, and solving that problem changed what the film should say.

## The two tools

**I. Controllable Movie Frame Retriever** (web app)
Finds movie shots that match a chosen student moment. The filmmaker clicks a subject, picks a SAM mask, adjusts how strict the match should be and how much semantics and face orientation count, then compares the ranked candidates with their aligned contours overlaid. The selected shot can be exported as a production bundle containing the source clip, the query and the masks. The tool extends computational match-cut retrieval with adjustable constraints, subject filtering and face-orientation reranking.

**II. Match-cut and video morphing pipeline** (code-based)
Turns a matched pair of clips into a finished transition. An earlier *alignment-and-release* editor aligns anchors across a hard cut. A later *subject-aware morphing* system adds subject masks, dense landmark correspondences (MediaPipe, InsightFace), thin-plate-spline warping and separate timing for head, body and background.

Workflow: **original footage → retrieve and select a match → align, morph and render → edit into the final film.**

## Links

- **Live film page:** the project website (unchanged).
- **Retriever code:** [lazitech/cinedance_matchcut_retriever](https://github.com/lazitech/cinedance_matchcut_retriever)
- **Retriever demo:** [retriever.anzhelyu.com](https://retriever.anzhelyu.com/) (login details are on the project page)
- **Morphing tool code:** [Asphr726/auto_matchcut](https://github.com/Asphr726/auto_matchcut)

## Website

The site walks through the concept, the creative evolution, a breakdown of seven transitions from the film, both tools, experiments and failure analysis, reflections, and related work and data.

It is a static site with no build step and no dependencies.

```
index.html        page content
styles.css        styles
script.js         tabs, hero film player, jump-to-time buttons, mobile menu
assets/           images, video excerpts and the full film (assets/film.mp4)
scene-data.json   timing and notes for the seven featured transitions (reference data; the page does not load it)
```

To view it locally:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Serve it over HTTP rather than opening `index.html` as a file, so the videos can seek properly.

**About the film file.** `assets/film.mp4` is just under GitHub's 100 MB per-file limit. If you replace it, keep it an H.264 MP4 under 100 MB, for example:

```bash
ffmpeg -i original.mp4 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart assets/film.mp4
```

## Related work

- Beier & Neely, *Feature-Based Image Metamorphosis*, SIGGRAPH 1992 — [doi:10.1145/133994.134003](https://doi.org/10.1145/133994.134003)
- Bookstein, *Principal Warps: Thin-Plate Splines and the Decomposition of Deformations*, 1989 — [dblp](https://dblp.uni-trier.de/rec/journals/pami/Bookstein89.html)
- Kirillov et al., *Segment Anything*, 2023 — [arXiv:2304.02643](https://arxiv.org/abs/2304.02643)
- Chen et al., *Match Cutting*, WACV 2023 — [arXiv:2210.05766](https://arxiv.org/abs/2210.05766)

We do not claim to have invented image morphing, segmentation or match cuts. Our contribution is the artistic concept, the integration of retrieval with subject-aware transitions, and the engineering choices made for this film.

## Data and rights

The project uses self-captured Berkeley footage, selected movie excerpts, intermediate experiments and processed sequences. Film excerpts are used for non-commercial, educational purposes in a course project, and all rights remain with their respective rights holders.

The Retriever also uses the gated [CineDance-1M dataset](https://huggingface.co/datasets/CineDance/CineDance_01) (CC-BY-NC-SA), supplemented by 21 hand-picked clips. The dataset is not redistributed in this repository.
