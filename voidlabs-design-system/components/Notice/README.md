# Notice

An inline message that explains a state and what to do next, tinted by tone with an icon so meaning never rides on colour alone.

**Props.** `tone`: `info` and `nominal` (blue), `caution` (kapton), `fault` (orbit red; announced with `role="alert"`). `title`: one short line naming what happened. `children`: one or two sentences on why it matters or what happens next. `action`: an optional small Button that fixes it.

**Write** the title as a plain fact ("Lost contact with VL-2"), the body as consequence and next step, with times in UTC. Never apologise, never blame the user, never write "Oops" or "Something went wrong".

**Place** notices at the top of the panel they concern, not floating over unrelated content.
