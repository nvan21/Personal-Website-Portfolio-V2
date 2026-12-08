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
    "Nathan Van Utrecht is a robotics M.S. student at UC San Diego. He works on the gap between where robots are built and where they have to work. He measured it in his honors thesis, shipped across it at Brain Corp, and now designs for it in Xiaolong Wang's lab.",
  alumniOf: "Iowa State University",
  affiliation: "UC San Diego",
};

export const hero = {
  // Stacked lines beside the monogram.
  roles: ["M.S. ’27", "Robotics", "UC San Diego"],
  bio: "Mechanical engineer turned robotics researcher. I work where robot learning meets real hardware.",
  now: "Graduate researcher, Xiaolong Wang's Lab",
  before: "Brain Corp, John Deere, Grace Technologies",
  portraitAlt:
    "Nathan Van Utrecht, smiling, in a brown suede jacket against a city skyline at dusk",
  thesis: "Robots are built in one place and have to work in another.",
  sub: "A simulator becomes a lab bench, the lab bench becomes a customer's warehouse, and something breaks at every step. Since 2023, that gap has been my work.",
  offer:
    "I finish my M.S. in March 2027 and I'm open to robotics, perception, and robot learning roles. I trained as a mechanical engineer first, and I do my best work owning a problem from the simulator to the robot to the test that proves it works.",
};

export interface Chapter {
  title: string;
  where: string;
  body: string;
  /** Ids of the case studies that back this chapter, in display order. */
  cases: string[];
}

// The story the page opens with, in the order it happened. The case studies
// follow the same order.
export const chapters: Chapter[] = [
  {
    title: "Measuring the gap",
    where: "Iowa State · 2023–25",
    body: "My honors thesis changed the world under imitation-learned robots (heavier bodies, different friction, a disabled leg) to see what survives. A learned reward can outlast the policy it came from, but only inside what the demonstrations covered.",
    cases: ["imitation-transfer"],
  },
  {
    title: "Shipping across it",
    where: "Brain Corp · 2026",
    body: "A warehouse robot had to say which rack slot each scanned pallet sat in, and matching in pixels got most of them wrong. I rebuilt it in real-world coordinates. It now gets 93% right and runs at more than ten customer sites. I also built the evaluation harness that found the fix.",
    cases: ["pallet-mapping", "eval-harness"],
  },
  {
    title: "Designing for it",
    where: "UC San Diego · now",
    body: "In Xiaolong Wang's lab I design robot hands and their control policy together, so the shape of the hand becomes something we can search over. One policy covers 2,048 simulated hands, and the real hand it drives has solved a scrambled Rubik's Cube.",
    cases: ["hand-codesign"],
  },
];

export const selectedWork = {
  heading: "Selected Work",
  intro: "Four pieces of work behind the story, in the order it happened.",
};

export type FigureId = "hands" | "rays" | "loop" | "transfer";

export interface CaseStudy {
  /** Anchor: #case-<id> */
  id: string;
  org: string;
  period: string;
  note?: string;
  title: string;
  problem: string;
  built: string;
  result: string;
  why: string;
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
    figure: "hands",
    caption:
      "Each dot is one generated hand design, and a single policy covers all 2,048. The sim-to-real stack deploys to a physical hand, which solved a scrambled cube.",
  },
  {
    id: "pallet-mapping",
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
    figure: "rays",
    caption:
      "Each barcode read becomes a ray from its camera to the rack face, so a read is assigned to a slot in meters, not pixels.",
  },
  {
    id: "eval-harness",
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
    figure: "loop",
    caption:
      "One iteration: the agent proposes a change, the pipeline runs at that commit, and the score decides whether the change is kept.",
  },
  {
    id: "imitation-transfer",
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
    why: "A learned reward can outlast the policy it came from, but only inside what the demonstrations covered. With one leg disabled on Ant, a reward learned the same way trained an agent that did worse than every zero-shot policy.",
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
    alt: "Diagram: a 64 by 32 grid of 2,048 dots, one per generated hand design, all covered by one policy trained with JAX PPO. A sim-to-real stack of domain randomization, AprilTag cube pose, and an async policy server deploys to a physical hand.",
    count: "2,048 hand designs · one policy",
    policy: "policy training · JAX PPO",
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
  notes: string;
  links?: { label: string; href: string }[];
  /** Id of the case study that covers this role. */
  caseId?: string;
  current?: boolean;
}

export const caseLinkLabel = "Case study";

// Newest first.
export const experience: Role[] = [
  {
    date: "2026 – now",
    kind: "Research",
    org: "Xiaolong Wang Lab",
    place: "UC San Diego",
    role: "Graduate student researcher",
    notes:
      "Designing dexterous hands and the policy that controls them together, on an Amazon-sponsored project. I built the simulation environments, the multi-GPU training setup, and the sim-to-real stack that runs the physical hand.",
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
      "Rebuilt how a warehouse robot matches barcode reads to rack slots, now live at more than ten customer sites. Built the evaluation platform and the coding-agent harness that found that fix, plus a much faster rack-stitching pipeline.",
    caseId: "pallet-mapping",
  },
  {
    date: "2023 – 25",
    kind: "Research",
    org: "Coordinated Systems Lab",
    place: "Iowa State",
    role: "Undergraduate researcher",
    notes:
      "Tested how imitation-learned policies hold up when physics and goals change. It became my honors thesis.",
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
      "Compared model-based and model-free reinforcement learning for sim-to-real. SAC learned about five times faster than SHAC and handled noise better.",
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
      "Took a tool-storage bracket from CAD concept to physical test, and used FEA and topology optimization to cut its weight by a quarter.",
  },
  {
    date: "2022 – 23",
    kind: "Industry",
    org: "Grace Technologies",
    place: "Davenport, IA",
    role: "Software engineering intern",
    notes:
      "Wrote the Python validation suites and a field debugger that took troubleshooting from 45 minutes to under 10.",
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
