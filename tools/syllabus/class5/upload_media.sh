#!/usr/bin/env bash
# Copies ~/w/upload (lessons/{lessonId}/pic-N.jpg, poster.jpg, vid-1.jpg, vid-1.mp4) into Blob container lesson-files.
set -e
az storage blob upload-batch --account-name googolsst10298 --auth-mode key -d lesson-files -s ~/w/upload --overwrite \
  --pattern '*.jpg' --content-type image/jpeg -o none
az storage blob upload-batch --account-name googolsst10298 --auth-mode key -d lesson-files -s ~/w/upload --overwrite \
  --pattern '*.mp4' --content-type video/mp4 -o none
echo UPLOADED $(find ~/w/upload -name '*.jpg' | wc -l) pictures, $(find ~/w/upload -name '*.mp4' | wc -l) videos
