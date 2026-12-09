# Fact lock

Every number the site copy states must appear in this file. `lint.ts` collects
the numbers below and rejects copy that uses any other. To state a new fact,
add it here with its source first.

Sources: CV = public/Nathan_VanUtrecht_CV.pdf. Thesis = Honors-Capstone-IL-Robustness
paper.pdf. Site = copy already checked against its source (commit 40eb2d7).
Interview = Nathan's own answers, quoted in interview.md.

## Dates

- B.S. Mechanical Engineering, Iowa State, Aug 2021 to May 2025. GPA 3.98/4.00. (CV)
- M.S. Intelligent Systems, Robotics, and Control, UC San Diego, Sep 2025 to Mar 2027, written ’27. (CV)
- Xiaolong Wang's Lab, Jan 2026 to present. (CV)
- Brain Corp, June 2026 to present. Still there as of Dec 2026. (Interview; CV says Sep 2026)
- Coordinated Systems Lab, Nov 2023 to May 2025, written 2023–25. (CV)
- TrAC REU, May to Aug 2024. (CV)
- John Deere, 2023. Grace Technologies, 2022–23. (Site)

## Hand co-design (UCSD)

Current (RubiksCube-CoDesign README, paper draft):
- An LLM writes each hand as a short Python program that places XL330 servos and shapes printed links.
- A checker rejects hands that can't be printed, are too weak, can't move, or can't hold the cube.
- Each passing hand gets a PPO policy trained in simulation and is judged at its worst cube size.
- The hand on the real rig, D2-H2, is a four-finger, 12-servo hand an LLM designed.
- Real runs are replayed in simulation; what a model change explains corrects the simulator, the rest goes to the LLM's next design.
- Paper is under anonymous review (RSS 2027). Do not name the paper on the site without Nathan's OK.

Earlier phase:
- One cross-embodiment policy covers 2,048 generated hand designs; figure grid is 64 by 32. (Site; CV says "thousands")
- Physical Dynamixel hand solved a scrambled Rubik's Cube. (CV)

## Pallet mapping (Brain Corp)

Do not describe how the product works (camera layout, WMS arbitration, tag inference). Keep it at CV level or above. (Interview)

- 4-camera tower. (CV)
- Precision 0.33 to 0.93 (93%) at 100% recall. (CV)
- Live at 10+ customer sites. (CV)
- Stitcher: solo work. Barcode-constrained visual SLAM, sparse bundle adjustment solving trajectory and camera extrinsics jointly; about 1 mm on the rack, 48× faster than the SIFT-based stitcher. (CV) Do not say "from scratch". (Interview)

## Eval harness (Brain Corp)

- 25k-label golden set. (Site)
- Nathan found the world-coordinate fix himself. The agent loop did NOT find it. (Interview)
- The agent loop was used to build and harden new features, such as inferring
  missing location tags, and for automated QA. (Interview)

## Imitation transfer (thesis)

- 4 MuJoCo tasks. (CV)
- Hopper, torso mass +50%: BC 781, GAIL 832, AIRL 1811, SAC on AIRL reward 2968, oracle 2969. (Thesis Table 3)
- Ant, one leg disabled: BC 844, GAIL 1002, AIRL 1023, SAC on AIRL reward -286, oracle 4205. (Thesis Table 5)
- Figure ticks 0, 1000, 2000, 3000, 4000.
- AIRL beat direct imitation by over 140% on transfer tasks; transferred reward reached 98% of oracle on Hopper. (CV)

## REU

- SAC converged 5× faster than SHAC. (CV)

## Industry before grad school

- Grace: troubleshooting from 45 minutes to under 10. (Site)
- John Deere: bracket weight cut by a quarter. (Site)

## Projects

- LiDAR SLAM: proximity loop closures cut graph error 65% vs 43% for fixed-interval. (CV)
- KUKA youBot: 8-segment screw trajectories, error converges within 5 s. (Site)
- KAN Koopman: under half the training data of EDMD, ~2 ms per prediction. (CV)
- Panorama: 2048×1536. (Site)
- PPO: matches Stable-Baselines3 on 5 benchmarks. (Site)
- Traffic signs: custom CNN 95.9% at 1 ms; ResNet-50 98.2%, 4.6× slower. (Site)
- Names with digits: F1Tenth, YOLOv8, SE(3), ResNet-50, Stable-Baselines3.
