# Sightline

Lecteur de partitions pour le déchiffrage, pensé pour l'iPad (Safari, iOS 16 et plus).

- Ouvre les fichiers MusicXML (`.musicxml`, `.xml`, `.mxl`) et MuseScore (`.mscz`)
- Ouvre les partitions MIDI (`.mid`, `.midi`, `.kar`) : choix des pistes, deux mains, triolets, changements de mesure, de tonalité et de tempo, paroles
- Scan de partitions imprimées (photo, image, PDF) : la page devient une partition jouable, lecture faite sur l'appareil. Paroles et accords chiffrés repris des PDF contenant du texte, ou reconnus sur les photos
- Lecture avec barre de lecture synchronisée, tempo de 25 % à 150 %
- Transposition de −5 à +5 demi-tons (notes, accords et son)
- Clavier de piano animé avec le nom des notes
- Mode Projection : une seule portée en grand qui défile
- Pistes (muet, solo, timbre, volume), accords chiffrés joués, boucle de mesures
- Transcription : joue au piano près de l'iPad (ou ouvre un fichier audio / MIDI), Sightline écrit la partition (reconnaissance faite sur l'appareil avec le modèle Basic Pitch de Spotify)
- Bibliothèque enregistrée sur l'appareil
- Un problème ? Aide (?) → « Signaler un bug » (la partition n'est pas envoyée)

© Tristan Zanchi — Tous droits réservés.

Composants tiers : OpenSheetMusicDisplay (BSD-3), JSZip (MIT), Tailwind CSS (MIT), TensorFlow.js (Apache-2.0), modèle Basic Pitch © 2022 Spotify AB (Apache-2.0), ONNX Runtime Web (MIT), PDF.js (Apache-2.0), Tesseract.js (Apache-2.0).

Sons : Salamander Grand Piano V3, Alexander Holm (CC BY 3.0) ; voix, cordes et flûte : FluidR3 GM, Frank Wen, via midi-js-soundfonts (CC BY 3.0). Extraits raccourcis et compressés.

Scan : les fichiers `scan-1.bin` à `scan-4.bin` (à garder à côté de `index.html`) contiennent le modèle de lecture. homr model weights by the homr contributors, https://github.com/liebharc/homr, licensed under CC BY-SA 4.0 — convertis en demi-précision et compressés, sans autre modification.

## Android et iPad

Sur Android (Chrome) : ouvrir la page puis menu ⋮ → « Installer l'application ». Sightline apparaît alors dans le menu Partager pour les photos, PDF et fichiers MuseScore. Fichiers nécessaires à la racine : `manifest.webmanifest`, `sw.js`, `icon-*.png`.
