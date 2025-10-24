#!/bin/bash
# Download images from Google Maps URLs
urls=(
  "https://lh3.googleusercontent.com/p/AF1QipOiuMFreHsbU-IoewFYWqrwBM1aplN5p9x-8sHQ=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/p/AF1QipOdSsDYsfDJlqAVmRXHoXCm7Rs_-Y7SfB8Kk7xA=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzz0v7d_76P41ItV7mzCKSBsmofLiHHJ9wCtPoWqUl7GcL1w7xt8Mg3BWPJythsRy_-sNfVUs-_rBMeOrpUpMiVBLHFb5ymRyE5Gwk5G1iaJ1f-cVabgCh0NqLir6lkN725NcNZ=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxvnJ7hhCzifPoBEt0J2fFgaDy5wOyoPdDMlg97_osMyzMcXXU8imB5ZC9dDGhOsGjEgIq0qCxANST-Sn50xKknXVrBv_NAijR4eLvR4pCda47pF6jty87v-WL4FO0aCI1qRCaN=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSztLZ4DKi6PyDknYFuFCexj0aCVa1U8OPqz973AXT-qLYVBjjUmGixVSl5avrOLOSXG-Glavx9stouVvRHo2XNHo0O5Q_TjfyUKxA3wWPxq-0j1rLMmt8ivnTi4UvZ1T2FMzWU=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSw9cN7eu9zcMbpcldJHvIk63OGwivPhz46x2EGCfBEIXu7Pt0jSQcPDGXhJ8BXuNbDVviTAen6UPqxfPTx-8EHQJ5oBXjsmFVbo3UswV_CSt8Ijy6hxifzz2Ml7zjknUrXzGb601jd72Oo=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSx5M1YQJP7L33jbD1AG-g_yFmBkiMvfxZsBhNtB3gAAhtdtzWTtFCBnx-jyMTuiFjh02R88cXwon4MBO_XOCZeEKGeAiHmLgFf6URHWS_1oWXdAGn1Gqws95BPP1-2bslaYFXYs=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/p/AF1QipMoHXLlcW0_HaFuFwo0_AH_prNPagULzS0-boEe=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/p/AF1QipMpezTDuabye0ZY3LQSptyt0WOaaIdDcIyuNPSm=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/p/AF1QipOeSGbnPyYrrUsO8Pe4ELi5aag0XbtiNG-rn46F=w1920-h1080-k-no"
)

counter=1
for url in "${urls[@]}"; do
  echo "Downloading image $counter..."
  curl -s -L "$url" -o "downloaded/image-$counter.jpg"
  counter=$((counter+1))
done

echo "Downloaded ${#urls[@]} images"
