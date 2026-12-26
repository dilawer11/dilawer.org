---
title: >-
  INSPIRE: Instance-level Privacy-preserving Transformation for Vehicular Camera
  Videos
authors:
  - Zhouyu Li
  - Ruozhou Yu
  - Anupam Das
  - Shaohu Zhang
  - Huayue Gu
  - Xiaojian Wang
  - Fangtong Zhou
  - Aafaq Sabir
  - dilawer
  - Ahsan Zafar
date: '2023-07-01'
doi: 10.1109/icccn58024.2023.10230162
publishDate: '2023-07-01'
publication_types:
  - '1'
publication: >-
  In *Proceedings of the 32nd International Conference on Computer
  Communications and Networks*
publication_short: In *ICCCN*
abstract: >-
  The wide spread of vehicular cameras has raised broad privacy concerns.
  Ubiquitous vehicular cameras capture bystanders like people or cars nearby
  without their awareness. To address privacy concerns, most existing works
  either blur out direct identifiers such as vehicle license plates and human
  faces, or obfuscate whole video frames. However, the former solution is
  vulnerable to re-identification attacks based on general features, and the
  latter severely impacts utility of the transformed videos. In this paper, we
  propose an INStance-level PrIvacy-pREserving (INSPIRE) video transformation
  framework for vehicular camera videos. INSPIRE leverages deep neural network
  models to detect and replace sensitive object instances in vehicular videos
  with their non-existent counterparts. We design INSPIRE as a modular framework
  to enable flexible customization of protected instance categories and their
  protection modules. An implementation of INSPIRE focused on protecting people
  and cars is described, which we tested on six re-identification datasets and
  three real-world vehicular video datasets to evaluate its privacy protection
  and utility preservation capability. Results show that INSPIRE can thwart 97%
  of re-identification attacks for people and cars while maintaining a 0.75
  object detection mean average precision on transformed instances. We also
  demonstrate experimentally that INSPIRE is robust against model inversion
  attacks. Compared to solutions that provide comparable privacy protection,
  INSPIRE achieves relatively 1.76 times higher counting accuracy and 31.61%
  higher object detection mean average precision.
summary: >-
  INSPIRE replaces people and cars in vehicle camera footage with non-existent counterparts. It thwarts 97% of re-identification attacks while keeping the transformed video useful for object detection.
topic: Privacy-Preserving ML
tags: []
categories: []
featured: false
url_pdf: 'https://anupamdas.org/paper/ICCCN2023.pdf'
url_code: ''
url_dataset: ''
url_poster: ''
url_project: ''
url_slides: ''
url_source: 'https://dblp.org/rec/conf/icccn/LiYDZGWZSAZ23.html'
url_video: ''
image:
  caption: ''
  focal_point: ''
  preview_only: false
projects:
  - privacy-preserving-vision
slides: ''
dblp_key: conf/icccn/LiYDZGWZSAZ23
openalex_id: 'https://openalex.org/W4386361567'
source: dblp
---
