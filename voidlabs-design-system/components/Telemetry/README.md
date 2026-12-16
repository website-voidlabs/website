# Telemetry

A single measured value with its label, unit, optional health status and a one-line source or trend, set in `readout` (IBM Plex Mono, tabular figures) so digits stay aligned as they update.

**Props.** `label` (what is measured, sentence case), `value` (a pre-formatted string, so you control precision), `unit` (SI symbol: km, km/s, Mbps, %, °C), optional `status` (as StatusPill), optional `detail`, and `size="lg"` for a dashboard's headline value.

**Write numbers** with a fixed precision per measure so values don't jitter in width (altitude to 0.1 km, velocity to 0.01 km/s). Use the true minus sign (−), a space between number and unit, and UTC for every time.

**Consumer provides** the layout grid; cards sit on `surface` with `space-4` gaps and never cast shadows.
