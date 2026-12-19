---
post_id: 4264
title: "eclipse timing"
author: cwage
layout: post
guid: http://quietlife.net/?p=4264
permalink: /2026/12/19/eclipse-timing/
categories:
  - tech
---

Funny things can happen when you get a little curious and also have mankind's latest (and perhaps final, depending on who you ask) greatest invention at your fingertips. The [blinking star in my TESS movie of a comet](/2026/12/17/blinkenlights/#comet-video) got me curious about what else we can find. I also kinda forgot I'm also paying openai money and thus have access to astra. So I fired up codex and had GPT-6.3 Astra do an audit of the project and my blog post (without much real guidance other than basically *is this legit?*) .. Came back maybe an hour later and it was still cooking. I asked it what it was doing and it barely acknowledged me (which was actually fairly annoying!) .. Well, let clippy cook, as they say. I told it to do its thing. I let it run overnight and when I woke up it was ... still going. I asked what it'd been doing. "There's real science here."

So what did it do?  We already knew what we had found was an eclipsing pair with a 19-hour orbit. Gaia saw its position wobble every 687 days, though, so why? A hint of a third star!

astra got curious and that got me curious: Could we work out how long the wider orbit takes just by timing the eclipses? tl;dr: yes, for two other pairs. The repo with the data and details is [here if any of you out there want to independently verify](https://github.com/cwage/eclipse-timing).

Full disclosure: I let clippy write the rest of this post while I set up my telescope for tonight:

TESS saw too little of [the 19-hour pair's wider orbit](https://github.com/cwage/eclipse-timing/blob/main/docs/original.md#where-the-evidence-runs-out) to measure its period from the eclipses alone. Here's the first of the **two other eclipsing pairs**. Watch the yellow circle.

<style>
  figure.eclipse-timing video:not(:fullscreen) {
    /* Size the 960 × 804 frame before the poster or video loads. */
    max-width: min(100%, 75vh * 960 / 804);
    max-width: min(100%, 75svh * 960 / 804);
  }
  figure.eclipse-timing figcaption { color: #646b73; }
  .eclipse-results table { max-width: 960px; margin-inline: auto; font-variant-numeric: tabular-nums; }
  .eclipse-results th { text-align: left; }
  .eclipse-results tr > :nth-child(n+2) { text-align: center; white-space: nowrap; }
  @media (max-width: 47.99em) {
    figure.eclipse-timing, .eclipse-results { margin-inline: -2rem; }
    .eclipse-results table { font-size: .9rem; }
    .eclipse-results th, .eclipse-results td { padding: .35rem; }
  }
</style>
<figure class="eclipse-timing">
  <video loop muted playsinline controls preload="none" data-inview width="960" style="aspect-ratio:960/804" poster="/images/tess/blinker-360951739.jpg" aria-label="TESS sees a single point in the yellow circle. The graph below it traces two deep dips in brightness 31½ hours apart and two shallower dips.">
    <source src="/images/tess/blinker-360951739.mp4" type="video/mp4" />
  </video>
  <figcaption>TIC 360951739 · 31h 30m between deep dips · February 5–8, 2026. We removed 96% of the steady light from the images only.</figcaption>
</figure>

<!--more-->

## what we did

We started with a catalog of stars that varied rapidly in brightness and had much longer orbits measured by Gaia. We looked through [368 TESS light curves from 138 stars](https://github.com/cwage/eclipse-timing/blob/main/data/reference/README.md#inputs-and-methods) and picked four promising eclipsing pairs for a closer look.

We ran the period search on just the two with the most TESS coverage. We had five observing seasons for one and seven for the other. The remaining pairs had only two and three.

We'd already seen that [Gaia's orbits helped predict when these two pairs would eclipse](https://github.com/cwage/eclipse-timing/blob/main/data/reference/README.md#what-was-tested). Could we work backwards and recover the wider orbital periods from the eclipse times alone?

TESS sees each pair as one dot. When one star passes in front of the other, the dot dims. The deeper eclipse blocks about 4% of the light in the first movie and 3% in this one.

<figure class="eclipse-timing">
  <video loop muted playsinline controls preload="none" data-inview width="960" style="aspect-ratio:960/804" poster="/images/tess/blinker-289095474.jpg" aria-label="TIC 289095474 dims inside the yellow circle. The graph shows two deep eclipses 20 hours 35 minutes apart, each followed by a shallower one.">
    <source src="/images/tess/blinker-289095474.mp4" type="video/mp4" />
  </video>
  <figcaption>TIC 289095474 · 20h 35m between deep dips · December 1–3, 2024. We removed 97.5% of the steady light from the images only.</figcaption>
</figure>

We timed 386 deep eclipses, treating each pair as a clock. For the 31½-hour pair, the eclipses arrived about seven minutes early in June 2021 and nearly eight minutes late in June 2025.

If the pair orbits a third star, sometimes the light has farther to travel. **An eclipse can happen right on time and we still see it late.**

<figure class="eclipse-timing">
  <div id="eclipse-clock">
    <a href="/images/tess/free-period-orbit.png"><img src="/images/tess/free-period-orbit.png" class="thumbnail" width="2178" height="1732" alt="136 TESS eclipse times. They fall several minutes early in 2021 and late in 2025. The 899-day timing curve closely follows the orbit Gaia measured on the sky." /></a>
  </div>
  <figcaption>The 31½-hour pair. Each dot marks one measured eclipse. The curves in the gaps are predictions.<span id="eclipse-sketch-note" hidden> The stars are drawn from above, with the close pair enlarged.</span></figcaption>
</figure>

## what we found

**Both pairs gave us a wider orbital period close to what Gaia measured.** We left Gaia's numbers out of the timing calculations.

<div class="eclipse-results">
  <table aria-label="Wider orbits of the two follow-up systems">
    <thead>
      <tr><th scope="col">Time between deep dips</th><th scope="col">31h 30m</th><th scope="col">20h 35m</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Deep eclipses timed</th><td>136</td><td>250</td></tr>
      <tr><th scope="row">Wider orbit from eclipse times</th><td><strong>899 days</strong></td><td><strong>745 days</strong></td></tr>
      <tr><th scope="row">Wider orbit from Gaia's measurements</th><td>895 days</td><td>744 days</td></tr>
    </tbody>
  </table>
</div>

We repeated the calculation leaving out one observing season at a time. The first estimate ranged from 876 to 964 days, so call it about 900. The second stayed between 744 and 746 days.

## how we checked

A shorter orbit could fit extra laps into the gaps in the TESS observations.

When the delay grows, the pair should be moving away from us. When it shrinks, the pair should be coming closer. That motion shifts the dark lines we see when we split starlight into a spectrum.

- For the **31h 30m pair**, the 899-day orbit predicted the calcium lines better than the 420-day orbit on **28 of 29 Gaia visits**.
- For the **20h 35m pair**, the 745-day orbit beat the 375-day orbit on **20 of 39 visits**. The spectra barely distinguished them.

<figure class="eclipse-timing">
  <div id="eclipse-spectra">
    <a href="/images/tess/free-period-spectra.png"><img src="/images/tess/free-period-spectra.png" class="thumbnail" width="2178" height="1567" alt="Gaia's measurements of one calcium line compared with the two predicted shapes. The 899-day orbit fits all three lines together better on 28 of the 29 visits." /></a>
  </div>
  <figcaption>The 31½-hour pair. The dip is light absorbed by calcium. The dots are Gaia's measurements. We scored all three calcium lines together.<span id="eclipse-visits-note" hidden> Pick a bar to see another visit.</span></figcaption>
</figure>

In 2024 [Bashi and Tokovinin](https://arxiv.org/abs/2411.17819) flagged [the first system](https://vizier.cfa.harvard.edu/viz-bin/asu-tsv?-source=J%2FA%2BA%2F692%2FA247%2Ftable1&GaiaDR3=5789193535043024256&-out.all=1) as a possible triple. [Zhou](https://doi.org/10.5281/zenodo.13145789) listed the second as an eclipsing binary that same year.

## measurements, code and caveats

The [code](https://github.com/cwage/eclipse-timing/blob/main/tools/periods.py) and all 68 Gaia spectra are on GitHub. [Here's how to repeat the analysis](https://github.com/cwage/eclipse-timing/blob/main/docs/reproduce.md#search-for-a-wider-orbit). To find the 386 deep dips in the [eclipse table](https://github.com/cwage/eclipse-timing/blob/main/data/derived/events.csv), select TIC 360951739 and 289095474 and keep the rows where `cycle` is a whole number.

We picked two promising cases, so these results can't tell us how often this works. We [searched periods from 100 to 3,000 days](https://github.com/cwage/eclipse-timing/blob/main/docs/free-period.md) using only the eclipse times. A sine wave gave 912 and 749 days. The table uses elliptical orbits. For the second pair the timing tells us much more about the period than the shape of the orbit.

For the [spectral test](https://github.com/cwage/eclipse-timing/blob/main/docs/free-period-spectra.md), we split each pair's observations into six intervals and took turns using five to predict the sixth. The tests share data. The longer orbit cut the total weighted squared error by 17.4% for the first pair and 1.9% for the second. That second gain fell to 0.1% when we required valid line widths and left out three unusually broad spectra.

Early and late in the sketch are relative to the 31½-hour clock in the 899-day fit. The sketch assumes an edge-on view from Earth. The stars and orbits aren't drawn to scale.

We used [NASA TESS and ESA Gaia/DPAC observations](https://github.com/cwage/eclipse-timing/blob/main/docs/sources.md#observations-and-geometry) and [the catalog compiled by Pinsonneault and colleagues](https://github.com/cwage/eclipse-timing/blob/main/docs/sources.md#catalogues-and-credit).

<script src="/public/js/eclipse-timing.js" defer></script>
