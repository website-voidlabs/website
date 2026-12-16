# Countdown

Mission-time display in T− / T+ notation, set in `readout-xl` with tabular figures.

**Props.** `seconds`: seconds until the event (positive gives T−, negative gives T+). `live`: tick once per second. `label`: what the event is, in sentence case ("Launch window opens"). `Countdown.format(seconds)` returns the string for use elsewhere.

**Use** one live countdown per view. It announces nothing to screen readers on each tick (`aria-live="off"`); announce milestones separately.

**Don't** colour the digits red as the event nears. Urgency comes from the label and a Notice, not from colour.
