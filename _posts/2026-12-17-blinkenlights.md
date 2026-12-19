---
post_id: 4262
title: "blinkenlights"
author: cwage
layout: post
guid: http://quietlife.net/?p=4262
permalink: /2026/12/17/blinkenlights/
categories:
  - tech
---

So I've been having a lot of fun with all the open astronomy data out there -- actual stuff like [finding comets](/2026/10/31/comet-hunting-part-two/) but also just enjoying the [aesthetics of things that aren't comets](/2026/12/14/comethunting-outtakes/) .. I fired up claude the other night and asked it what other data would be ideal for this, i.e. open imagery often heavily processed looking for certain things, but probably also containing lots of cool visuals left on the cutting room floor, so to speak. Claude immediately suggested [TESS](https://en.wikipedia.org/wiki/Transiting_Exoplanet_Survey_Satellite) -- NASA's planet-finding satellite, which basically stares at one patch of the sky for about a month at a time. Asteroids was the first thing I suggested lookin for and it produced some cool visuals of asteroids swirlin around doing their thing in space:

<figure>
  <video autoplay loop muted playsinline controls preload="metadata" poster="/images/tess/tess-asteroids.jpg" aria-label="Asteroids drifting across one TESS chip, 2021-08-21 to 2021-09-15, with the stars subtracted">
    <source src="/images/tess/tess-asteroids.mp4" type="video/mp4" />
  </video>
  <figcaption>Asteroids, TESS, one chip (about 12 degrees across), 2021-08-21 to 09-15, one exposure an hour. The stars and glare are subtracted, so what moves is what's left. The brightest are 89 Julia and 71 Niobe.</figcaption>
</figure>

Next choice was planets, and Jupiter seemed like an obvious choice:

<figure>
  <video loop muted playsinline controls preload="none" data-inview poster="/images/tess/tess-jupiter.jpg" aria-label="Jupiter and named asteroids drifting across two TESS chips side by side, 2023-09-20 to 2023-10-16">
    <source src="/images/tess/tess-jupiter.mp4" type="video/mp4" />
  </video>
  <figcaption>Jupiter and some asteroids, TESS, two chips side by side (24 by 12 degrees), 2023-09-20 to 10-16, one exposure an hour. Retouched: Jupiter's light spills down the full height of the chip, and there's a gap between the chips; the stars there are filled in from 2021 pictures of the same sky. Its moons are hidden in that spill.</figcaption>
</figure>


And the moon:

<figure>
  <video loop muted playsinline controls preload="none" data-inview poster="/images/tess/tess-moon.jpg" aria-label="The nearly full Moon crossing all four TESS cameras, 2023-09-30 to 2023-10-04, with Jupiter, the Pleiades and Aldebaran labelled">
    <source src="/images/tess/tess-moon.mp4" type="video/mp4" />
  </video>
  <figcaption>The Moon, nearly full, crossing all four cameras, TESS, 2023-09-30 to 10-04, 96 by 24 degrees of sky. The chip it's on is flooded, so the glow right around it is drawn in, centred where JPL says the Moon was. The light on the other chips is real.</figcaption>
</figure>

Pretty cool!

Then I turned our eye to comets and claude suggested that Comet 46P/Wirtanen would probably be in view and make for a cool animation. And it did!

<figure id="comet-video">
  <video loop muted playsinline controls preload="none" data-inview poster="/images/tess/blinker-field-labelled.jpg" aria-label="Comet 46P/Wirtanen crossing a field of flickering stars seen by TESS, 2018-09-22 to 2018-10-14. A yellow circle near the top marks one blinking star.">
    <source src="/images/tess/blinker-field-labelled.mp4" type="video/mp4" />
  </video>
  <figcaption>Comet 46P/Wirtanen, TESS, 2018-09-22 to 10-14, one exposure an hour, 521 of them. The stars' steady light is turned down by 96%. The yellow circle up top is what this post is about. The asteroid 350 Ornamenta wanders in at the bottom on October 5. <s>The streak in the box on September 28 matches no asteroid or spacecraft we could check.</s> <a href="#update">Update: we figured out what it is.</a></figcaption>
</figure>

Pretty striking on its own, but I quickly wondered (as you probably do as well) about all the blinking stars. I've learned from past projects when doing all this kind of stacking, subtracting, animating, etc, not to get too excited about things.. Lots of artifacts crop up -- the weird stationary asteroid-lookin blob is actually just a few dead pixels stacking into an artifact, the weird streak like a satellite is actually just a hot pixel stacking into a line and so on. But I asked claude nonetheless: what's the object moving in slow at the bottom (asteroid), and the weird streak in the right half 4 seconds in (literally no idea), but more importantly: what's with all the blinkenlights?

It turns out that when you dim a star's steady light (which we did in the images to highlight the comet), any change in its light stays at full strength. A star that varies by a few percent, which you'd never notice normally, suddenly flashes. So there was a real possibility these were all actually variable stars!

So we checked every star in the frame we could measure, 12,973 of them. 118 of them blink on a steady beat, and 91 of those were already in catalogs of known variable stars. Most of the others we chased down turned out to be known somewhere, too. The one in the yellow circle was known as well, sort of, but something was off.

I had clippy write the rest because I am far too stupid to write even a paragraph about it without making a mistake:

<!--more-->

## the star

It goes by the catchy name of TYC 6431-1534-1. It's a star a bit like the sun, about 1,100 light years away. The catalogs had it down as flickering a little, and put that down to starspots, i.e. sunspots on another star. As a spotted star spins, its spots turn toward us and away, so its brightness rises and falls in smooth waves. Here's one from the same patch of sky that's catalogued as spotted:

<figure>
  <video loop muted playsinline controls preload="none" data-inview poster="/images/tess/blinker-spotted.jpg" aria-label="Close-up of a spotted star, ASASSN-V J015955.90-305429.6, with its brightness drawn underneath rising and falling in smooth waves, 2018-09-24 to 2018-10-02">
    <source src="/images/tess/blinker-spotted.mp4" type="video/mp4" />
  </video>
  <figcaption>ASASSN-V J015955.90-305429.6, same chip, same week, measured and drawn the same way as the one below. It's in the catalogs as a spotted star that spins every 1.3 days. Smooth waves, no notch.</figcaption>
</figure>

And here's ours:

<figure>
  <video loop muted playsinline controls preload="none" data-inview poster="/images/tess/blinker-close.jpg" aria-label="Close-up of the star TYC 6431-1534-1 blinking, with its brightness drawn underneath, 2018-09-24 to 2018-10-02">
    <source src="/images/tess/blinker-close.mp4" type="video/mp4" />
  </video>
  <figcaption>TYC 6431-1534-1 up close, 2018-09-24 to 10-02, one exposure an hour. Underneath is its measured brightness; the yellow ticks are where the eclipses are due.</figcaption>
</figure>

Same kind of waves, but also a sharp dip that comes back every 19 hours like clockwork. Spots don't make dips like that. What does is a second star. When two stars circle each other and we happen to see the orbit edge-on, one of them passes in front of the other once per lap and blocks some of its light. That's an eclipsing binary, and plenty of the other blinkers in the comet video are exactly that.

So we think this star has a small, dim companion whipping around it every 19 hours, about 3 million km out, a twentieth of the distance from the sun to Mercury. Once per lap it crosses in front and blocks about 3% of the light. That's the dip.

The humps in between are probably the big star being stretched out of round by its close neighbor, plus some starspots after all.

Here's the twist: this star was already on record as having a companion, but a different one, going around it every 687 days. Nobody saw that one eclipse anything. The [Gaia](https://en.wikipedia.org/wiki/Gaia_(spacecraft)) spacecraft found it by watching the star's position on the sky get tugged around in a tiny loop:

<figure>
  <a href="#imgBlinkerWobble"><img src="/images/tess/blinker-wobble.png" class="thumbnail" alt="A graph of the star's position on the sky tracing a narrow tilted loop, 1.7 thousandths of an arcsecond long, once every 687 days, with a dot every 57 days." /></a>
  <a href="#" class="lightbox" id="imgBlinkerWobble"><img src="/images/tess/blinker-wobble.png" alt="The star's 687-day wobble on the sky" /></a>
  <figcaption>What was already known: the star's wobble, drawn from Gaia's published orbit. The whole loop is 1.7 thousandths of an arcsecond long, about the size of a 2 cm coin seen from 2,400 km away.</figcaption>
</figure>

A companion that takes 687 days to go around can't be what crosses in front every 19 hours. So if we're right, there are three stars here: the sun-like one, the close one that eclipses it every 19 hours, and the far one circling both of them every 687 days.

<figure>
  <a href="#imgBlinkerOrbits"><img src="/images/tess/blinker-orbits.png" class="thumbnail" alt="A sketch of two orbits around the star. Left, already on record: a companion far out, about 280 million km, once around every 687 days. Right, magnified 60 times, what we found: a companion close in, about 3 million km, once around every 19 hours." /></a>
  <a href="#" class="lightbox" id="imgBlinkerOrbits"><img src="/images/tess/blinker-orbits.png" alt="A sketch of the far and close companions' orbits" /></a>
  <figcaption>A sketch, not a picture. The far companion is about 100 times farther out than the close one and takes about 860 times longer to go around. For scale, Earth is 150 million km from the sun.</figcaption>
</figure>

## how do we know

By dumb luck, Gaia put out a huge new pile of data two weeks ago, including 44 measurements of how fast this star is moving toward or away from us. If something is whipping it around every 19 hours, that should show up there too. So we searched those speeds for a rhythm without using TESS's answer:

- TESS, from the dips in brightness: **0.79858 days**
- Gaia, from the speeds: **0.79858 days**

<figure>
  <a href="#imgBlinkerFigure"><img src="/images/tess/blinker-speeds-and-light.png" class="thumbnail" alt="Top: the star's speed toward and away from us over one 19-hour orbit, following a smooth wave. Bottom: its brightness, with a dip at the same point of the orbit in 2018, 2020, 2025 and twice in 2026." /></a>
  <a href="#" class="lightbox" id="imgBlinkerFigure"><img src="/images/tess/blinker-speeds-and-light.png" alt="The star's speed and brightness over one orbit" /></a>
  <figcaption>Two spacecraft, one clock. Top: the star's speed, from Gaia. Bottom: its brightness, from TESS. The dip comes right around when the star switches from moving away to moving toward us, which is what it should do when something passes in front of it. The humps wander over eight years, but the dip stays put.</figcaption>
</figure>

## so did we discover something?

Kinda? I guess? Other people already had pieces of it:

- **The far companion** is Gaia's. The 687-day orbit was in that same pile of data.
- **The 19-hour rhythm in the speeds** is in Gaia's own tables too, filed under rotation. We only noticed that after running our own search.
- **The 19-hour rhythm in the brightness** was picked up by [a survey of how fast stars spin](https://arxiv.org/abs/2603.05586), published in March. Their software took it for the star rotating. The eclipse is sitting right there in their auto-generated plot.
- **A hint that it's a triple** came from [a 2024 paper](https://arxiv.org/abs/2411.17819), which has it in a list of stars that seem to be getting tugged around.

As far as we can tell, nobody had noticed that it's two stars eclipsing each other.

The funny part: claude got excited saying I should report this to [AAVSO's registry of variable stars](https://vsx.aavso.org/), so I went to look, only to find that they had just recently [closed sign-ups](https://aavso.org/blog/preparing-for-vsx-2-0/) for now while they get a new version ready, presumably swamped by all the other nerds out there doing precisely this (on purpose, and not by accident). Still pretty neat though!

<a id="update"></a>

**UPDATE:** The "idk??" streak in the comet video has a name. It's the booster from [Chang'e 3](https://en.wikipedia.org/wiki/Chang%27e_3), the Chinese mission that put a lander and rover on the Moon in December 2013. The spent rocket stage has been looping around the Earth ever since, on a huge month-long orbit that swings out to about 700,000 km, nearly twice as far as the Moon. When TESS caught it, it was about 165,000 km from the spacecraft.

<figure>
  <a href="#imgBooster"><img src="/images/tess/streak-change3.jpg" class="thumbnail" alt="A thin straight line crossing two TESS star fields from right to left, ticked every three hours from 15:00 on September 27 to 09:00 on September 28, 2018." /></a>
  <a href="#" class="lightbox" id="imgBooster"><img src="/images/tess/streak-change3.jpg" alt="The booster's 21-hour streak across two TESS chips" /></a>
  <figcaption>The booster's whole path across two of TESS's chips, 2018-09-27 14:14 to 09-28 11:44 UTC. A composite: the stars are one still picture, and the line is the streak from each 30-minute exposure added on top. The break near 04:45 is one exposure we couldn't measure.</figcaption>
</figure>

How we know: we followed the streak for 21 hours across two chips, and worked out its orbit from that alone. TESS circles the Earth while it watches, so the slight bend in the streak's path gives away how far off the thing is. The orbit that came out matched one entry in [Bill Gray's list of distant space junk](https://www.projectpluto.com/pluto/mpecs/pseudo.htm), and his numbers for the booster put it within a few arcminutes of our streak the whole way across.

<a id="one-more-thing"></a>

**UPDATE 2, columbo voice:** *And just one more thing...* the booster is blinking too. Zoom in on the streak and it's a string of beads:

<figure>
  <a href="#imgBeads"><img src="/images/tess/streak-beads.png" class="thumbnail" alt="Three close-ups of the booster's streak, one per 30-minute exposure, each a row of seven or eight bright beads about four minutes apart." /></a>
  <a href="#" class="lightbox" id="imgBeads"><img src="/images/tess/streak-beads.png" alt="The booster's streak as a string of beads" /></a>
  <figcaption>Three 30-minute exposures in a row, each turned level, with the stars subtracted. Left to right is time.</figcaption>
</figure>

It's tumbling, and it flashes once every 239 seconds as it catches the sun. Marco Langbroek, who tracks this kind of distant junk, clocked the same booster at [423 seconds in September 2015](https://sattrackcam.blogspot.com/2015/09/the-tumble-periodicity-of-change-3.html) and [364 seconds that December](https://sattrackcam.blogspot.com/2015/12/something-fuel-leak-happened-to-change.html), so it kept speeding up. In a post called blinkenlights, even the space junk blinks.
