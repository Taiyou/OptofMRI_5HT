# OptofMRI_5HT

[![Nature Communications article](https://img.shields.io/badge/Nature_Communications-15%2C_4152-20566b.svg)](https://doi.org/10.1038/s41467-024-48489-6)
[![bioRxiv preprint v6](https://img.shields.io/badge/bioRxiv-2022.08.07.503074v6-b31b1b.svg)](https://www.biorxiv.org/content/10.1101/2022.08.07.503074v6)
[![OpenNeuro dataset](https://img.shields.io/badge/OpenNeuro-ds005077-2168ac.svg)](https://openneuro.org/datasets/ds005077)
[![Zenodo code archive](https://img.shields.io/badge/Zenodo-10956557-087e8b.svg)](https://doi.org/10.5281/zenodo.10956557)
[![Archived code license](https://img.shields.io/badge/Archived_code-CC_BY_4.0-477a42.svg)](#licenses)

Analysis code and processed data for **[Optogenetic activation of dorsal raphe serotonin neurons induces brain-wide activation](https://doi.org/10.1038/s41467-024-48489-6)**, Hamada et al., *Nature Communications* **15**, 4152 (2024).

We used optogenetic fMRI to map how the mouse brain responds to stimulation of serotonin (5-HT) neurons in the dorsal raphe nucleus (DRN) during wakefulness and under isoflurane anesthesia.

[Project website](https://taiyou.github.io/OptofMRI_5HT/) · [BOLD videos](#bold-videos) · [SfN 2023 slides and poster](https://taiyou.github.io/OptofMRI_5HT/#sfn) · [X threads and OIST news](#x-threads-and-oist-news) · [Findings](#findings) · [Data](#data) · [Quick start](#quick-start) · [Figure guide](#figure-guide) · [Resources](#resources) · [Citation](#citation) · [Licenses](#licenses) · [DeepWiki](https://deepwiki.com/Taiyou/OptofMRI_5HT/1-overview)

## BOLD videos

[**Watch all three movies on GitHub Pages**](https://taiyou.github.io/OptofMRI_5HT/#movies) or select a preview to watch the corresponding 30-second movie on YouTube.

[![3D regional BOLD responses in eight mice during wakefulness and isoflurane anesthesia](docs/videos/BOLD_mouse_3D.jpg)](https://youtu.be/FKQU_9r5qaU)

The 3D movie compares awake mice (left) with the same mice under isoflurane (right). The white ring marks the dorsal raphe nucleus.

[Watch in 3D on YouTube](https://youtu.be/FKQU_9r5qaU) · [Download 3D MP4 · 1080p](docs/videos/BOLD_mouse_3D.mp4?raw=true)

Warm colors show increases in BOLD signal relative to the 20-second baseline. Cool colors show decreases.

| Awake vs. isoflurane anesthesia | First vs. later stimulation |
| :---: | :---: |
| [![Awake mice show an early increase in regional BOLD signal, while many regions show a decrease under anesthesia.](videos/BOLD_awake_vs_anesthesia.gif)](https://youtu.be/bL9BfIBf93c) | [![The first trial evokes a larger BOLD response than the average of trials 2–5 in awake mice.](videos/BOLD_first_vs_later.gif)](https://youtu.be/VI2wY7ZLvik) |
| Session 4 (top) and session 3 (bottom), averaged over five trials each. | Session 1, first trial (top) and mean of trials 2–5 (bottom). |
| [Watch on YouTube](https://youtu.be/bL9BfIBf93c) · [Download MP4 · 1080p](videos/BOLD_awake_vs_anesthesia.mp4?raw=true) | [Watch on YouTube](https://youtu.be/VI2wY7ZLvik) · [Download MP4 · 1080p](videos/BOLD_first_vs_later.mp4?raw=true) |

All three videos show blue-light runs at 4× speed. The colors represent regional means on a [mouse T2 template](https://doi.org/10.1038/s41598-017-00148-1), with no statistical threshold. The trace averages all 28 regions equally. The state comparisons use ±1.25% and the repeated-stimulation movie uses ±3%.

The awake–anesthesia comparison uses all eight transgenic mice with [session 3](data/session3/) and [session 4](data/session4/) time series. Supplementary Fig. S11 reports seven mice. The repeated-stimulation video uses all eight transgenic mice in [session 1](data/session1/).

### SfN 2023

[Browse the presentation](https://taiyou.github.io/OptofMRI_5HT/#sfn) · [Slides (PDF, 15 pages)](docs/materials/SfN2023_VP.pdf) · [Poster (PDF, A0)](docs/materials/SfN2023_hamada1226_2.pdf)

These conference materials predate the [2024 journal article](https://doi.org/10.1038/s41467-024-48489-6).

## X threads and OIST news

Hiro Taiyo Hamada shared the [original preprint](https://www.biorxiv.org/content/10.1101/2022.08.07.503074v1) and the [published study](https://doi.org/10.1038/s41467-024-48489-6) on X. Post dates are in Japan Standard Time (JST).

| Source | Links |
| --- | --- |
| X · bioRxiv preprint | [日本語 · @HiroTHamadaJP · 9 Aug 2022](https://x.com/HiroTHamadaJP/status/1556945435855446018) · [English · @HiroTaiyoHamada · 12 Aug 2022](https://x.com/HiroTaiyoHamada/status/1557985062175776768) |
| X · *Nature Communications* publication | [日本語 · @HiroTHamadaJP · 17 May 2024](https://x.com/HiroTHamadaJP/status/1791252254907076677) |
| OIST News · 24 May 2024 | [セロトニン中枢が刺激されると何が起こるのか？](https://www.oist.jp/ja/news-center/news/2024/5/24/lighting-brain-what-happens-when-our-serotonin-center-triggered) · [What happens when our ‘serotonin center’ is triggered?](https://www.oist.jp/news-center/news/2024/5/24/lighting-brain-what-happens-when-our-serotonin-center-triggered) |

## Findings

- In awake mice, stimulation activated regions across the brain, including the medial prefrontal cortex, striatum, and ventral tegmental area.
- Under isoflurane, the same stimulation reduced activity in many regions, including the hippocampal complex.
- Regional differences in the fMRI response were associated with the density of serotonergic projections and the expression of 5-HT receptor genes.

<img width="807" alt="Brain-wide responses to optogenetic stimulation of DRN serotonin neurons" src="https://github.com/Taiyou/OptofMRI_5HT/assets/2386591/490f1ad7-4e41-49c4-84ff-2c9210a0a63f">

## Data

The [OpenNeuro dataset `optofMRI_DRN`](https://openneuro.org/datasets/ds005077) contains the raw MRI data for 14 mice. The study included four sessions. Sessions 1 and 2 tested awake mice, session 3 used isoflurane anesthesia, and session 4 returned to the awake condition.

<img width="1062" alt="Experimental design for the four fMRI sessions" src="https://user-images.githubusercontent.com/2386591/183331826-1c81c660-2095-46f1-b9bc-14715fc2956c.png">

| Repository folder | Contents |
| --- | --- |
| [`data/`](data/) | Preprocessed time series for each session and contrast estimates in [`COPEResults/`](data/COPEResults/) |
| [`ROIs/`](ROIs/) | Masks for 28 regions of interest |
| [`5HTR/`](5HTR/) | Serotonin receptor expression and projection maps |
| [`figures/`](figures/) | Analysis outputs organized by figure |

## Quick start

Use MATLAB R2020b or later with the Statistics and Machine Learning Toolbox and [Gramm](https://github.com/piermorel/gramm). To start with Fig. 2b, open MATLAB in the repository root and replace the example path with your local Gramm directory.

```matlab
addpath(genpath('/path/to/gramm'))
addpath(fullfile(pwd, 'programs'))
main_COPE_session1_TestandPlot
```

For other panels, choose a script below. [`run_allcodes.m`](run_allcodes.m) lists the batch sequence. The atlas scripts, Python notebook, and motion checks run separately.

> [!NOTE]
> Run the batch in a working copy. Some scripts overwrite files under `data/COPEResults/` and `figures/`. The Fig. S7 script calls a paired test on groups of unequal size, which can interrupt the batch.

## Figure guide

| Figures and tables | Script or notebook |
| --- | --- |
| Fig. 2b, Fig. 5a, Fig. S4 | [`main_COPE_session1_TestandPlot.m`](main_COPE_session1_TestandPlot.m) |
| Fig. 3c | [`main_COPE_session34_TestandPlot.m`](main_COPE_session34_TestandPlot.m) |
| Fig. 3d, Fig. S11 | [`visualizeAllTimeSeriesSession3vs4.m`](visualizeAllTimeSeriesSession3vs4.m) |
| Figs. 4b–c and 5b–d, Table 3, Supplementary Table TS3 | [`main_corr5HTprojAndCOPE.m`](main_corr5HTprojAndCOPE.m) |
| Figs. S5–S6 | [`visualizeAllTimeSeriesSession1st.m`](visualizeAllTimeSeriesSession1st.m) |
| Fig. S7 | [`supp_contrastBetweenSession1vs2.m`](supp_contrastBetweenSession1vs2.m) |
| Figs. S8a–b and S9 | [`supp_consistencyBetweenSession1AndSession2.m`](supp_consistencyBetweenSession1AndSession2.m) |
| Fig. S8c–d | [`supp_peaktimingANDBOLDconsistency.m`](supp_peaktimingANDBOLDconsistency.m) |
| Fig. S14 | [`suppS14_extraction_TSdata_madino.m`](suppS14_extraction_TSdata_madino.m) |
| Fig. S15 | [`5HTR_correlation_plot.ipynb`](5HTR_correlation/5HTR_correlation_plot.ipynb) |

### Atlas registration

See [`AllenAtlasNorm.r`](AllenBrainAtlas/AllenAtlasNorm.r) and [`TemplateNorm..R`](AllenBrainAtlas/normalization/TemplateNorm..R) for the registration workflow using R and ANTsR. The atlas volume in [`normalization/`](AllenBrainAtlas/normalization/) uses Git LFS.

![Allen Brain Atlas registration workflow](https://user-images.githubusercontent.com/2386591/186835611-04562f9d-765d-4a94-9f04-854ccd046280.png)

### Motion checks

> [!IMPORTANT]
> The blue and yellow motion files in [`motion_artefacts/`](motion_artefacts/) were reversed in sessions 2–4 through commit `5162755`. The corrected files match the archived SPM realignment outputs for each mouse and session. Blue corresponds to `rsfMRI_2` and yellow to `rsfMRI_1` in these three sessions. If you downloaded the earlier files, replace both colors before repeating motion checks. Session 1, the fMRI time series and the contrast estimates are unchanged.

Run these commands from the repository root in MATLAB.

```matlab
addpath(fullfile(pwd, 'programs'))
cd motion_artefacts
run_session1MACheck
run_session2MACheck
run_session3MCheck
run_session4MCheck
run_comparison_Session3VSSession4
cd ..
```

## Resources

| Resource | Use in this study |
| --- | --- |
| [MATLAB R2020b](https://www.mathworks.com/products/matlab.html) and [Gramm](https://github.com/piermorel/gramm) by Pierre Morel [3] | Analysis and plotting |
| [SPM12](https://www.fil.ion.ucl.ac.uk/spm/) (UCL) and [MarsBaR](https://marsbar.sourceforge.net/) | MRI preprocessing and region-of-interest analysis |
| [MRIcroGL](https://www.nitrc.org/projects/mricrogl/) by Chris Rorden | 3D visualization |
| [Probabilistic TFCE](https://spisakt.github.io/pTFCE/) by Tamás Spisák [1] | Cluster enhancement |
| [Allen Brain Atlas](https://portal.brain-map.org/) | Reference atlas, projection density, and receptor gene expression |
| [Templates for In Vivo Mouse Brain](https://www.nitrc.org/projects/tpm_mouse/) by Keigo Hikishima et al. [2] | Registration and normalization with the [SPM mouse templates](preprocessing_templates/template/) |
| [CBV optogenetic fMRI dataset](https://doi.org/10.18112/openneuro.ds001541.v1.1.2) and [stimulation timing data](https://doi.org/10.34973/raa0-5z29) | Comparison of functional maps using data from Joanes Grandjean and colleagues |

## Citation

Please cite the published article when using these analyses. GitHub's **Cite this repository** option uses [`CITATION.cff`](CITATION.cff).

```bibtex
@article{hamada2024optogenetic,
  author  = {Hamada, Hiro Taiyo and Abe, Yoshifumi and Takata, Norio and
             Taira, Masakazu and Tanaka, Kenji F. and Doya, Kenji},
  title   = {Optogenetic activation of dorsal raphe serotonin neurons induces brain-wide activation},
  journal = {Nature Communications},
  year    = {2024},
  volume  = {15},
  pages   = {4152},
  doi     = {10.1038/s41467-024-48489-6}
}
```

The [bioRxiv preprint](https://doi.org/10.1101/2022.08.07.503074) first appeared on 8 August 2022. [Version 6](https://www.biorxiv.org/content/10.1101/2022.08.07.503074v6) was posted on 27 April 2024, before [journal publication](https://doi.org/10.1038/s41467-024-48489-6) on 16 May 2024.

If you reuse the archived code or raw MRI data, cite the matching [Zenodo record](https://doi.org/10.5281/zenodo.10956557) or [OpenNeuro snapshot](https://doi.org/10.18112/openneuro.ds005077.v1.0.2).

## Licenses

| Resource | Published terms |
| --- | --- |
| [Code archive on Zenodo](https://doi.org/10.5281/zenodo.10956557) · [`optofMRI` release](https://github.com/Taiyou/OptofMRI_5HT/tree/optofMRI) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [OpenNeuro ds005077, version 1.0.2](https://doi.org/10.18112/openneuro.ds005077.v1.0.2) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Nature Communications article](https://doi.org/10.1038/s41467-024-48489-6) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [bioRxiv preprint, version 6](https://www.biorxiv.org/content/10.1101/2022.08.07.503074v6) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

The Zenodo license covers the archived release. This repository does not specify a blanket license for later additions to `main`. Third-party materials retain their own terms, including the BSD 3-Clause notices in [`Violin.m`](behavioralExp/Violin.m) and [`violinplot.m`](behavioralExp/violinplot.m).

## References

1. Spisák, T., Spisák, Z., Zunhammer, M., Bingel, U., Smith, S., Nichols, T., & Kincses, T. (2019). Probabilistic TFCE: A generalized combination of cluster size and voxel intensity to increase statistical power. NeuroImage, 185, 12–26. https://doi.org/10.1016/j.neuroimage.2018.09.078
2. Hikishima, K., Komaki, Y., Seki, F., Ohnishi, Y., Okano, H. J., & Okano, H. (2017). In vivo microscopic voxel-based morphometry with a brain template to characterize strain-specific structures in the mouse brain. Scientific reports, 7(1), 85. https://doi.org/10.1038/s41598-017-00148-1
3. Morel, (2018). Gramm: grammar of graphics plotting in Matlab. Journal of Open Source Software, 3(23), 568, https://doi.org/10.21105/joss.00568
