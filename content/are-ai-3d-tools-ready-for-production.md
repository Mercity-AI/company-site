---
title: Are AI 3D Tools Ready for Production? We Tested Eleven
slug: are-ai-3d-tools-ready-for-production
metaDescription: >-
  We opened 32 models from 11 AI 3D tools in Blender. Seven were worth cleaning
  up and none could ship as is. Scores, prices and the best tool for each job.
publishedAt: '2027-01-02'
summary: >-
  We reviewed 32 models from eleven AI 3D tools in Blender, the way a lead
  artist checks a junior's file. Seven were good enough to clean up, and none
  were ready to ship. OpenAI's Astra agent scored highest on every object it
  tried, and we estimate each usable model still needs 20 minutes to three and a
  half hours of an artist's time.
authors:
  - name: Sneha
tags:
  - AI 3D Models
  - Generative AI
  - Blender
category: Generative AI
isTopPick: false
image: /blog/are-ai-3d-tools-ready-for-production/cover.jpg
jsonld:
  abstract: >-
    Mercity tested eleven AI 3D tools in December 2026: five generators (Rodin,
    Tripo, Hunyuan, Meshy and TRELLIS 2), four low-poly and remeshing
    specialists, and two OpenAI agents, GPT-6.3 Astra and Skydive. An artist
    reviewed 32 models of a radio, a nutcracker, a lamp and a painted chest in
    Blender on twelve metrics. Seven were usable with cleanup and none could
    ship as delivered. Astra scored highest on all three objects it tried, with
    58 out of 60 for its radio, while Meshy's lamp and Rodin's nutcracker need
    less estimated cleanup than Astra's. Usable models cost $0.40 to $3.60 each
    with the best generator for each job, plus an estimated 20 minutes to 3.5
    hours of an artist's time.
  about:
    - name: AI 3D model generation
    - name: Image-to-3D
    - name: Text-to-3D
    - name: 3D modeling
      sameAs: https://en.wikipedia.org/wiki/3D_modeling
    - name: Blender
      sameAs: https://en.wikipedia.org/wiki/Blender_(software)
    - name: Retopology and UV mapping
      sameAs: https://en.wikipedia.org/wiki/UV_mapping
    - name: AI agents for 3D modelling
  keywords:
    - best AI 3D model generator
    - AI 3D tools for production
    - image to 3D comparison
    - text to 3D test
    - Meshy vs Rodin vs Tripo vs Hunyuan
    - GPT-6.3 Astra Blender
    - TRELLIS 2 review
    - AI low poly generator
    - AI generated 3D model topology
    - game-ready AI 3D assets
  citation:
    - name: '3D Arena: An Open Platform for Generative 3D Evaluation'
      url: https://arxiv.org/abs/2506.18787
      type: paper
    - name: >-
        Hunyuan3D 2.0: Scaling Diffusion Models for High Resolution Textured 3D
        Assets Generation
      url: https://arxiv.org/abs/2501.12202
      type: paper
      author: Tencent Hunyuan3D Team
    - name: TRELLIS.2 project page
      url: https://microsoft.github.io/TRELLIS.2
      type: page
      author: Microsoft
    - name: TRELLIS.2-4B model card
      url: https://huggingface.co/microsoft/TRELLIS.2-4B/blob/main/README.md
      type: model
      author: Microsoft
    - name: Hunyuan3D 2.1
      url: https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1
      type: code
      author: Tencent
    - name: Introducing GPT-6.3 Astra
      url: https://openai.com/index/introducing-gpt-6-3-astra/
      type: page
      author: OpenAI
    - name: Meet Skydive
      url: https://openai.com/index/meet-skydive/
      type: page
      author: OpenAI
  faq:
    - q: Are AI 3D model generators ready for production?
      a: >-
        Not as delivered. We reviewed 32 models from eleven tools in Blender and
        seven were good enough to clean up. None could ship as they came. They
        already work for concept models, simple solid props and background
        assets, as long as you budget an artist's time for every model.
    - q: Which AI 3D tool is best?
      a: >-
        It depends on the object. In our December 2026 test, GPT-6.3 Astra won
        hard-surface props with a radio that scored 58 out of 60, Rodin Gen-2.5
        won chunky shapes, Meshy won thin shapes and text prompts, and Hyper3D
        Low Poly won low-poly models from a photo.
    - q: How much does an AI-generated 3D model cost?
      a: >-
        The generators we tested charged $0.30 to $1.20 a model in December
        2026, but most models weren't usable. With the best generator for each
        job, a usable model cost $0.40 to $3.60. The bigger cost is cleanup,
        which we estimate at 20 minutes to three and a half hours a model.
    - q: What usually goes wrong with AI-generated 3D models?
      a: >-
        Arms and handles come out fused to the body, cables and springs melt,
        backs are guessed or mirrored from the front, and textures arrive too
        glossy with lighting painted in. Many meshes are random triangles with
        fragmented UVs, which an artist can't edit by hand.
    - q: Can an AI agent build 3D models in Blender?
      a: >-
        Yes. GPT-6.3 Astra built a radio, a lamp and a nutcracker in Blender
        from separate parts, in 6 to 18 minutes each, and all three were usable
        with cleanup. Its meshes were the cleanest in the test, but it
        simplified or invented details that weren't in the reference photo.
    - q: How can Mercity help with using AI in a 3D or creative pipeline?
      a: >-
        Mercity tests AI tools in the open, as in this review, and builds and
        trains models for clients in production. We can test the current tools on
        your own assets against your own budget and quality bar, and when they
        fall short, train a model or build a pipeline that fits how your artists
        work.
---

We reviewed 32 AI-made 3D models in Blender. Only seven were good enough to clean up, and three of those came from GPT-6.3 Astra, an AI agent that builds in Blender step by step. None were ready to ship as delivered.

A single game-ready prop usually means a 3D artist sculpting it, rebuilding the mesh by hand, unwrapping it for texturing and painting it. Every few weeks a new AI generator in your X feed claims to replace that with one photo or one sentence, for under a dollar. In December we tested nine of these tools (five generators and four specialists) on four objects, gave three of the same objects to OpenAI's GPT-6.3 Astra, running in Codex, added OpenAI's Skydive at the end, and opened every result in Blender. Each model was graded the way a lead artist checks a junior's file before it goes into a project: textures off, silhouette first, and a task-by-task estimate of the hours left before it could ship.

The generators and Astra work very differently. A generator is an AI model that usually runs on a company's servers. You upload a photo or type a prompt, and it predicts the object's whole shape in one pass, then adds the colour and materials on top. You get a finished file back in minutes and never see the steps in between. Astra is an AI agent, which means it uses software to do a job. It opens Blender and builds the object from scratch, part by part, then renders its own work and corrects it, much as an artist would.

**For teams deciding whether to use these tools, the short version:**

- The generators work for concept models, and some gave us simple, solid props that look fine from a distance. They aren't a reliable base for blockouts or ready for hero assets, thin parts like cables and springs, or anything that has to be rigged: arms and handles come out fused to the body.
- The AI agent, GPT-6.3 Astra, scored highest on every object it tried, with clean quads and parts you can select. But it simplifies or invents details, so we estimate its lamp and nutcracker need more cleanup than the best generator's.
- A generation costs 30 cents to \$1.20, and most aren't usable. With the best generator for each job, a usable model cost us 40 cents to \$3.60. Astra took 6 to 18 minutes per asset, while the generators finished in under seven. For the two Astra runs we analysed, token usage was equivalent to roughly \$2.30 each at API prices, or around 2% of our weekly ChatGPT Plus allowance. We estimate every usable model still needs 20 minutes to three and a half hours of an artist's time.
- For the least cleanup, start with Astra for hard-surface props like the radio, Rodin for chunky objects like the nutcracker, Meshy for thin, detailed objects like the lamp or for text prompts, and Hyper3D Low Poly for simple low-poly props.
- Skip AI cleanup tools that promise to fix a bad mesh. They keep whatever errors the shape already had.

| Test | Models reviewed | Usable with cleanup |
| --- | --- | --- |
| Photo to 3D, generators | 15 | 2 |
| Text to 3D, generators | 4 | 1 |
| Front and back photos, generators | 2 | 0 |
| Low poly from a photo, specialists | 3 | 1 |
| Rebuilding a dense mesh, specialist | 2 | 0 |
| Photo to 3D, GPT-6.3 Astra agent | 3 | 3 |
| Photo to 3D, Skydive agent | 3 | 0 |
| Total | 32 | 7 |

## Can AI Deliver a Usable 3D Model?

### Why we ran this test

Every 3D prop in a game, an AR app or a product configurator takes an artist hours of modelling, retopology, unwrapping and texturing, and a project can need hundreds of them. A generator that turned a photo into a finished prop for under a dollar would change how teams staff and budget that work.

The ads on X say these tools already do it, and the demo reels look convincing, but a demo reel doesn't show what happens when the file reaches a production pipeline. So we tested the claim the way a production team would, with one question: once an AI tool delivers a model, how much work is left before it can ship, and does that beat building it by hand?

### What "usable" means

A turntable proves a model looks good from a moving camera at a distance. It doesn't prove the model works. For us, usable meant three things:

- The silhouette looks right from every side: front, side, top and back. A broken silhouette means rebuilding from scratch, and then the AI saved us nothing.
- The mesh works in a production pipeline, with a sensible polygon count, topology clean enough to edit, and UVs a texture artist can paint on.
- Cleanup costs less than modelling it ourselves. A model that needs four hours of repair to save three hours of modelling costs us an hour.

The wireframes of two nutcrackers, made from the same photo, show the difference:

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.80 1 155px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-tripo-wireframe.jpg" alt="Wireframe of Tripo&#x27;s nutcracker: dense, uneven triangles over the whole figure." width="969" height="1217" loading="lazy" style="margin: 0;" />
    <figcaption>Not usable: Tripo's nutcracker. Dense, random triangles with no loops to select or edit.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.80 1 155px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-astra-wireframe.jpg" alt="Wireframe of Astra&#x27;s nutcracker: clean quad loops around the arms, legs and belt." width="967" height="1216" loading="lazy" style="margin: 0;" />
    <figcaption>Usable with cleanup: Astra's nutcracker. Clean quads, with loops that follow the arms, legs and belt.</figcaption>
  </figure>
</div>
Every model got one of three verdicts: yes with cleanup, maybe, or no. A yes means the model was good enough to clean up, because none were ready as delivered. A maybe means it only works in limited cases, such as a prop seen from a distance. We estimated the cleanup task by task and didn't carry it out, so every cleanup time in this article is an estimate.

## Our Metrics Come From the Artist's Workflow

### The workflow

A production artist checks a model in a fixed order: shape from every angle first, then topology and polygon count, then UVs, then textures and materials, then whether it splits into parts and behaves in an engine. We built our scoring by asking, at each step, what would make an artist reject the file. Each answer became a metric.

### The 12 metrics

Every model was scored 1 to 5 on twelve metrics, for a maximum of 60.

| Metric | What we checked | What goes wrong if it fails |
| --- | --- | --- |
| Shape match | Silhouette against the photo or prompt, from every side | A wrong silhouette means remodelling |
| Back side | Whether it invented a believable back from a front-only photo | Players see the back as soon as the camera moves |
| Asymmetry | Whether it kept the real object's asymmetry instead of mirroring | A mirrored back or side has to be rebuilt by hand |
| Topology | Quads, and edge flow that follows the form | Editing, subdividing and deforming all depend on it |
| Mesh health | Holes, flaps and non-manifold geometry after a merge | Broken geometry breaks bakes and printing |
| Separate parts | Whether arms, knobs and handles are their own pieces | Rigging and editing need parts you can select |
| UVs | Logical islands, even density, no visible stretching | Texture painting and re-baking |
| Baked lighting | Shadows and highlights painted into the colour map | They look wrong the moment the game lights it |
| PBR materials | Right material type, colour and roughness | Chrome should be chrome, brass shouldn't be ceramic |
| Style match | Whether it looks like the reference or the prompt | The art director's first question |
| Poly budget | Within a 20% leeway of the target polygon count, delivered as quads, with the shape intact | Engines have budgets |
| Cleanup time | Estimated hours to get it game-ready, task by task | A slow cleanup cancels out a cheap model |

We didn't score Hunyuan on poly budget. Its lowest setting is 40,000 faces, so it could never have met our targets. Its totals come from the other eleven metrics, scaled to 60 so they compare fairly.

Our winner rule: usable models rank first, and among them the one with the least cleanup time and lowest cost per usable model wins.

### Process of reviewing

Every model went through the same routine in Blender 4.3. We imported it, switched to flat shading, checked the face count, merged duplicate vertices and hunted for non-manifold edges. After that came the wireframe, the UV layout, the colour map viewed flat, and finally the textured model placed beside the reference photo.

**We judged the silhouette at the target polygon count.** Hunyuan's radio looked great at 40,006 triangles, which is its minimum. When we remeshed it down to the radio's 5,000-quad target, it came out either jagged or melted. That outline needs four times the budget, so its detail depends on that high count.

<figure class="article-figure">
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start;">
  <figure class="article-figure" style="flex: 1.60 1 312px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-hunyuan-remesh-jagged.jpg" alt="Hunyuan&#x27;s radio remeshed to 5,000 quads, with a jagged outline and broken edges." width="1262" height="790" loading="lazy" style="margin: 0;" />
  </figure>
  <figure class="article-figure" style="flex: 1.59 1 311px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-hunyuan-remesh-melted.jpg" alt="Hunyuan&#x27;s radio remeshed a second way, with its dial and edges melted smooth." width="1259" height="790" loading="lazy" style="margin: 0;" />
  </figure>
</div>
<figcaption>Hunyuan's radio remeshed down to its 5,000-quad target, two ways. One comes out jagged, the other melted. Neither is the radio it looked like at 40,000 triangles.</figcaption>
</figure>

Meshy's GLB hides its quads, so we judged its topology from the OBJ. Rodin stores quads as triangles in GLB, so we ran Blender's Tris to Quads on every Rodin model before judging its wireframe. That pass rebuilds the most likely quads; it can't promise the original layout.

### Why textures stay off

A good paint job can make a lumpy mesh look carved, so a textured turntable can hide a bad mesh. A [3D Arena study](https://arxiv.org/abs/2506.18787) of how people rate AI-made 3D models found the same pull: textured models scored well ahead of untextured ones. Even a prop that never moves still has to be unwrapped, baked, given lighter versions (LODs) for when the camera is far away, kept within a polygon budget, and changed when the art director asks. So we judged geometry with textures off and scored textures separately.

## The Setup: 11 Tools, 4 Objects

### The lineup

We tested eleven tools in three groups. Five are generators. Four are specialists that each do one job: three make low-poly models, and one rebuilds a dense mesh into a clean one. The last two are AI agents, both from OpenAI: [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) and [Skydive](https://openai.com/index/meet-skydive/).

| Tool | Maker | Job | Open or closed | Price per model |
| --- | --- | --- | --- | --- |
| Rodin Gen-2.5 | Hyper3D | Generator | Closed | \$0.40 |
| Tripo H3.5 | Tripo | Generator | Closed | \$0.50 |
| Hunyuan 3D Pro (v3.1) | Tencent | Generator | Closed (API only) | \$0.675 |
| Meshy 7.1 (photo) and 7.5 (text) | Meshy | Generator | Closed | \$1.20 |
| TRELLIS 2 | Microsoft | Generator, photo only | Open weights | \$0.30 hosted |
| Hyper3D Low Poly | Hyper3D | Low-poly model from a photo | Closed | \$0.40 |
| Tripo P2 | Tripo | Low-poly model from a photo | Closed | \$1.10 |
| Meshy T2.5 | Meshy | Low-poly model from a photo | Closed | \$1.20 |
| Hyper3D Mesh-to-3D | Hyper3D | Rebuilds a dense mesh | Closed | \$0.40 |
| GPT-6.3 Astra (high reasoning, in Codex) | OpenAI | AI agent, photo to 3D | Closed | Included in a \$20 ChatGPT Plus plan |
| Skydive | OpenAI | AI agent, photo to 3D | Closed | Included in the ChatGPT Pro and Business Premium plans |

Prices are what we paid per generation through one hosting service, December 2026. Astra ran in Codex on a \$20 ChatGPT Plus plan, so it had no per-model price; its token cost is under Cost per usable model. How each tool builds a model, and what it takes to run the open ones yourself, is in the appendix at the end.

### The tools we used and why

We picked the five generators for what they were known for:

- Tripo, whose older 2.5 version was the fastest and cheapest of three generators in [a side-by-side test by Fuser](https://fuser.studio/articles/meshy-vs-rodin-vs-tripo).
- Meshy, which has the most complete pipeline, with quad remeshing and PBR textures built in.
- Rodin, which carved the most detail and made the only real-looking metal in the same Fuser test.
- Hunyuan, Tencent's generator, at a little over half of Meshy's price.
- TRELLIS 2, the open baseline, free to run yourself and \$0.30 a model hosted.

The four specialists are there for clean low-poly topology, the job generators are worst at. We added Astra to see whether building a model step by step beats generating it in one pass.

Each tool got one try per input, with no rerolling, and the same photo or the same prompt, word for word. Skydive was the one exception, because we gave it extra time to clean up its models. We set polygon targets at generation time wherever the tool allowed it. Astra got the same front photos and the same request for a game-ready asset, with a 5,000-quad cap on every object (about 10,000 triangles), which is below our lamp and nutcracker targets. That made its job harder, so we scored its polygon budget against the cap we gave it. It could also research the objects online and correct its own work, but we judged only the final model, the same as every other tool. We capped the hosting budget at \$30 and spent about \$21; Astra and Skydive ran on ChatGPT plans and aren't in that figure.

We made 38 models and reviewed 32. The other six were two dense meshes made to feed the cleanup round and four text-to-3D nutcrackers we didn't score.

### The objects we generated

Each object tests a different weakness.

| Object | Reference | What it tests | Polygon target |
| --- | --- | --- | --- |
| Transistor radio | A 1962 Sony TR-725 photo | Hard surfaces, chrome, a grille, small text | 5,000 quads / 10,000 triangles |
| Nutcracker | A hand-painted wooden Erzgebirge nutcracker photo | Stylised character, a painted face, an invented back, arms that should stay separate | 10,000 quads / 20,000 triangles |
| Anglepoise lamp | An Anglepoise 1227 photo | Thin arms, springs and a cable, the parts that melt together | 7,500 quads / 15,000 triangles |
| Painted chest | A 1936 watercolour of a Pennsylvania German dower chest | Clean low-poly topology on a simple box | 2,500 quads / 5,000 triangles |

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.51 1 295px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/reference-radio.jpg" alt="Reference photo of a silver and black 1962 Sony TR-725 transistor radio." width="1253" height="828" loading="lazy" style="margin: 0;" />
    <figcaption>The radio: a 1962 Sony TR-725. Photo: <a href="https://commons.wikimedia.org/wiki/File:Vintage_Sony_Transistor_Radio,_Model_TR-725,_Two-Band_%28AM-SW%29,_7_Transistors,_Made_In_Japan,_Circa_1962_%2849152925736%29.jpg">Joe Haupt, Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a> (cropped).</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.62 1 121px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/reference-nutcracker.jpg" alt="Reference photo of a wooden Erzgebirge nutcracker in a red coat and yellow trousers." width="466" height="938" loading="lazy" style="margin: 0;" />
    <figcaption>The nutcracker: a hand-painted Erzgebirge folk-art figure. Photo: <a href="https://commons.wikimedia.org/wiki/File:Erzgebirgische_Volkskunst._Nussknacker_2H1A1020WI.jpg">Kora27, Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> (background replaced).</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.74 1 143px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/reference-lamp.jpg" alt="Reference photo of a cream Anglepoise 1227 desk lamp with a twisted cord." width="690" height="938" loading="lazy" style="margin: 0;" />
    <figcaption>The lamp: an Anglepoise 1227. Photo: <a href="https://commons.wikimedia.org/wiki/File:Anglepoise_1227.jpg">renaissance chambara (Flickr), via Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> (cropped).</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.44 1 281px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/reference-chest.jpg" alt="Watercolour of a blue painted Pennsylvania German dower chest with three arched panels." width="1253" height="870" loading="lazy" style="margin: 0;" />
    <figcaption>The chest: Bernard Krieger, Pa. German Dower Chest, c. 1936. National Gallery of Art, Index of American Design, public domain.</figcaption>
  </figure>
</div>
## All the Tools Side by Side

From photos, the five generators made 15 models and two were usable. Astra made three, and all three were usable with cleanup. Skydive also made three, and none was usable. These are each tool's average scores for the radio, the lamp and the nutcracker, except for Skydive, whose averages leave out the nutcracker because we didn't score it on every metric. Each metric is out of 5 and the total is out of 60.

| Tool | Shape | Topology | UVs | Materials | Separate parts | Average total | Use it for |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Astra | 3.7 | 4.3 | 4.0 | 3.3 | 4.7 | 49.7 | Hard-surface props |
| Rodin | 2.3 | 3.0 | 3.3 | 3.3 | 2.3 | 40.7 | Chunky, solid props |
| Meshy | 3.7 | 2.7 | 2.0 | 3.7 | 2.0 | 37.0 | Thin, detailed shapes and text prompts |
| Skydive | 2.0 | 3.0 | 2.5 | 2.5 | 4.0 | 35.0 | No job we tested |
| Hunyuan | 3.3 | 1.0 | 1.3 | 3.0 | 2.0 | 34.5 | No job we tested |
| Tripo | 1.7 | 1.0 | 1.0 | 2.7 | 2.0 | 31.3 | No job we tested |
| TRELLIS 2 | 1.3 | 1.0 | 1.0 | 2.0 | 2.0 | 19.0 | No job we tested |

The next seven sections go through each tool in detail.

## Meshy: Best for Thin Shapes and Text Prompts

Meshy costs \$1.20 a model, the most of any generator we tested. It made two usable models out of six: a lamp from a photo and a radio from a prompt. No other generator kept the nutcracker's arms off its body.

| Model | Score | Usable? | In short |
| --- | --- | --- | --- |
| Radio from a prompt (7.5) | 43 | Yes, with cleanup | Everything we asked for is there |
| Lamp from a photo (7.1) | 40 | Yes, with cleanup | Good topology, failed cable |
| Nutcracker from a photo (7.1) | 38 | Maybe | Fine from a distance, messy up close |
| Radio from a photo (7.1) | 33 | Maybe | Lumpy side, front texture copied onto the back |
| Radio from two photos (7.1) | 32 | No | Six feet and a broken corner |
| Low-poly chest (T2.5) | 26 | No | A box that never closes |

### Photo to 3D

#### Lamp

This is the one generator lamp we'd use. The Anglepoise is all thin arms, springs and cable, and every other generator failed on it. Meshy kept the arms straight, kept the gap between the parallel rods, and gave the shade and the stepped base a clean outline. It came in at 8,284 quads, inside the target range, with edge flow that follows the shade and the arms.

The UVs were weaker. The pieces make sense, but a seam runs down the front of the shade, where everyone will see it, and the colour changes across the cut. The colour is right, though the roughness is off, so it doesn't react to light the way the real finish would. The cable is lumpy, and the springs are pills with coils painted on. The whole lamp is also one piece, so nothing can be selected or rigged. We estimate an hour and a half to two hours to fix the cable, split the parts, re-unwrap the shade and correct the materials.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.02 1 199px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-meshy-photo-topology.jpg" alt="Wireframe of Meshy&#x27;s lamp, with quads that follow the shade and the arms." width="1095" height="1071" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: quads that follow the shade and the arms.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.01 1 197px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-meshy-photo-uvs.jpg" alt="UV layout of Meshy&#x27;s lamp, with the shade cut into several strips." width="1088" height="1078" loading="lazy" style="margin: 0;" />
    <figcaption>UVs: recognisable pieces, with the shade cut into several strips.</figcaption>
  </figure>
</div>
<figure class="article-figure" style="max-width: 460px;">
  <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-meshy-photo-textured.jpg" alt="Meshy&#x27;s textured lamp: a close match in outline, with painted-on spring coils." width="937" height="1047" loading="lazy" style="margin: 0;" />
  <figcaption>Textured: the outline is right, but the seams show on the front of the shade and the coils are only painted on.</figcaption>
</figure>

#### Nutcracker

It works as a background prop. Its silhouette was good from every side: hat, head, belt, legs, and two separate arms with a clean gap. It had 11,085 quads, inside the range, and it was the first model we reviewed with believable gloss. From across a room, we'd use it.

Up close, the problems show. The hair and beard are crumpled clumps, the boots are lumpy, and the mesh was still full of non-manifold edges after we merged the duplicate points. Red bleeds into the teeth, the gold trim, the belt and the yellow trousers, and there's a visible seam on each hand. The walnut looks like a ball of pale wood. As our review notes put it, "From afar it looks decent; when you actually try to decode it, that's where the problems begin."

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-meshy-photo-closeup.jpg" alt="Close-up of the face of Meshy&#x27;s nutcracker, with red colour bleeding into the teeth." width="1146" height="940" loading="lazy" style="margin: 0;" />
  <figcaption>Meshy's nutcracker up close: red bleeding into the teeth and gold trim, and a walnut that reads as pale wood.</figcaption>
</figure>

#### Radio

From the front it passes, but the right side is lumpy, the small parts are mush, and the edge flow has no logic to it. Turn it around and you get the same grille and dial again, with SONY spelled backwards. Reflections from the photo were baked into the colour map, so they would stay put under a game's own lights. We marked it a maybe.

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/radio-meshy-photo-back.jpg" alt="The back of Meshy&#x27;s photo radio, a mirrored copy of the front with SONY reversed." width="1000" height="767" loading="lazy" style="margin: 0;" />
  <figcaption>The back of Meshy's photo radio: the front, mirrored.</figcaption>
</figure>

### Two photos

We then gave Meshy a photo of the radio's back as well, to see if it would stop guessing, and the result got worse. The new radio has six feet, probably because the two photos didn't line up and it kept both sets. The top-right corner broke away, a loose strip runs along the top edge, and flat, star-shaped facets spread across the back. The chrome is a mirror again. It scored 32, one point below the single-photo version.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.51 1 294px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-meshy-two-photos-front.jpg" alt="Front of Meshy&#x27;s radio made from two photos, with extra feet along the bottom edge." width="1274" height="846" loading="lazy" style="margin: 0;" />
    <figcaption>Meshy's two-photo radio: three feet along this edge, and three more behind.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.51 1 294px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-meshy-two-photos-back.jpg" alt="Wireframe of the back of Meshy&#x27;s two-photo radio, with star-shaped facets." width="1274" height="846" loading="lazy" style="margin: 0;" />
    <figcaption>The back: star-shaped facets around the screws and the switch.</figcaption>
  </figure>
</div>
### Text to 3D

We gave every tool the same prompt: a compact 1960s transistor radio, black below and silver above, a round chrome grille on the left, a tuning dial on the right, small brand text, one knob on top and rounded corners.

Meshy scored 43, ten points more than its photo radio. Everything on that list is there, and no other generator gave us a usable radio. The silhouette is a clean rounded box with feet. The count came to 4,981 quads against a 5,000 target, the UVs are large and straight, and it even added a brand name. The prompt only asked for small brand text, and Meshy wrote "ZENITH", which is a real radio maker, so check the branding before you use a model like this.

The flaws are small. The knob looks odd, the dial window wobbles slightly, a seam runs across the base, and the back has garbled mirrored text. We estimate 1 to 1.5 hours of cleanup.

Our best explanation for the jump is that these tools first draw an image from the prompt, then build from that image. A clean, evenly lit picture is easier to rebuild than a real photo. Two caveats: this round had one object, and the text run used a newer version of Meshy than the photo run.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.28 1 249px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-meshy-text-shape.jpg" alt="Untextured radio that Meshy made from a prompt: a rounded box with a round grille, a dial and one knob." width="1222" height="957" loading="lazy" style="margin: 0;" />
    <figcaption>Shape: a clean rounded box with feet and one knob.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.19 1 233px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-meshy-text-topology.jpg" alt="Wireframe of Meshy&#x27;s prompt radio, with loops around the grille and the dial." width="1184" height="991" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: 4,981 quads, with loops around the grille and the dial.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.00 1 195px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-meshy-text-uvs.jpg" alt="UV layout of Meshy&#x27;s prompt radio, in large straight pieces." width="1085" height="1084" loading="lazy" style="margin: 0;" />
    <figcaption>UVs: large, straight pieces a texture artist can paint on.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.38 1 268px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-meshy-text-textured.jpg" alt="Meshy&#x27;s prompt radio with textures: silver above, black below, and a Zenith Transistor label." width="1272" height="924" loading="lazy" style="margin: 0;" />
    <figcaption>Textured: every item from the prompt, with the name of a real brand, Zenith, that we never asked for.</figcaption>
  </figure>
</div>
### Low poly

Meshy T2.5 is the company's low-poly specialist, and the painted chest should have been an easy job. The outline is fine, but the arched panels are missing or folded inwards, parts are see-through, and the box hangs open. Long triangle fans cover every flat panel, so light breaks across them. It scored 26, the lowest of the three chests, and at \$1.20 it cost three times as much as the winner, Hyper3D Low Poly. It would be faster to rebuild the box than to fix it.

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/chest-meshy-low-poly.jpg" alt="Meshy T2.5&#x27;s low-poly chest from behind, with see-through panels and an open box." width="1300" height="785" loading="lazy" style="margin: 0;" />
  <figcaption>Meshy T2.5's chest from behind: see-through panels and a box that never closes.</figcaption>
</figure>

## Rodin and Hyper3D: Best Value on Chunky Shapes

Rodin is made by Hyper3D, which also sells a low-poly tool and a tool that rebuilds dense meshes. Each one costs \$0.40 a model. Together they made two usable models out of eight: the nutcracker and the chest.

| Model | Score | Usable? | In short |
| --- | --- | --- | --- |
| Nutcracker from a photo | 45 | Yes, with cleanup | Best generator model, arms fused into the body |
| Radio from a photo | 43 | No | Tidy UVs, warped side |
| Low-poly chest (Low Poly) | 42 | Yes, with cleanup | A real, closed box |
| Radio from two photos | 38 | No | Better back paint, leaning body |
| Lamp from a photo | 34 | No | Soft, tilted shade, paint turned into ceramic |
| Nutcracker rebuilt from Tripo's mesh | 34 | No | Cleaner quads, arms still fused |
| Nutcracker rebuilt from Rodin's mesh | 33 | No | Good edge flow, bad shape |
| Radio from a prompt | 32 | No | Soft and puffy, with a loose flap |

### Photo to 3D

#### Nutcracker

This is the best generator model of the test. The silhouette was right from every side, and there was no non-manifold geometry once the duplicate points were merged. It came in at 8,126 quads, inside the target range, for 40 cents and 100 seconds.

The wireframe is an even grid. The loops go around the chest opening but ignore the arms, the belt and the face, which is fine for a prop that doesn't move and a problem for one that does. The UVs are cut into logical pieces, with some space wasted between them.

The paint is the closest to the photo of any generator. The trousers are paler than the real ones, the hat pin isn't quite round, and the hair is a smooth lump that only reads as hair because of the texture. There was very little bleeding.

Its one serious flaw is the arms, which were sculpted into the body and sink into the torso. The legs can be selected as separate parts, but the hands and the walnut only half select. Cutting the arms free, rebuilding the jacket behind them and re-baking the exposed areas would take an estimated one to two hours.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.62 1 121px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rodin-photo-shape.jpg" alt="Rodin&#x27;s nutcracker without textures: a clean outline with arms pressed into the jacket." width="735" height="1300" loading="lazy" style="margin: 0;" />
    <figcaption>Shape: a clean outline, with the arms pressed into the jacket.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.87 1 169px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rodin-photo-topology.jpg" alt="Wireframe of Rodin&#x27;s nutcracker: an even grid of quads." width="1007" height="1163" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: an even grid of quads, though the loops don't follow the arms, belt or face.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.00 1 196px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rodin-photo-uvs.jpg" alt="UV layout of Rodin&#x27;s nutcracker, cut into logical pieces." width="1085" height="1081" loading="lazy" style="margin: 0;" />
    <figcaption>UVs: logical pieces, with some space wasted between them.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.22 1 238px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rodin-photo-textured.jpg" alt="Rodin&#x27;s textured nutcracker beside the reference photo, with paler trousers than the original." width="1197" height="979" loading="lazy" style="margin: 0;" />
    <figcaption>Textured: Rodin's nutcracker (left) beside the reference photo (right).</figcaption>
  </figure>
</div>
#### Radio

On paper it's the second-best generator model from a photo, at 43 points. The UVs are two large, tidy islands, close to what a person would do. It had the least baked-in lighting of the radios, the quads were clean, and the back wasn't copied from the front.

From the side, though, the body is warped, one knob has melted into its slot, and the box no longer reads as a box. Under our silhouette rule that's a fail no matter how good the rest is, because a warped box means remodelling the box. It looks finished only from the angle the tool was shown.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.01 1 197px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-rodin-photo-uvs.jpg" alt="UV layout of Rodin&#x27;s radio: two large, tidy islands." width="1088" height="1077" loading="lazy" style="margin: 0;" />
    <figcaption>Rodin's radio UVs: two large islands a texture artist can work with.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.62 1 121px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-rodin-photo-side.jpg" alt="Rodin&#x27;s radio from the side, with a warped body." width="767" height="1300" loading="lazy" style="margin: 0;" />
    <figcaption>The same radio from the side: a warped box.</figcaption>
  </figure>
</div>
#### Lamp

Rodin struggles with anything thin. The shade is tilted, the arms wobble, and the cable ends in mid-air. It used 9,298 quads, 24% over the target. The material is wrong too: where the photo has smooth, mottled paint, Rodin made something closer to cracked ceramic. The quads themselves were decent, which didn't help, because the shape under them needed rebuilding.

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-rodin-photo-shade.jpg" alt="Close-up of Rodin&#x27;s lamp shade, with a cracked, ceramic-looking surface." width="1089" height="1048" loading="lazy" style="margin: 0;" />
  <figcaption>Rodin's lamp shade: a cracked, ceramic-looking surface where the photo has smooth paint.</figcaption>
</figure>

### Two photos

With a photo of the radio's back, Rodin painted a better back on a worse shape. The back finally has a dark panel, screws and a label, and from the front this was the most convincing generator radio in the test. But one screw is only painted on, a knob is a lump, the feet are spikes, and the whole radio leans like a wedge. The UVs got worse as well, with heavy stretching across the front and back. It scored 38, five points below the single-photo version.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.51 1 294px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-rodin-two-photos-back.jpg" alt="The back of Rodin&#x27;s two-photo radio, with a dark panel, screws and a label." width="1274" height="846" loading="lazy" style="margin: 0;" />
    <figcaption>Rodin's two-photo radio: the back finally looks like a radio's back.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.51 1 294px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-rodin-two-photos-side.jpg" alt="Rodin&#x27;s two-photo radio from the side, leaning like a wedge." width="1274" height="846" loading="lazy" style="margin: 0;" />
    <figcaption>The same model from the side: the body leans like a wedge.</figcaption>
  </figure>
</div>
### Text to 3D

Rodin scored 32, eleven points below its photo radio. It made a soft, puffy block with a flap floating off one side and a wobbly knob. One panel looks hammered out of metal, the brand text can't be read, and everything has a mirror finish. Rodin is good at matching a real photo, and a prompt gives it nothing to match, so use it with a photo.

<figure class="article-figure" style="max-width: 460px;">
  <img src="/blog/are-ai-3d-tools-ready-for-production/radio-rodin-text-side.jpg" alt="Rodin&#x27;s prompt radio from the side: a puffy body with a loose flap." width="1028" height="1071" loading="lazy" style="margin: 0;" />
  <figcaption>Rodin's text radio from the side: a puffy body with a loose flap.</figcaption>
</figure>

### Low poly

Hyper3D Low Poly built a real chest, which the other two low-poly tools didn't. The lid, arches, pillars, feet, handles and back were all there, and the box was closed on every side. It took 27 seconds and came in at 1,210 quads, about half the budget, without losing the shape. That is well under our 20% leeway, but a box that holds its shape on fewer polygons is no problem for an engine, so we still gave it 4 out of 5 on poly budget.

The mesh still needs work. The arches are fans of faces from one centre point, which is fine for a static prop and bad for anything you'd subdivide. The lid and the back have quads they don't need, the outline wobbles a little, and the handles are flat. The painted front is squeezed into a small strip of UV space, so the stripes on the pillars look smudged. We estimate 1.5 to 2.5 hours of cleanup.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.62 1 316px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/chest-hyper3d-low-poly-topology.jpg" alt="Wireframe of Hyper3D Low Poly&#x27;s chest: a closed box with fan-shaped arches." width="1274" height="786" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: a real closed box, with each arch built as a fan from one centre point.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.91 1 177px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/chest-hyper3d-low-poly-textured.jpg" alt="Close-up of Hyper3D Low Poly&#x27;s textured chest, with painted tulips and birds and smudged pillar stripes." width="1032" height="1139" loading="lazy" style="margin: 0;" />
    <figcaption>Textured: the tulips and birds are all there, but the pillar stripes are smudged.</figcaption>
  </figure>
</div>
### Rebuilding a dense mesh

Hyper3D Mesh-to-3D promises to turn a dense AI mesh into a clean one. We gave it two dense nutcrackers, one from Tripo and one from Rodin, and asked for 10,000 quads. Both came back with about 4,800.

The topology did improve. Tripo's random triangles became an even grid, and the Rodin version has rings around the arms and legs, the best flow of the two. But the tool copies whatever shape it's given. Tripo's arms stayed fused, with a dark streak baked down the torso where each arm touched it. The Rodin version has a hole at the belt buckle, a jacket that tapers like a pencil skirt, and smeared colour on every surface the original cameras couldn't see. It would be faster to start from Rodin's 45-point nutcracker.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.69 1 134px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rebuilt-from-tripo.jpg" alt="The nutcracker that Hyper3D Mesh-to-3D rebuilt from Tripo&#x27;s mesh, with arms fused to the body." width="894" height="1300" loading="lazy" style="margin: 0;" />
    <figcaption>Rebuilt from Tripo's mesh, 34 points: decent from a distance, with the arms still fused.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.69 1 134px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rebuilt-from-tripo-topology.jpg" alt="Wireframe of the nutcracker rebuilt from Tripo&#x27;s mesh: an even grid with messy knees and belt." width="893" height="1300" loading="lazy" style="margin: 0;" />
    <figcaption>Its topology: an even grid, with messy spots at the knees, belt and walnut.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.69 1 134px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rebuilt-from-rodin.jpg" alt="The nutcracker that Hyper3D Mesh-to-3D rebuilt from Rodin&#x27;s mesh, with a tapered jacket and thin legs." width="894" height="1300" loading="lazy" style="margin: 0;" />
    <figcaption>Rebuilt from Rodin's mesh, 33 points: a tapered jacket and thin, odd legs.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.69 1 134px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-rebuilt-from-rodin-topology.jpg" alt="Wireframe of the nutcracker rebuilt from Rodin&#x27;s mesh, with rings on the arms and legs." width="893" height="1300" loading="lazy" style="margin: 0;" />
    <figcaption>Its topology: good rings on the arms and legs, too dense around the beard, with a hole at the belt buckle.</figcaption>
  </figure>
</div>
## Hunyuan: Good Outlines, Too Many Polygons

Hunyuan 3D Pro costs about \$0.68 a model. It made some of the best-looking shapes in the test, but two of its four models failed and the other two are a maybe. One problem runs through all of them: it can't go below 40,000 faces, which is why we left poly budget out of its scores.

| Model | Score | Usable? | In short |
| --- | --- | --- | --- |
| Radio from a prompt | 37 | Maybe | Decent shape, garbled dial, messy surfaces |
| Radio from a photo | 36 | Maybe | Best generator outline, but only at 40,000 triangles |
| Nutcracker from a photo | 35 | No | Arms sunk into the jacket, teeth stained red |
| Lamp from a photo | 33 | No | Centre spring missing |

### Photo to 3D

#### Radio

It has the best outline of any generator radio. The dial, the screws and the grille ring are crisp, the SONY badge is raised and readable, and the back is believable. The mesh was clean too, with no non-manifold geometry after a merge. On a turntable, it looks finished.

But it uses 40,006 triangles, four times our target, and that's Hunyuan's minimum. The triangles are dense and irregular, with no loops to select. When we remeshed the radio down to 5,000 quads, it came out jagged with one setting and melted with the other, as the pictures in our review process show.

The UVs are packed tightly, with seams in strange places, and are impractical to edit by hand. The small text under the dial is unreadable, and the silver is far too reflective. It's a maybe: the shape is good, but an artist would have to rebuild the mesh.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.28 1 249px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-hunyuan-photo-shape.jpg" alt="Hunyuan&#x27;s untextured radio, with a crisp grille ring, dial and raised badge." width="1221" height="956" loading="lazy" style="margin: 0;" />
    <figcaption>Shape: the best outline of any generator radio, down to the badge.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.35 1 263px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-hunyuan-photo-topology.jpg" alt="Wireframe of Hunyuan&#x27;s radio: 40,006 dense, irregular triangles." width="1258" height="931" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: 40,006 irregular triangles, four times the budget.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.03 1 200px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-hunyuan-photo-uvs.jpg" alt="UV layout of Hunyuan&#x27;s radio: many small pieces packed tightly." width="1097" height="1069" loading="lazy" style="margin: 0;" />
    <figcaption>UVs: small pieces packed tightly, with seams in strange places.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.51 1 294px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-hunyuan-photo-textured.jpg" alt="Hunyuan&#x27;s textured radio, with a convincing grille and a mirror-like silver panel." width="1274" height="846" loading="lazy" style="margin: 0;" />
    <figcaption>Textured: a convincing grille and badge, with silver that turned into a mirror.</figcaption>
  </figure>
</div>
#### Lamp

The arms are thin and straight, even the joints are modelled, and the outline is good. But the centre spring is gone, the cable hangs in the air under the shade instead of reaching the base, and Hunyuan modelled a light bulb inside the shade that nobody will see. It used about 40,000 faces here as well, against a target of 15,000 triangles. A good silhouette with floating and missing parts still has to be rebuilt, so it's a no.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.95 1 186px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-hunyuan-photo-shape.jpg" alt="Hunyuan&#x27;s untextured lamp: straight arms, a cut-off cable and no centre spring." width="1057" height="1107" loading="lazy" style="margin: 0;" />
    <figcaption>Hunyuan's lamp: clean arms, a cut-off cable and no centre spring.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.74 1 145px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-hunyuan-photo-shade-wireframe.jpg" alt="Wireframe of Hunyuan&#x27;s lamp shade, with a light bulb modelled inside it." width="930" height="1250" loading="lazy" style="margin: 0;" />
    <figcaption>The shade in wireframe: thousands of triangles spent on a hidden bulb.</figcaption>
  </figure>
</div>
#### Nutcracker

It looks good from the front. The hat, the boots and the trousers all came out well. The arms sink into the jacket, though, something is off around the belt and the tops of the legs, and the hair at the back is one big blob. Hunyuan sculpted the moustache in 3D, where an artist would paint it. The hair has a metallic sheen, colour bleeds on the hands and the buttons, and the teeth look bloody. The topology would have to be redone by hand.

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-hunyuan-photo-closeup.jpg" alt="Close-up of Hunyuan&#x27;s nutcracker, with a sculpted moustache, metallic hair and red-stained teeth." width="870" height="439" loading="lazy" style="margin: 0;" />
  <figcaption>Hunyuan's nutcracker: a sculpted moustache, glossy metallic hair and teeth stained red.</figcaption>
</figure>

### Text to 3D

From the prompt, Hunyuan made its highest-scoring model, at 37. The shape is close to what we asked for, with the grille, the dial and a single knob all in the right place. It skipped the brand text and added a trim band and a rear grille we didn't ask for. The dial scale is garbled, the surfaces inside the dial window are lumpy, and colour bleeds in several places. The shape is good but the mesh has no usable flow, so it's a maybe.

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/radio-hunyuan-text-textured.jpg" alt="Hunyuan&#x27;s prompt radio, with the grille, dial and knob in place and a garbled dial scale." width="1300" height="901" loading="lazy" style="margin: 0;" />
  <figcaption>Hunyuan's text radio: the right parts in the right places, with a garbled dial.</figcaption>
</figure>

## Tripo: The Most Detail, Crumpled

Tripo costs \$0.50 a model, or \$1.10 for its low-poly tool, P2. It attempts more detail than any other generator we tested and crumples most of it. None of its five models was usable.

| Model | Score | Usable? | In short |
| --- | --- | --- | --- |
| Nutcracker from a photo | 33 | No | Leans sideways, arms fused into the jacket |
| Lamp from a photo | 32 | No | Modelled a real spring, but lumpy all over |
| Radio from a photo | 29 | No | Crumpled |
| Radio from a prompt | 28 | No | Extra knobs, an extra speaker and a box on the side |
| Low-poly chest (P2) | 27 | No | Hollow behind the front panel |

### Photo to 3D

#### Nutcracker

This is Tripo's highest score, and it still fails. From the front, with textures on, it's easy to like. From the side the whole figure leans, the base and the belt wobble, and the arms are pressed into the jacket with no gap. Tripo also sculpted the eyes and the moustache, which should be paint on a flat face.

The polygon count was fine, at 19,250 triangles. The triangles themselves are random, with no loops at all, and a remesh wouldn't give them any. The UVs are hundreds of fragments packed by an automatic atlas. They display correctly, but nobody could repaint them by hand. The texture is noisy, with wood grain in the wrong places and hair that shines like plastic.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.75 1 146px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-tripo-photo-shape.jpg" alt="Tripo&#x27;s untextured nutcracker, with sculpted eyes and moustache and arms pressed into the body." width="935" height="1253" loading="lazy" style="margin: 0;" />
    <figcaption>Shape: sculpted eyes and moustache, and arms pressed into the body.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.80 1 155px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-tripo-photo-topology.jpg" alt="Close wireframe of Tripo&#x27;s nutcracker: random triangles with no loops." width="966" height="1215" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: dense, random triangles with no loops.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.01 1 196px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-tripo-photo-uvs.jpg" alt="UV layout of Tripo&#x27;s nutcracker: hundreds of small fragments." width="1085" height="1078" loading="lazy" style="margin: 0;" />
    <figcaption>UVs: hundreds of fragments, impractical to edit by hand.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.75 1 146px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-tripo-photo-textured.jpg" alt="Tripo&#x27;s textured nutcracker from the front, with plastic-looking hair." width="935" height="1253" loading="lazy" style="margin: 0;" />
    <figcaption>Textured: good from the front, with plastic-looking hair and highlights painted onto the sleeves.</figcaption>
  </figure>
</div>
#### Lamp

Tripo modelled the rungs between the arms and tried a real centre spring, where Meshy painted one and Hunyuan left it out. The spring came out as a lumpy column, the rods have visible seams, and the outline wobbles. Colour from the neighbouring parts bled onto the spring. The count was inside the range, at 14,358 triangles, so the budget wasn't the problem.

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-tripo-photo-closeup.jpg" alt="Close-up of Tripo&#x27;s lamp, with a lumpy centre spring." width="823" height="817" loading="lazy" style="margin: 0;" />
  <figcaption>Tripo's lamp: a real attempt at the centre spring, and a lumpy result.</figcaption>
</figure>

#### Radio

It scored 29, with the worst topology of the radios. The body looks dented, the metal is a noisy mirror, and the UVs are tiny fragments. Tripo also tried to model the lettering in 3D, which was more detail than it could manage.

### Text to 3D

Tripo couldn't follow the prompt. We asked for one knob on top, and it added several, plus an extra speaker and a box on the side that looks like a second, smaller radio. The whole model leans, the back wobbles, and everything is far too glossy. It scored 28, about the same as its photo version.

<figure class="article-figure" style="max-width: 460px;">
  <img src="/blog/are-ai-3d-tools-ready-for-production/radio-tripo-text-side.jpg" alt="Tripo&#x27;s prompt radio from the side, with a second small box stuck to it." width="833" height="1044" loading="lazy" style="margin: 0;" />
  <figcaption>Tripo's text radio from the side: a second little box nobody asked for.</figcaption>
</figure>

### Low poly

Tripo P2's chest looks fine from the front. Behind that, the back and the sides are an open frame of disconnected pieces. The flat panels are long triangle fans, so light breaks across the paint, and the painted arches got tiny UV islands while the plain panels got huge ones. At \$1.10, it cost nearly three times as much as Hyper3D's chest.

<figure class="article-figure">
  <img src="/blog/are-ai-3d-tools-ready-for-production/chest-tripo-low-poly.jpg" alt="Tripo P2&#x27;s chest from behind: a front panel on an open frame." width="1263" height="906" loading="lazy" style="margin: 0;" />
  <figcaption>Tripo P2's chest from behind: a front panel on an open frame.</figcaption>
</figure>

## TRELLIS 2: Broken on Every Object

TRELLIS 2 is the open one: free to run yourself, or \$0.30 a model hosted. It was also the fastest of the five generators, at 23 to 41 seconds a model. It came last on all three objects, and none of them was usable.

| Model | Score | Usable? | In short |
| --- | --- | --- | --- |
| Nutcracker from a photo | 21 | No | Broken back, front buttons copied onto it |
| Radio from a photo | 18 | No | Holes in the front and the back |
| Lamp from a photo | 18 | No | Disconnected pieces |

### Radio

The surface has real holes in it, around the grille, in the front panel and all over the back, and one top corner is torn. The wireframe is a tangle of long, random triangles. At 4,505 of them, it's also less than half our target, so there isn't enough mesh to describe the shape. The UVs are the worst kind of automatic atlas, tiny pieces with no visible logic. The texture is the best part, because from straight on you can tell it's meant to be a Sony radio. With this many holes, starting again would be faster than cleaning it up.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.21 1 236px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-trellis-photo-shape.jpg" alt="TRELLIS 2&#x27;s untextured radio, with holes around the grille and in the front panel." width="1190" height="982" loading="lazy" style="margin: 0;" />
    <figcaption>Shape: holes around the grille and in the front panel.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.47 1 287px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-trellis-photo-topology.jpg" alt="Wireframe of TRELLIS 2&#x27;s radio: long, random triangles with gaps." width="1274" height="866" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: long, random triangles with gaps between them.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.00 1 196px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-trellis-photo-uvs.jpg" alt="UV layout of TRELLIS 2&#x27;s radio: tiny fragments with no visible logic." width="1086" height="1083" loading="lazy" style="margin: 0;" />
    <figcaption>UVs: tiny fragments with no visible logic.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.27 1 248px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-trellis-photo-textured.jpg" alt="TRELLIS 2&#x27;s textured radio: the right colours on a broken, dented surface." width="1220" height="960" loading="lazy" style="margin: 0;" />
    <figcaption>Textured: the right colours on a broken surface.</figcaption>
  </figure>
</div>
### Lamp

From a distance the outline is close, but the cable is cut in two, parts float without touching, and thin flaps stick out around the springs. Non-manifold edges were everywhere, even after we merged more than 4,000 duplicate points.

### Nutcracker

It's a rough, pitted figure that reads from the front. TRELLIS copied the jacket's front buttons onto the back and turned the beard into a fur collar. The paint looks like a child coloured it in. We kept this review short, without a full wireframe or UV check.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.00 1 196px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-trellis-photo-textured.jpg" alt="TRELLIS 2&#x27;s textured lamp, with its cable cut in two." width="1085" height="1081" loading="lazy" style="margin: 0;" />
    <figcaption>TRELLIS's lamp: the cable is cut in two.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.71 1 138px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-trellis-photo-back.jpg" alt="The back of TRELLIS 2&#x27;s nutcracker, with the jacket&#x27;s front buttons copied onto it." width="914" height="1287" loading="lazy" style="margin: 0;" />
    <figcaption>The back of TRELLIS's nutcracker, with the front buttons copied onto it.</figcaption>
  </figure>
</div>
## GPT-6.3 Astra: The Cleanest Models, With Invented Details

### How it's different

Astra looked up the real objects, built each one in Blender from separate parts, then checked renders of its own work and fixed what it found. The lamp has 46 parts and the nutcracker has 64. Its edges stay crisp because they come from simple shapes with bevels, the way an artist builds a prop.

It took 6 to 18 minutes a model on a \$20 ChatGPT Plus plan. All three models were usable with cleanup, and each got the highest score for its object. It also had help the generators didn't, because it could search the web and correct itself.

| Model | Score | Usable? | Estimated cleanup | In short |
| --- | --- | --- | --- | --- |
| Radio from a photo | 58 | Yes, with cleanup | 20 to 30 min | Matches the photo from every side |
| Nutcracker from a photo | 46 | Yes, with cleanup | 2.5 to 3.5 hrs | Clean mesh, wrong hair and beard |
| Lamp from a photo | 45 | Yes, with cleanup | 2.5 to 3 hrs | Clean arms, invented cord and plug |

### Radio

It scored 58 out of 60, the highest score in the test. The front, side and back all match the Sony. The edges are sharp where they should be and soft where they should be, the dials are separate parts, and there was no non-manifold geometry.

The topology is the best we saw. It has 4,986 quads, with long quads on the flat panels and density only where the curves need it. The UVs are just as sensible, with big, clean islands for the front, back and grille, though there are many thin strips for the bevels. The chrome, the plastic and the painted text all have the right materials, with no lighting baked in.

The flaws are small: a stray thin rod next to the grille ring, and a pinched corner where the white and black paint meet the side. We estimate 20 to 30 minutes of cleanup. Every other usable model needs at least an hour.

Some of that comes from research. Astra found the radio's real dimensions and a photo of its back by itself, which the generators didn't get in the one-photo round. A radio is also the easiest kind of object for this approach, since it's mostly boxes and circles.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.24 1 241px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-astra-shape.jpg" alt="Astra&#x27;s untextured radio, with flat panels, crisp edges and a proper grille ring." width="1207" height="975" loading="lazy" style="margin: 0;" />
    <figcaption>Shape: flat panels, crisp edges and a proper grille ring.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.53 1 298px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-astra-topology.jpg" alt="Wireframe of Astra&#x27;s radio: long quads on the flat panels and dense ones around the curves." width="1274" height="834" loading="lazy" style="margin: 0;" />
    <figcaption>Topology: long quads on the flat panels, with density only around the curves.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.99 1 194px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-astra-uvs.jpg" alt="UV layout of Astra&#x27;s radio: large, clean islands and many thin strips." width="1079" height="1087" loading="lazy" style="margin: 0;" />
    <figcaption>UVs: large, clean islands for the main panels, plus many thin strips for the edges.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.46 1 284px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-astra-textured.jpg" alt="Astra&#x27;s textured radio: a white and black body, a chrome grille ring and a readable Sony badge." width="1274" height="874" loading="lazy" style="margin: 0;" />
    <figcaption>Textured: two-tone body, chrome ring and a readable SONY badge.</figcaption>
  </figure>
</div>
### Lamp

Astra's lamp scored 45, the highest lamp score, and took under six minutes. The stand is excellent, the thin arms stay apart, and every part can be selected, all at 4,876 quads.

The details don't match the photo, though. The knotted cable became a plain cord ending in a plug that isn't there. The cord itself should be two twisted wires, and Astra painted stripes on a single tube. The cord runs through the stand instead of beside it, the bracket behind the shade is twisted, the centre spring is a painted cylinder, and everything reads as plastic. There was also a leftover junk UV map to delete.

We estimate 2.5 to 3 hours of cleanup, against 1.5 to 2 for Meshy's lamp.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.13 1 220px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-astra-cord-plug.jpg" alt="Astra&#x27;s lamp, with a plain cord that ends in a plug the reference photo doesn&#x27;t have." width="1151" height="1018" loading="lazy" style="margin: 0;" />
    <figcaption>The cord ends in a plug the reference photo doesn't have, and the knot at the base is gone.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.85 1 166px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-astra-closeup.jpg" alt="Close-up of Astra&#x27;s lamp, with coils and a twisted cord painted as stripes on smooth shapes." width="1001" height="1174" loading="lazy" style="margin: 0;" />
    <figcaption>The coils and the cord's twist are stripes painted on smooth shapes, and the metal reads as plastic.</figcaption>
  </figure>
</div>
### Nutcracker

Astra's nutcracker scored 46, one point above Rodin's. The silhouette is clean, the topology flows well at 4,968 faces, most parts can be selected, and it had no colour bleeding and no baked lighting at all. The face is good, and the only damage is a small cut in the belt.

The problem is accuracy again. The hair and beard are carved into spiky bunches, where the real figure has a soft band of fur. The beard runs straight down into the belt instead of curving back, the teeth are huge, and the walnut texture is off. The reference is a worn, hand-painted toy, and this one is glossy enough to be new plastic.

We estimate 2.5 to 3.5 hours to fix that, against 1 to 2 for Rodin's nutcracker. Most of it is the beard, the hair and the wear on the paint.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.82 1 161px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-astra-textured.jpg" alt="Astra&#x27;s textured nutcracker, with separate arms and a glossy finish." width="983" height="1193" loading="lazy" style="margin: 0;" />
    <figcaption>Astra's nutcracker: a clean silhouette and separate arms, but as glossy as a new plastic toy.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.18 1 230px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-astra-beard.jpg" alt="Close-up of the beard on Astra&#x27;s nutcracker, which runs straight down to the belt." width="1178" height="997" loading="lazy" style="margin: 0;" />
    <figcaption>The beard runs straight down to the belt, and the teeth are oversized.</figcaption>
  </figure>
</div>
## Skydive: Separate Parts, Wrong Shapes

### How it's different

[Skydive](https://openai.com/index/meet-skydive/) is OpenAI's new computer-use tool. You tell it what you want and it works your desktop apps for you, more than 10 times faster than ChatGPT's existing computer use, by OpenAI's own numbers. It came out while we were finishing this article, so naturally we gave it this very draft to read and asked it to build the same three objects in Blender. That way it already knew our targets, our scoring and where the other tools had gone wrong. When it said the models needed cleanup, we gave it time for that too. All of it took about 38 minutes, against about 31 for Astra's three, and none of the models was usable.

| Model | Score | Usable? | Estimated cleanup | In short |
| --- | --- | --- | --- | --- |
| Radio from a photo | 37 | No | 3 to 4 hrs | One dial out of three, facing the wrong way |
| Lamp from a photo | 33 | No | Faster to start over | Loose springs and rods that don't connect |
| Nutcracker from a photo | 25 out of 45 | No | Faster to start over | Separate arms, egg-shaped hair |

### Radio

From the front you can tell it's our Sony, but once you turn it to the side, the grille ring and the lettering are floating in front of the body instead of sitting on it. The real radio has three dials, but Skydive made only one and turned it sideways, so it sticks out of the corner like a wheel. It also skipped the feet, and the screw on top is just a plain disc. It scored 37, which is higher than Meshy's photo radio, but with this many parts wrong or missing it fails our silhouette check, so it's still a no.

The body is a bevelled box with long quads on the flat sides, which is enough for a prop that never bends. The round face of the dial is one big n-gon with dozens of edges, though, so there are no edge loops to work with when you need to bevel or change it. Skydive also modelled every grille dot and every letter of SONY, which a texture could have covered, and both showed up as non-manifold before we merged the duplicate points. The whole radio came to 2,994 faces against a target of 5,000, so there was enough left over to build the missing dials.

The UVs are laid out neatly, but there isn't much painted on them. Each part is one flat colour, SONY is in a different font with a faint copy of itself showing behind it, and the dial numbers and the "7 TRANSISTOR" text are missing. To finish it, we'd have to model the dials, unwrap them and then texture the whole radio properly, which we estimate at 3 to 4 hours.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.77 1 151px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-skydive-side.jpg" alt="Skydive&#x27;s radio from the side, with the grille ring floating off the body and a dial sticking out of the corner." width="952" height="1232" loading="lazy" style="margin: 0;" />
    <figcaption>From the side, the grille ring floats off the body and the dial faces the wrong way.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.54 1 301px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-skydive-topology.jpg" alt="Wireframe of Skydive&#x27;s radio, with every grille dot and letter built as geometry." width="1274" height="826" loading="lazy" style="margin: 0;" />
    <figcaption>Long quads on the flat sides, and every grille dot and letter built as geometry.</figcaption>
  </figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.01 1 197px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-skydive-uvs.jpg" alt="UV layout of Skydive&#x27;s radio, in neat straight pieces." width="1088" height="1077" loading="lazy" style="margin: 0;" />
    <figcaption>The UVs, neatly laid out in straight pieces.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 1.61 1 314px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/radio-skydive-textured.jpg" alt="Skydive&#x27;s textured radio: flat colours, the wrong font and no numbers on the dial." width="1274" height="790" loading="lazy" style="margin: 0;" />
    <figcaption>With textures on: flat colours, the wrong font and no numbers on the dial.</figcaption>
  </figure>
</div>
### Lamp

The pose is close to the photo and the arms are thin and straight, which most of the generators couldn't manage. But the parts don't meet where they should. The two rods at the back miss the joint at the top and stop just short of the base, so they aren't holding anything up. The real lamp has a spring in the middle with a metal cylinder on either side, and Skydive replaced all three with two loose coils that hang next to the arms. It did make a cord, but where the photo has twisted gold wire, this one is a stiff black tube that goes straight through the base and stops in mid-air. The base is also much too big for the lamp standing on it.

At 8,148 faces it's close enough to our 7,500 target, though far too many of those went into the coils. The UVs are mostly long, thin strips with a lot of empty space around them, and the mottled paint from the photo came out as one plain gold. With this much to reconnect and rebuild, we'd rather start over.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 1.17 1 229px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-skydive-cord-base.jpg" alt="The base of Skydive&#x27;s lamp, with a stiff black cord running through it and loose coils." width="1169" height="997" loading="lazy" style="margin: 0;" />
    <figcaption>The cord cuts through the base, and the coils end without touching anything.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.86 1 168px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/lamp-skydive-coils-wireframe.jpg" alt="Wireframe of the coils on Skydive&#x27;s lamp, much denser than the arms." width="1007" height="1168" loading="lazy" style="margin: 0;" />
    <figcaption>The coils in wireframe, much denser than the arms next to them.</figcaption>
  </figure>
</div>
### Nutcracker

Skydive kept the arms separate from the body, which Rodin, Tripo and Hunyuan all failed to do, and most of the colours are where they should be. But the figure looks like basic shapes stacked on top of each other. The hat, the head and the jacket are one straight tube, the hair is an egg on each side of the head, and the beard is another egg on the chest. From the side you can see the gold trim sticking out in front of the jacket. The paint is flat, and black marks from the boots run up into the yellow trousers.

The count was almost exactly what we asked for, at 20,164 triangles. We didn't check the topology, UVs or mesh health, because the silhouette had already failed and the verdict wouldn't have changed, so this one is scored out of 45 and not 60.

<div style="display: flex; flex-wrap: wrap; gap: 20px 16px; align-items: flex-start; margin: 2.2em 0;">
  <figure class="article-figure" style="flex: 0.76 1 147px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-skydive-side.jpg" alt="Skydive&#x27;s nutcracker from the side, with the gold trim sticking out in front of the jacket." width="941" height="1246" loading="lazy" style="margin: 0;" />
    <figcaption>From the side, the gold trim sticks out in front of the jacket.</figcaption>
  </figure>
  <figure class="article-figure" style="flex: 0.78 1 152px; min-width: 0; margin: 0;">
    <img src="/blog/are-ai-3d-tools-ready-for-production/nutcracker-skydive-textured.jpg" alt="Skydive&#x27;s textured nutcracker, with separate arms and egg-shaped hair and beard." width="955" height="1228" loading="lazy" style="margin: 0;" />
    <figcaption>With textures on: separate arms, flat paint, and eggs for hair and a beard.</figcaption>
  </figure>
</div>
## Shared Mistakes and Best Value

### Mistakes they share

- A photo doesn't show that an arm is a separate part, so Rodin, Tripo and Hunyuan fused the nutcracker's arms into its jacket. Meshy, Astra and Skydive kept them apart.
- No generator model had a truly crisp edge. Box corners were soft and flat panels waved.
- Every generator failed the lamp's cable.
- Metals came out as mirrors and paint came out like plastic almost everywhere. Astra's radio got its materials right.
- Small parts such as teeth, belts and springs often picked up colour from the pieces next to them in the UV layout.
- With only a front photo, the back is a guess. A second photo improved Rodin's paint, but neither Rodin nor Meshy made a better model with it.
- The generators failed on quality, and Astra failed on accuracy.

### Best value pick

Rodin is the best value among the generators. It was the cheapest closed generator at \$0.40 a model, had the highest average and produced the best single model. It does well on simple, chunky shapes and turns soft on anything thin. Meshy is the opposite: it costs three times as much and does better on thin parts and gaps. Astra outscored both, but we estimate its lamp needs more cleanup than Meshy's and its nutcracker more than Rodin's.

## The Final Scorecard

### Winners by job

Astra scored highest on all three objects it tried, but by our winner rule (least cleanup, then lowest cost) it only wins the radio: Meshy's lamp and Rodin's nutcracker need less cleanup than Astra's. Among the generators, no single tool wins: each job has its own winner, and a higher price didn't buy more wins. Hyper3D's \$0.40 tools (Rodin and Low Poly) took two jobs, and so did Meshy at \$1.20.

| Job | Winner | Best model | Score | Price | Estimated cleanup |
| --- | --- | --- | --- | --- | --- |
| Photo to 3D, hard-surface object | GPT-6.3 Astra (agent) | Radio | 58 | Included in ChatGPT Plus | 20 to 30 min |
| Photo to 3D, simple solid shapes | Rodin Gen-2.5 | Nutcracker | 45 | \$0.40 | 1 to 2 hrs |
| Photo to 3D, thin detailed shapes | Meshy 7.1 | Lamp | 40 | \$1.20 | 1.5 to 2 hrs |
| Text to 3D | Meshy 7.5 | Radio | 43 | \$1.20 | 1 to 1.5 hrs |
| Low poly from a photo | Hyper3D Low Poly | Chest | 42 | \$0.40 | 1.5 to 2.5 hrs |
| Rebuilding a dense mesh | No winner | Nutcracker from Tripo | 34 | \$0.40 | Faster to start over |

### Cost per usable model

The price per generation is misleading, because most generations aren't usable. Rodin made one usable model from its three photo generations, one per object, so in this test it cost \$1.20 per usable model. That's a first-try figure across three different objects, not a success rate for any one of them. Meshy also made one from three, the lamp, so its figure was \$3.60. We didn't count the models we marked as a maybe. None of the other three generators produced a usable photo model in our test. Astra made three usable models from three tries. In API-equivalent tokens the lamp and the nutcracker came to \$2.31 and \$2.28, and each used about 2% of the Plus plan's weekly allowance. If a team used up that allowance every week on similar work, that would come to about 9 cents a model, but that's our extrapolation; OpenAI doesn't publish what a Plus plan's usage is worth. We calculated token usage for the lamp and nutcracker only.

On the hosting service we spent about \$21 and got four models we'd call usable with cleanup, roughly \$5 each. Then add our estimate of 20 minutes to three and a half hours of an artist's time for every usable model, Astra's included. That time costs far more than the generation.

## What We Learned

The generators are ready for concept models and some simple props, but they can't deliver finished assets yet. Astra built the cleanest geometry, with clean topology and selectable parts on all three models. The highest score didn't always mean the least work, though: by our estimates, Meshy's lamp and Rodin's nutcracker are quicker to finish than Astra's. The generators' cleanup goes into silhouette, topology, UVs and materials, and Astra's goes into wrong or missing details. A team that budgets for that cleanup can use these tools today. A team that expects finished assets straight from a generator will end up remodelling most of them.

### Where AI helps

- An agent already gets close on simple hard-surface props: Astra's radio matched the photo from every side, and we estimate 20 to 30 minutes of cleanup.
- Concept models, from a photo or a prompt, take seconds to a few minutes.
- Simple, chunky props can come out as sound base meshes, like Rodin's nutcracker and Hyper3D's chest, for 40 cents each.
- Background assets work when they're only seen from across a room, like Meshy's nutcracker.

### Where AI still struggles

- Fronts were usually fine, but sides warped and backs were guesses or mirrors.
- The generators melted cables and springs and fused arms into bodies.
- Outside Astra's models, only Meshy's lamp and one cleanup had edge flow we'd call good, and highly fragmented automatic UV atlases are difficult to edit manually.
- Materials came out too glossy, with lighting painted into the colour and sometimes the wrong material altogether.
- The agent simplified or invented the details it found hard.
- Requested polygon counts weren't met: ask for 10,000 quads and you may get half, or a 40,000-face minimum. And cleanup tools can't fix a bad shape.

### What this test doesn't cover

This was a small test. Each tool got one generation per input, and a single artist did the scoring. Everything except Astra and Skydive ran through one hosting service rather than each tool's own app, where settings and versions may differ. Astra ran in Codex with a 5,000-quad cap, could research the objects and correct its own work, made the lamp and the nutcracker in the same session as the radio, and was tested on only three objects, so its results aren't a like-for-like comparison. The same goes for Skydive, which read a draft of this article first and got extra time for cleanup. Cleanup times throughout are task-by-task estimates from inspecting each model; we didn't carry out the cleanups. We also judged everything in Blender and didn't import the models into a game engine. Four objects can't speak for every kind of asset, and different objects could change the rankings.

The generators are fast, cheap and getting better, and they already make a decent concept model of a simple object. They can't yet check their own work against a production pipeline: whether the outline still works at the polygon budget, whether arms and handles come out as separate parts, whether the texture can be edited. The agent handles those checks far better, but it takes liberties with the reference. Either way, budget an artist's time for every asset and pick the tool by the job, using the scorecard above.

If you are weighing AI against manual work for a 3D pipeline, or for any other step where the demo looks better than the file, [talk to us](/contact/). We run tests like this one on a client's own assets, and when off-the-shelf tools fall short we train models for the job, as we did with [a game enemy trained by reinforcement learning](/blog-post/how-we-used-reinforcement-learning-to-train-a-robot-nemesis/).

## Appendix: How These Tools Work

### Closed vs open

Four of the five generators are closed. You send an image or a prompt to the company's servers, pay per model, and never see the model doing the work. The upside is zero setup. The downside is that the tool can change under you between one project and the next, and you have no way to inspect why it does what it does.

TRELLIS 2 is the only open generator in our test. Microsoft [published the full 4-billion-parameter model](https://huggingface.co/microsoft/TRELLIS.2-4B/blob/main/README.md), so anyone can download it, run it and build on it.

Hunyuan sits in between. Tencent open-sourced its earlier Hunyuan3D 2.0 and [2.1](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) models. The Hunyuan 3D Pro we tested is the newer 3.x line, which is reached only through Tencent's API. [When 3.0 launched](https://pandaily.com/tencent-unveils-hunyuan-3d-3-0-ai-model-tripling-modeling-accuracy-with-free-access), Tencent said an open version called Hunyuan 3D Omni would follow.

One more thing to check before using any of these commercially is who owns the output. Terms differ by tool. [Tencent's terms for its 3D API](https://www.tencentcloud.com/document/product/301/78149), for example, assign the rights to generated models to the customer.

### How they build 3D

We saw four approaches.

**Shape first, paint second.** Hunyuan [documents a two-stage process](https://arxiv.org/abs/2501.12202): one model builds a bare mesh, then a second model paints several views of it and bakes those images onto the surface. Paint that comes from a handful of camera views has two weak spots. Seams appear where the views meet, and anything no camera saw gets smeared colour. We found both all through the test.

**Remesh, then unwrap.** Meshy and Rodin rebuild the raw output into a cleaner quad mesh before unwrapping it. That is why their wireframes and UV layouts looked closest to something a person made.

**Bake onto raw triangles.** Tripo, Hunyuan and TRELLIS hand back the raw triangle surface with an automatic texture atlas packed on top. It displays fine but is hard to edit, as Tripo's UVs show.

The generators' results also share one look. Edges come out rounded and flat panels wave, which is what you'd expect from a tool that builds a soft volume and then pulls a surface out of it. That is our reading of the results, not something every vendor documents, but it fits the wobble in nearly every generator model in this test.

TRELLIS 2 takes its own route. It uses a sparse voxel structure [Microsoft calls O-Voxel](https://microsoft.github.io/TRELLIS.2), which stores shape and appearance together and is designed to handle open and non-manifold surfaces. That's a strength for research. For a game mesh, non-manifold geometry is a defect, and TRELLIS gave us plenty of it.

**Build it from parts.** Astra worked differently from every generator. It looked up the real objects' dimensions, built each model in Blender from separate parts (46 for the lamp, 64 for the nutcracker), rendered and checked its own work, and validated the files before delivering them. Its wireframes show simple shapes with bevels and support loops, the way an artist builds a hard-surface object, which is why its edges stayed crisp and its parts could be selected. It also took 6 to 18 minutes per model, where the generators took under 7.

### Running them yourself

The closed tools need nothing but a browser or an API key. The open ones need serious hardware.

- **TRELLIS 2** needs an NVIDIA GPU with at least 24 GB of memory, [according to its model card](https://huggingface.co/microsoft/TRELLIS.2-4B/blob/main/README.md). Microsoft verified it on A100 and H100 data-centre cards and tests it only on Linux. Community guides run it on smaller cards at lower resolution.
- **Hunyuan3D 2.1**, the open version, needs about 10 GB of GPU memory for shape, 21 GB for texture and 29 GB to run both together, [per its README](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1).

We didn't self-host any dedicated generators. Every generator and specialist, TRELLIS included, went through one hosting service (fal), so each got the same input and settings and nobody needed a GPU. Astra isn't on fal, so we ran it in Codex on a \$20 ChatGPT Plus plan, with high reasoning.

## Sources

- [3D Arena: An Open Platform for Generative 3D Evaluation](https://arxiv.org/abs/2506.18787) (Hugging Face)
- [TRELLIS.2 model card](https://huggingface.co/microsoft/TRELLIS.2-4B/blob/main/README.md) and [project page](https://microsoft.github.io/TRELLIS.2) (Microsoft)
- [Hunyuan3D 2.1 README](https://raw.githubusercontent.com/Tencent-Hunyuan/Hunyuan3D-2.1/main/README.md) and [Hunyuan3D 2.0 paper](https://arxiv.org/abs/2501.12202) (Tencent)
- [Tencent unveils Hunyuan 3D 3.0](https://pandaily.com/tencent-unveils-hunyuan-3d-3-0-ai-model-tripling-modeling-accuracy-with-free-access) (Pandaily)
- [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) (OpenAI)
- [Meet Skydive](https://openai.com/index/meet-skydive/) (OpenAI)
- [Meshy vs Rodin vs Tripo](https://fuser.studio/articles/meshy-vs-rodin-vs-tripo) (Fuser)
- [Tencent Cloud HY 3D Global API Terms of Service](https://www.tencentcloud.com/document/product/301/78149) (Tencent)
- Reference photos: [radio](https://commons.wikimedia.org/wiki/File:Vintage_Sony_Transistor_Radio,_Model_TR-725,_Two-Band_%28AM-SW%29,_7_Transistors,_Made_In_Japan,_Circa_1962_%2849152925736%29.jpg) by Joe Haupt (CC BY-SA 2.0), [nutcracker](https://commons.wikimedia.org/wiki/File:Erzgebirgische_Volkskunst._Nussknacker_2H1A1020WI.jpg) by Kora27 (CC BY-SA 4.0) and [lamp](https://commons.wikimedia.org/wiki/File:Anglepoise_1227.jpg) by renaissance chambara (CC BY 2.0), all via Wikimedia Commons; chest watercolour by Bernard Krieger, c. 1936, National Gallery of Art, Index of American Design (public domain)
