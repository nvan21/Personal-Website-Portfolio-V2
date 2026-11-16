// All display copy for the page. Components render from here.

export const links = {
  cv: "/Nathan_VanUtrecht_CV.pdf",
  email: "nvanutrecht@gmail.com",
  github: "https://github.com/nvan21?tab=repositories",
  linkedin: "https://www.linkedin.com/in/nathan-van-utrecht",
};

export const site = {
  name: "Nathan Van Utrecht",
  title: "Nathan Van Utrecht | Robot learning and perception",
  description:
    "Nathan Van Utrecht is a robotics M.S. student at UC San Diego in Xiaolong Wang's lab. He co-designs dexterous hands and their policies, and at Brain Corp shipped pallet-to-location association for a warehouse robot, now live at 10+ customer sites.",
  alumniOf: "Iowa State University",
  affiliation: "UC San Diego",
};

export const hero = {
  label: "Robotics M.S. · UC San Diego · Xiaolong Wang's Lab",
  // One entry per rendered line of the h1.
  nameLines: ["Nathan Van", "Utrecht"],
  thesis:
    "I build robot learning and perception systems and take them all the way to real hardware and production.",
  sub: "I'm a graduate researcher in Xiaolong Wang's lab at UC San Diego, co-designing dexterous hands and the policies that drive them. Before this I interned at Brain Corp, John Deere, and Grace Technologies, and held two research positions at Iowa State.",
};

export interface Result {
  value: string;
  label: string;
  detail: string;
  source: string;
  href: string;
}

// Hero ledger, display order.
export const results: Result[] = [
  {
    value: "0.33 → 0.93",
    label: "precision at 100% recall",
    detail:
      "Pallet-to-location mapping for a warehouse robot. Live at 10+ customer sites.",
    source: "Brain Corp · 2026",
    href: "#case-pallet-mapping",
  },
  {
    value: "2,048",
    label: "hand designs, one policy",
    detail:
      "And on hardware, the physical hand solved a scrambled Rubik's Cube.",
    source: "Xiaolong Wang's Lab · 2026",
    href: "#case-hand-codesign",
  },
  {
    value: "48×",
    label: "faster stitching",
    detail:
      "Bundle adjustment with about 1 mm accuracy on the rack, against the existing SIFT stitcher.",
    source: "Brain Corp · 2026",
    href: "#case-pallet-mapping",
  },
  {
    value: "3.98",
    label: "GPA, summa cum laude",
    detail:
      "B.S. Mechanical Engineering, University Honors Program, Tau Beta Pi.",
    source: "Iowa State · 2025",
    href: "#education",
  },
];

export const selectedWork = {
  heading: "Selected work",
  intro:
    "Four pieces of work, each with the problem, what I built, and what it changed.",
};

export type FigureId = "hands" | "rays" | "loop" | "transfer";

export interface CaseStudy {
  /** Anchor: #case-<id> */
  id: string;
  kind: "Research" | "Shipped" | "Thesis";
  org: string;
  period: string;
  note?: string;
  title: string;
  problem: string;
  built: string;
  result: string;
  why: string;
  stats: { value: string; label: string }[];
  links?: { label: string; href: string }[];
  figure: FigureId;
  caption: string;
}

// Display order of the labelled paragraphs in a case study.
export const caseParts: {
  key: "problem" | "built" | "result" | "why";
  label: string;
}[] = [
  { key: "problem", label: "Problem" },
  { key: "built", label: "What I built" },
  { key: "result", label: "Result" },
  { key: "why", label: "Why it matters" },
];

export const cases: CaseStudy[] = [
  {
    id: "hand-codesign",
    kind: "Research",
    org: "Xiaolong Wang's Lab, UC San Diego",
    period: "2026 to now",
    note: "Amazon-sponsored · in progress",
    title: "A dexterous hand and its policy, designed together",
    problem:
      "Robot hands and the policies that control them are usually designed separately. This project designs them together, with Rubik's Cube solving as the task.",
    built:
      "I built the MuJoCo/MJX environments and rewards for cube reorientation, flipping, and layer rotation, and I train with JAX PPO across parallel environments on multiple GPUs. For the real robot I built the sim-to-real stack: AprilTag cube pose tracking from calibrated cameras, domain randomization, and an asynchronous policy server.",
    result:
      "A single cross-embodiment policy covers 2,048 generated hand designs. On hardware, a physical Dynamixel hand solved a scrambled Rubik's Cube.",
    why: "A policy that already works across thousands of hands turns the hand design into something you can search over, instead of a constraint you train around.",
    stats: [{ value: "2,048", label: "hand designs under one policy" }],
    figure: "hands",
    caption:
      "Each dot is one generated hand design. All 2,048 are driven by the same policy, which then runs on the physical hand.",
  },
  {
    id: "pallet-mapping",
    kind: "Shipped",
    org: "Brain Corp",
    period: "Summer 2026",
    title: "Pixels to meters: pallet mapping for a warehouse robot",
    problem:
      "A warehouse robot reads pallet barcodes with a 4-camera tower, and every read has to be assigned to the right rack location. The existing association worked on pixel heuristics, at a precision of 0.33.",
    built:
      "I cast each barcode read as a camera ray onto the rack face in world coordinates, then resolve conflicts with WMS-aware arbitration. I also built a barcode-constrained visual SLAM stitcher that uses sparse bundle adjustment to solve the robot trajectory and camera extrinsics jointly.",
    result:
      "Precision rose from 0.33 to 0.93 at 100% recall, and the association is live at 10+ customer sites. The stitcher reaches about 1 mm accuracy on the rack and runs 48× faster than the existing SIFT-based one.",
    why: "An inventory scan is only useful if each pallet lands in the right slot. Doing the association in meters is what made that reliable.",
    stats: [
      { value: "0.33 → 0.93", label: "precision at 100% recall" },
      { value: "10+", label: "customer sites live" },
      { value: "48×", label: "faster stitching, about 1 mm accuracy" },
    ],
    figure: "rays",
    caption:
      "Each barcode read becomes a ray from its camera to the rack face, so a read is assigned to a slot in meters, not pixels.",
  },
  {
    id: "eval-harness",
    kind: "Shipped",
    org: "Brain Corp",
    period: "Summer 2026",
    note: "sole author",
    title: "An evaluation harness that coding agents can hill-climb",
    problem:
      "Improving a perception pipeline takes a score you can trust for every change, tied to the exact code that produced it.",
    built:
      "I built the evaluation platform as sole author (FastAPI, BigQuery, React): a 25k-label golden set, pipeline runs pinned to a commit, per-key regression diffs, and a held-out split. I then extended it into a harness for AI coding agents. An agent proposes a change, the real pipeline runs at that commit, and the output is scored against the golden set.",
    result: "The loop found the association change that shipped to production.",
    why: "Agents optimize whatever number you hand them. The held-out split and the regression diffs are what keep that number honest.",
    stats: [{ value: "25k", label: "labels in the golden set" }],
    figure: "loop",
    caption:
      "One iteration: the agent proposes a change, the pipeline runs at that commit, and the score decides whether the change is kept.",
  },
  {
    id: "imitation-transfer",
    kind: "Thesis",
    org: "Coordinated Systems Lab, Iowa State",
    period: "2023 to 2025",
    note: "Honors thesis with Dr. Cody Fleming",
    title: "How far does imitation learning transfer?",
    problem:
      "A policy learned from demonstrations is trained in one environment and deployed in another. I measured what survives the change.",
    built:
      "I benchmarked behavioral cloning, GAIL, and AIRL on four MuJoCo tasks, then shifted mass, friction, actuation, morphology, and goals. I tested each policy zero-shot, and I also trained a new SAC agent from scratch on the reward AIRL had learned.",
    result:
      "On Hopper with a 50% heavier torso, AIRL's policy returned more than twice what behavioral cloning or GAIL did, and the agent trained on AIRL's reward matched an oracle trained on the true reward.",
    why: "A learned reward can outlast the policy it came from, but only inside what the demonstrations covered. With one leg disabled on Ant, the same reward trained an agent that did worse than every zero-shot policy.",
    stats: [
      {
        value: "2×+",
        label: "AIRL's return over direct imitation, Hopper torso +50%",
      },
      { value: "14", label: "perturbed environments across 4 MuJoCo tasks" },
    ],
    links: [
      {
        label: "Thesis (PDF)",
        href: "https://github.com/nvan21/Honors-Capstone-IL-Robustness/blob/main/assets/paper.pdf",
      },
      {
        label: "Code",
        href: "https://github.com/nvan21/Honors-Capstone-IL-Robustness",
      },
    ],
    figure: "transfer",
    caption:
      "Mean return after the environment changes. Retraining on the transferred reward recovers the oracle on Hopper and fails on Ant. Data: Tables 3 and 5 of the thesis.",
  },
];

// Labels and data drawn inside the figures.
export const figureCopy = {
  hands: {
    alt: "Diagram: a 64 by 32 grid of 2,048 dots, one per generated hand design, feeds one policy trained with JAX PPO. The policy runs on the physical hand through domain randomization, AprilTag cube pose, and an async policy server.",
    count: "2,048 hand designs",
    policy: "one policy · JAX PPO",
    hand: "physical hand",
    simToReal: [
      "domain randomization",
      "AprilTag cube pose",
      "async policy server",
    ],
  },
  rays: {
    alt: "Schematic: a 4-camera tower casts a ray from each camera to a barcode on the rack face. One read is highlighted landing in its slot, located in meters. Bars compare precision at 100% recall: 0.33 with pixel heuristics, 0.93 with world coordinates.",
    tower: "4-camera tower",
    rack: "rack face",
    unit: "m",
    metric: "precision at 100% recall",
    bars: [
      { value: 0.33, label: "pixel heuristics" },
      { value: 0.93, label: "world coordinates" },
    ],
  },
  loop: {
    alt: "Cycle diagram: agent proposes a change, pipeline runs at that commit, score vs 25k-label golden set, per-key regression diff, then a keep or revert decision back to the agent. A held-out split branches off the score.",
    steps: [
      "agent proposes a change",
      "pipeline runs at that commit",
      "score vs 25k-label golden set",
      "per-key regression diff",
    ],
    decision: "keep / revert",
    branch: "held-out split",
  },
  transfer: {
    // The figure appends each panel's values to this.
    alt: "Bar charts of mean return.",
    rows: [
      { label: "BC (zero-shot)", role: "zero-shot" },
      { label: "GAIL (zero-shot)", role: "zero-shot" },
      { label: "AIRL (zero-shot)", role: "zero-shot" },
      { label: "SAC on AIRL reward", role: "transfer" },
      { label: "Oracle (SAC, true reward)", role: "oracle" },
    ],
    // Mean return per row, in row order. Each panel has its own scale.
    panels: [
      {
        title: "Works: Hopper, torso mass +50%",
        values: [781, 832, 1811, 2968, 2969],
        ticks: [0, 1000, 2000, 3000],
      },
      {
        title: "Breaks: Ant, one leg disabled",
        values: [844, 1002, 1023, -286, 4205],
        ticks: [0, 2000, 4000],
      },
    ],
  },
} as const;

export const toolkit = [
  {
    area: "Estimation & SLAM",
    items:
      "EKF, factor graphs (GTSAM), bundle adjustment, ICP, camera calibration",
  },
  {
    area: "AI evaluation",
    items:
      "Golden datasets, commit-pinned eval runs, regression diffs, agent harnesses",
  },
  {
    area: "Robot learning",
    items: "PPO, SAC, BC / GAIL / AIRL, sim-to-real, PyTorch, Gymnasium",
  },
  {
    area: "Perception",
    items:
      "Multi-camera geometry, stereo depth, lidar fusion, YOLOv8, CNNs, ViTs",
  },
  {
    area: "Planning & control",
    items: "Kinematics, trajectory planning, Koopman models, ROS",
  },
];

export interface ProjectDetail {
  title: string;
  pitch: string;
  area: string;
  methods: string;
}

// Key order is display order.
export const projectDetails: Record<string, ProjectDetail> = {
  global_association: {
    title: "Pixels to meters: pallet mapping",
    pitch:
      "Projects each barcode read from a 4-camera tower onto the rack face in world coordinates, replacing pixel heuristics. Precision rose 0.33 → 0.93 at 100% recall, and it is now live at 10+ customer sites.",
    area: "Perception",
    methods: "Multi-camera geometry, calibration, pose graphs",
  },
  ai_hill_climbing: {
    title: "AI hill-climbing on a robot perception pipeline",
    pitch:
      "Coding agents propose a change, run the real pipeline pinned to that commit, and score it against a 25k-label golden set. The loop found the association change that shipped to production.",
    area: "Learning",
    methods: "LLM agents, golden datasets, regression diffs",
  },
  ekf_vi_slam: {
    title: "Visual-inertial SLAM",
    pitch:
      "A joint EKF on SE(3) that fuses IMU kinematics with optical-flow stereo features, bounding the drift of IMU-only dead reckoning on a Clearpath Jackal.",
    area: "Estimation",
    methods: "EKF, sensor fusion, stereo vision",
  },
  factor_graph_slam: {
    title: "LiDAR SLAM with factor graphs",
    pitch:
      "Odometry, ICP scan matching, and GTSAM pose-graph optimization. Proximity-based loop closures cut total graph error 65%, against 43% for fixed-interval ones.",
    area: "Estimation",
    methods: "GTSAM, ICP, pose graphs",
  },
  kuka_youbot: {
    title: "Mobile manipulator pick-and-place",
    pitch:
      "Kinematics, 8-segment screw trajectories, and a feedforward + PI controller for a KUKA youBot. End-effector error converges within 5 s with little to no overshoot.",
    area: "Control",
    methods: "Kinematics, trajectory planning, CoppeliaSim",
  },
  kan_koopman: {
    title: "Koopman models with KANs",
    pitch:
      "Kolmogorov-Arnold Networks as learned Koopman observables for a soft robot arm. Needs under half the training data of a polynomial EDMD baseline and runs in ~2 ms.",
    area: "Learning",
    methods: "PyTorch, Koopman operators, soft robotics",
  },
  imu_fused_panorama_stitching: {
    title: "IMU orientation tracking & panoramas",
    pitch:
      "Projected gradient descent over unit quaternions tracks IMU orientation against VICON ground truth, then stitches camera frames into a 2048×1536 panorama.",
    area: "Estimation",
    methods: "Quaternions, constrained optimization",
  },
  f1tenth_autonomous_racing: {
    title: "F1Tenth autonomous racing",
    pitch:
      "A follow-the-gap planner on raw LiDAR that laps the Nürburgring in the F1Tenth simulator, with separate fast and smooth modes.",
    area: "Control",
    methods: "ROS, LiDAR, reactive planning",
  },
  ppo_algorithm_implementation: {
    title: "PPO from scratch",
    pitch:
      "Proximal Policy Optimization written in PyTorch and trained on Gymnasium tasks from CartPole and LunarLander to MuJoCo Hopper and HalfCheetah, matching Stable-Baselines3 on 5 benchmarks.",
    area: "Learning",
    methods: "PyTorch, Gymnasium",
  },
  basketball_shot_detection: {
    title: "Basketball shot detection",
    pitch:
      "YOLOv8 and segmentation track the ball, and a fitted trajectory calls make or miss.",
    area: "Perception",
    methods: "YOLOv8, transfer learning",
  },
  traffic_sign_classification: {
    title: "Traffic signs under occlusion",
    pitch:
      "Five models compared on occluded signs. A small custom CNN hit 95.9% accuracy at 1 ms per image; ResNet-50 reached 98.2% but ran 4.6× slower.",
    area: "Perception",
    methods: "CNNs, ViTs, data augmentation",
  },
};

export interface Role {
  date: string;
  kind: "Research" | "Industry";
  org: string;
  place: string;
  role: string;
  /** Plain text; wrap numbers in <b> to highlight them. */
  notes: string;
  links?: { label: string; href: string }[];
  /** Id of the case study that covers this role. */
  caseId?: string;
  current?: boolean;
}

export const caseLinkLabel = "case study";

// Newest first.
export const experience: Role[] = [
  {
    date: "2026 – now",
    kind: "Research",
    org: "Xiaolong Wang Lab",
    place: "UC San Diego",
    role: "Graduate student researcher",
    notes:
      "Co-designing dexterous hands and policies for Rubik's Cube solving on an Amazon-sponsored project. One JAX PPO policy covers <b>2,048</b> generated hand designs, and on hardware the physical hand solved a scrambled cube.",
    caseId: "hand-codesign",
    current: true,
  },
  {
    date: "2026",
    kind: "Industry",
    org: "Brain Corp",
    place: "San Diego",
    role: "Software engineering intern",
    notes:
      "Shipped metric world-coordinate association for a warehouse robot's 4-camera perception pipeline: precision rose <b>0.33 → 0.93</b> at full recall, live at <b>10+</b> customer sites. Built the <b>25k</b>-label eval platform and the harness that let AI coding agents hill-climb it, plus a bundle-adjustment stitcher <b>48×</b> faster than the existing one.",
    caseId: "pallet-mapping",
  },
  {
    date: "2023 – 25",
    kind: "Research",
    org: "Coordinated Systems Lab",
    place: "Iowa State",
    role: "Undergraduate researcher",
    notes:
      "Stress-tested BC, GAIL, and AIRL under shifted physics and goals. On Hopper with a heavier torso, AIRL's policy returned more than <b>2×</b> what direct imitation did. Wrote it up as my honors thesis.",
    caseId: "imitation-transfer",
    links: [
      {
        label: "thesis",
        href: "https://github.com/nvan21/Honors-Capstone-IL-Robustness/blob/main/assets/paper.pdf",
      },
      {
        label: "code",
        href: "https://github.com/nvan21/Honors-Capstone-IL-Robustness",
      },
    ],
  },
  {
    date: "2024",
    kind: "Research",
    org: "TrAC REU",
    place: "Iowa State",
    role: "REU researcher",
    notes:
      "Benchmarked model-based and model-free RL for sim-to-real. SAC converged <b>5×</b> faster than SHAC and was more robust to noise.",
    links: [
      {
        label: "slides",
        href: "https://github.com/nvan21/TrAC-REU/blob/main/assets/REU_presentation.pdf",
      },
      { label: "code", href: "https://github.com/nvan21/TrAC-REU" },
    ],
  },
  {
    date: "2023",
    kind: "Industry",
    org: "John Deere",
    place: "Augusta, GA",
    role: "Product engineering intern",
    notes:
      "Took a tool-storage bracket from Creo concept to physical test; FEA and topology optimization cut its weight <b>25%</b>. Four CAD concepts for new tractor cab features.",
  },
  {
    date: "2022 – 23",
    kind: "Industry",
    org: "Grace Technologies",
    place: "Davenport, IA",
    role: "Software engineering intern",
    notes:
      "Six Python validation suites (<b>&gt;80%</b> less manual testing, coverage <b>60% → 95%</b>) and a field debugger that cut troubleshooting from 45 to under 10 minutes and callbacks <b>40%</b>.",
  },
];

export interface Degree {
  date: string;
  school: string;
  place: string;
  degree: string;
  notes?: string;
}

export const education: Degree[] = [
  {
    date: "2025 – 27",
    school: "UC San Diego",
    place: "San Diego, CA",
    degree: "M.S. Intelligent Systems, Robotics, and Control",
    notes: "Expected March 2027.",
  },
  {
    date: "2021 – 25",
    school: "Iowa State University",
    place: "Ames, IA",
    degree: "B.S. Mechanical Engineering, minor in Cyber Physical Systems",
    notes: "GPA <b>3.98</b>/4.00, summa cum laude, University Honors Program, Tau Beta Pi.",
  },
];
