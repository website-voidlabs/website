# ImageFrame

Camera-viewfinder corner marks, a centre cross and an optional mono caption laid over photography, so images read as observations from orbit.

**Props.** `children` (the image, video or graphic; it is cropped to fill), `height` (px), `caption` (short data: coordinates, a timestamp in UTC, a spacecraft ID), and `cross={false}` to hide the centre cross.

**Use** on hero photography, Earth imagery, hardware shots and case-study images. The marks are always `vacuum` white and the caption sits on a `void` chip, so they hold up on any photo. Use real coordinates or times for the caption, never decorative numbers.

**Files.** `reticle-frame.svg` (1600 x 900, transparent, white marks) to lay over photos in slides and print.

**Don't** frame logos, illustrations or charts, or frame more than one image per view.
