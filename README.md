# UM6P-Niger Simulateurs de Concours (écrit, oral)

**Current version:** 11 modules · 1,500 entries
**Author:** Assoumane Idi Ismaël  
**Contact:** ismael.idi@um6p.ma

Independent study platform for Nigerien candidates. Historical formats can change. Proposed answers are study aids.

[Public site](https://ismo-idi.github.io/UM6P-Niger-Simulateur/) · The local version may be newer.

## Content

SASE and AEPP include 140 and 120 oral practice cards. Computer Science has 200 questions and five sets of 30. Medicine and Pharmacy share 400 questions and four sets of 60. Nursing and Architecture each have 150 entries, with four and three timed sets respectively. RESMA and Industrial Technologies each have 24 case studies of five steps and two timed sets. SASE also includes four Horizon quizzes (32 questions) and one psychometric practice sequence (20 items). Quantitative Economics adds 48 oral prompts. The 25 practice sets reuse bank entries. Sixteen FMS review cards repeat earlier items in a different order. Cases are original exercises inspired by past topics and durations. Individual steps count as entries.

## Use

Open the HTTPS link in Chrome on Android or Safari on iPhone. Choose an available programme and search, filter or practise at random. Adapt interview answers to your actual experience. Submit a practice exam to unlock feedback. Timed sets submit on expiry. The 2025 architecture technical exam scoring rule awards +3 for a correct answer, 0 for a wrong answer and −1 for a blank. Other objective items award one point for an exact match, zero otherwise. Written answers are self-assessed. When available, sessionStorage temporarily saves the current exam in this tab until submission or cancellation. Switching windows masks the questions until you resume. The clock continues. Reloading in the same tab requires session storage and continued access to the page. An Android file provider may deny a second read. Use the web version or refresh the display inside the open exam. Keep the page open if storage is blocked. On shared devices, submit or abandon the attempt and leave the results screen before closing the tab. Do not enter personal information. The single-file edition works offline after download.

## Development

The static site loads a bank on demand. Review all embedded legacy HTML and diagrams before adding trusted content. Run `python3 tests/check.py` and `python3 build.py ../UM6P-Niger.html` to check the data and build a standalone file. With Node and Playwright installed, run `node tests/browser.cjs ../UM6P-Niger.html` and `node tests/scoring.cjs && node tests/full.cjs ../UM6P-Niger.html && node tests/reprise.cjs ../UM6P-Niger.html && node tests/mobile-refresh.cjs ../UM6P-Niger.html && node tests/rc.cjs ../UM6P-Niger.html && node tests/release.cjs ../UM6P-Niger.html`. Serve only this directory using `python3 -m http.server 8000 --bind 127.0.0.1`.

## Usage rights

This project is publicly accessible for educational use, but it is **not freely duplicable, adaptable, or redistributable without permission**.

You may use the platform personally for learning and exam preparation. You may share the official project link with candidates.

However, duplication, adaptation, redistribution, institutional use, or adaptation to another nationality, country, school, institution, program, or competition requires prior written permission from the author.

See:

- `LICENSE.md`
- `TERMS_OF_USE.md`

## Author and contact

Created by:

**Assoumane Idi Ismaël**  
**ismael.idi@um6p.ma**

## Disclaimer

This project is an independent educational initiative. It is not an official UM6P admissions platform unless explicitly stated by UM6P.

The materials are prepared to support candidates’ revision and training. They do not guarantee admission, selection, or exam success. Users remain responsible for verifying information and preparing seriously.

Inspiré d'une idée de Raïmatou Kaboré
