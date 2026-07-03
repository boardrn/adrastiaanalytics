# Adrastia Analytics Government Website

Static GitHub Pages-ready website for Adrastia Analytics.

## Local preview

```bash
cd ~/Desktop/adrastia-analytics-government-site-final-v3
python3 -m http.server 8000
```

Open:

```txt
http://localhost:8000
```

## Hero image replacement

The large top hero image is intentionally located at:

```txt
assets/img001.png
```

To replace it, drop the final Adrastia hero image into `assets/` and keep the exact filename:

```txt
img001.png
```

No code changes are needed if the filename stays the same.

## Contact form

The briefing form uses a mailto fallback:

```txt
To: operations@adrastiaanalytics.com
CC: reports@adrastiaanalytics.com
Listed contact: ceo@adrastiaanalytics.com
```

## Address

Mailing address included:

```txt
6545 Market Ave N Ste 100
Canton, OH 44721
```


v6 mobile framing: mobile hero image crop adjusted left and slightly taller so the INESCAPABLE DATA lettering is less clipped while preserving the clean image-first intro.


v7 ultra-mobile fix: at widths under 480px, the hero switches to contain-mode so the full image width is visible and the INESCAPABLE DATA lettering is not side-cropped.


v8 update: packaged with the final generated hero artwork in assets/img001.png (centered text composition for improved mobile framing).
