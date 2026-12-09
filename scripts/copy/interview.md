# Interview

Nathan's own answers. This is the voice reference for rewrites and the only
place new detail may come from. Messy is fine; a voice-memo transcript is ideal.

1. Why the thesis question? What did you expect, and how did the Ant result land?
2. Brain Corp: what did pixel matching actually get wrong on a real scan? When did "do it in meters" click?
3. Did the agent loop find the shipped fix on its own, or point you at it? What did you do vs. the agent?
4. The hand lab: why design the hand and policy together? What's hardest? What happened the day the real hand solved the cube?
5. Why go from mechanical engineering to robotics research?
6. What job do you want, said the way you'd tell a friend?
7. How do you explain your work to someone at a party? Any words you'd never use about yourself?

## Answers

1. "I landed on that topic because I naively thought that imitation learning was
   the way we would get really good robotic policies, and I wanted to see how
   well they actually generalized. I expected them not to generalize because it
   was OOD." The Ant result was not significant to him.
2. "Pixel matching had a lot of logical checks to make the system work. It was
   overly reliant on codes being scanned, warehouses being set up properly, etc.
   Instead of continuing down that rabbit hole, I decided it would be better to
   redo the whole system on a better foundation, which would both improve
   association accuracy and allow us to add new features in the future."
3. "I found the abstract fix of global pixels. What the agent loop helped with
   was (a) developing and hardening new features (like inferring missing
   location tags), and (b) automated QA testing." The loop did NOT find the fix.
4. The project changed: an LLM now designs the hands. See
   ~/code/research/codesign/RubiksCube-CoDesign.
5. "I enjoyed being able to do everything from hardware to software. I also feel
   like robot learning is the future."
6. "An autonomy/simulation related role that involves a lot of scale. Basically
   like a simulation/autonomy engineer for Waymo."
7. Never use any generic AI word.
