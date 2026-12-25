import type { CaseStudy } from "./types";

export const sentinelfl: CaseStudy = {
  overview: {
    intro: [
      "SentinelFL classifies IoT network traffic as normal or as one of six botnet and DDoS attacks. The model is trained with federated learning: each client trains on its own traffic and sends back only model weights.",
      "It has two halves. A research pipeline prepares the data and runs the training experiments. A web platform lets someone upload a capture, check that it is compatible, classify it and read a verdict.",
    ],
    why: "It is a team cybersecurity project about whether networks can learn from each other's attacks without sharing the traffic itself.",
    users: "Students and researchers working on intrusion detection. It analyses recorded flow files, not live traffic.",
    approach: [
      "Ten simulated clients hold separate parts of the CIC IoT 2023 dataset. In each round they train the same small neural network locally, and a server averages the results, giving clients with more data more weight.",
      "On the platform side, the hard part was honesty: refusing data the model was not trained for, and never showing a number that no real run produced.",
    ],
    contribution: {
      summary: "The project began as a team repository. I work in my own copy of it, where I built these parts.",
      items: [
        "The attack verdict, which summarises a whole capture instead of listing thousands of predictions",
        "Federated training on an uploaded dataset, with that run's own results",
        "Evaluating the active dataset in place, and a clearly marked mode for forcing an incompatible one",
        "Replacing made-up fallback numbers with real results or an empty state",
        "The redesigned interface",
      ],
      others: "Teammates built the first version of the frontend, backend and models.",
    },
  },
  stack: [
    { area: "AI and ML", items: [
      { name: "PyTorch", why: "The model and the averaging step are small enough to write directly and inspect." },
      { name: "Flower", why: "Ran the recorded experiments. The web backend uses its own averaging code to avoid a dependency conflict." },
      { name: "NumPy, Pandas, scikit-learn", why: "Cleaning, scaling and evaluation." },
    ] },
    { area: "Backend", items: [
      { name: "FastAPI", why: "Typed endpoints for datasets, preprocessing, training, detection and evaluation." },
    ] },
    { area: "Frontend", items: [
      { name: "React, TypeScript, Vite, Recharts", why: "Dashboards for training rounds, confusion matrices and flow-level results." },
    ] },
    { area: "Database and authentication", items: [
      { name: "Supabase", why: "Accounts, row-level security and private dataset storage. A local mode works without it." },
    ] },
    { area: "Testing", items: [
      { name: "pytest and the Node test runner", why: "Cover adapters, preprocessing, averaging, verdict logic and rejection of bad data." },
    ] },
  ],
  architecture: {
    title: "Federated training",
    caption: "Raw flows stay inside each client. Only statistics, model weights and scores cross the boundary. The clients here are simulated on one machine.",
    width: 1000,
    height: 500,
    boundaries: [
      { label: "Ten clients: raw traffic stays here", x: 20, y: 20, w: 450, h: 460 },
      { label: "Server", x: 600, y: 20, w: 380, h: 460 },
    ],
    nodes: [
      { id: "data", label: "Local flows", short: "Flows", sub: "About 134,000 each", x: 45, y: 70, w: 180, h: 80, detail: "Each client holds roughly 134,000 training flows and 15,000 validation flows, with 39 features per flow." },
      { id: "scale", label: "Shared scaling", short: "Scaling", sub: "log1p, then standardise", x: 45, y: 210, w: 180, h: 80, detail: "Clients send count, sum and sum of squares. The server turns them into one mean and deviation, so scaling matches without sharing data." },
      { id: "train", label: "Local training", short: "Train", sub: "1 epoch, Adam", x: 270, y: 210, w: 175, h: 80, detail: "One pass over local data with batch size 512 and learning rate 0.001, starting from the current global model." },
      { id: "val", label: "Local validation", short: "Validate", sub: "10% per class", x: 270, y: 370, w: 175, h: 80, detail: "Each client scores the new global model on its own held-out data and reports a confusion matrix." },
      { id: "avg", label: "Weighted average", short: "FedAvg", sub: "By sample count", key: true, x: 640, y: 200, w: 210, h: 100, detail: "The new weights are the average of the client weights, each multiplied by that client's share of the samples." },
      { id: "global", label: "Global model", short: "Model", sub: "15,687 parameters", x: 640, y: 370, w: 210, h: 80, detail: "A small network: 39 inputs, hidden layers of 128, 64 and 32, and 7 outputs. About 63 KB per transfer." },
      { id: "agg", label: "Aggregate statistics", short: "Stats", sub: "Mean and deviation", x: 640, y: 70, w: 210, h: 80, detail: "Combines the client statistics once, before training starts." },
    ],
    edges: [
      { from: "data", to: "scale", out: "b", in: "t" },
      { from: "data", to: "agg", out: "r", in: "l", label: "Sums only" },
      { from: "scale", to: "train", out: "r", in: "l" },
      { from: "train", to: "avg", out: "r", in: "l", label: "Weights" },
      { from: "avg", to: "global", out: "b", in: "t" },
      { from: "global", to: "val", out: "l", in: "r", label: "Next round" },
      { from: "val", to: "train", out: "t", in: "b" },
    ],
  },
  workflow: {
    title: "Classifying an uploaded capture",
    caption: "The adapter is a gate. Data without the expected features stops there with an explanation.",
    width: 1000,
    height: 260,
    boundaries: [],
    nodes: [
      { id: "csv", label: "Flow file", sub: "CSV upload", x: 20, y: 90, w: 140, h: 76, detail: "A CSV of network flows. Packet captures must be converted to flows first." },
      { id: "adapter", label: "Dataset adapter", sub: "Identify, check, map", key: true, x: 215, y: 90, w: 175, h: 76, detail: "Recognises CIC IoT 2023, Edge-IIoTset or N-BaIoT. Only CIC IoT 2023 has the 39 features this model needs; the others are refused with a reason." },
      { id: "scaler", label: "Matching scaler", sub: "Travels with the model", x: 445, y: 90, w: 165, h: 76, detail: "Weights, adapter and scaler are packaged together, so a model is never paired with the wrong scaling." },
      { id: "infer", label: "Classify flows", sub: "7 classes, in chunks", x: 665, y: 90, w: 145, h: 76, detail: "Runs in chunks so large files fit in memory." },
      { id: "verdict", label: "Verdict", sub: "Or too close to call", x: 855, y: 90, w: 125, h: 76, detail: "Adds up confidence per attack. Names one only if it leads the next by 1.5 times; otherwise it lists the close ones together." },
    ],
    edges: [
      { from: "csv", to: "adapter", out: "r", in: "l" },
      { from: "adapter", to: "scaler", out: "r", in: "l" },
      { from: "scaler", to: "infer", out: "r", in: "l" },
      { from: "infer", to: "verdict", out: "r", in: "l" },
    ],
  },
  rounds: [0.8657, 0.8715, 0.8798, 0.8748, 0.882, 0.8835, 0.8841, 0.8861, 0.8878, 0.8893, 0.8932, 0.8927, 0.9317, 0.9559, 0.9678, 0.9736, 0.9792, 0.9813, 0.9826, 0.984],
  implementation: [
    {
      title: "Dataset and preprocessing",
      body: ["The training data comes from 26 files of CIC IoT 2023. Of 2,756,340 rows, 1,756,693 remained after removing missing values, exact duplicates, and identical rows with conflicting labels."],
      list: [
        "Seven classes: benign, three DDoS floods and three Mirai floods",
        "15% of the data is held out as a test set and has not been used",
        "Scaling is fitted on training data only",
      ],
    },
    {
      title: "What adapter means here",
      body: [
        "It is a software adapter for datasets, not a neural adapter layer such as LoRA. Public IoT datasets use different columns and different attack names. Each adapter identifies one format, checks it and maps it to the 39 features and 7 classes the model knows.",
        "If the features are missing, the adapter refuses. Filling the gaps with zeros would still produce confident predictions, and they would mean nothing.",
      ],
    },
    {
      title: "Training rounds",
      body: ["Every client starts a round from the same global weights and trains for one epoch. The server averages the results by sample count. The averaging code was checked against a direct calculation, with a largest difference of about 0.0000001."],
      code: {
        caption: "The averaging rule",
        text: `w_next = sum( (n_k / N) * w_k  for each client k )

n_k  training samples held by client k
N    training samples across all clients`,
      },
    },
    {
      title: "Results",
      body: [
        "After 20 rounds with data spread evenly across clients, validation macro-F1 was 0.984 and accuracy 0.990. A repeat run gave 0.9845.",
        "Trained centrally on the same data for up to 40 epochs, the same network reached 0.994 at its best. That gap is the cost of not pooling the data in this setup.",
        "Most remaining errors are between two Mirai attacks, GRE-Ethernet and GRE-IP floods, which look very similar at flow level.",
      ],
    },
    {
      title: "Security and privacy",
      body: [
        "Federated learning keeps raw traffic local, but it is not a complete privacy guarantee. Model weights can still leak information about training data, and a malicious client could send bad weights. Neither is defended against yet.",
        "On the platform, uploaded datasets are private to each workspace, and actions are recorded in an audit log.",
      ],
    },
  ],
  decisions: [
    {
      title: "Refuse data that does not fit",
      problem: "A neural network returns an answer for any numbers it is given, including ones from the wrong dataset.",
      solution: "Incompatible files stop at the adapter. A separate Run anyway mode exists for demonstration. Its results are marked invalid and never saved as an evaluation.",
      tradeoff: "The platform supports fewer datasets than its list suggests.",
    },
    {
      title: "Say when it is too close to call",
      problem: "The first verdict named whichever attack had the most flows, even on a near tie.",
      solution: "Flows vote with their confidence. The attack family is decided first, and one attack is named only if it leads clearly.",
      tradeoff: "Some captures get a less decisive answer.",
    },
    {
      title: "Keep the model and its scaler together",
      problem: "Two scaling methods existed. Pairing a model with the wrong one gives poor results without any error.",
      solution: "Weights, adapter, scaler and training details are saved as one bundle and loaded as one unit.",
      tradeoff: "Older weight files cannot be loaded on their own.",
    },
    {
      title: "Remove numbers nobody could trace",
      problem: "Some screens fell back to plausible-looking values when no result existed.",
      solution: "Those values are gone. The interface shows results from a saved run or says there are none.",
      tradeoff: "A new workspace looks emptier.",
    },
  ],
  shots: [
    { src: "/projects/sentinel-verdict.webp", width: 1360, height: 900, alt: "Detection page reporting mixed attack families, with three attacks listed as too close to separate", caption: "The verdict on a 21-flow sample with equal numbers of each attack. It reports a tie instead of picking one." },
    { src: "/projects/sentinel-fedavg.webp", width: 1360, height: 900, alt: "Federated learning page showing round 20 of 20, macro average F1 of 98.45 percent and ten clients", caption: "The saved repeat run: 20 rounds, 10 clients. The scores are on validation data." },
  ],
  shipped: [
    "Federated and centralised training with saved run logs",
    "Dataset adapters for three formats, one of them supported for inference",
    "Batch and single-flow detection with a verdict",
    "Evaluation with confusion matrix and per-class scores",
    "Local mode that runs without cloud services",
  ],
  planned: [
    "Run the full experiment grid: uneven data splits, three seeds, and a final test-set evaluation",
    "Calibrate confidence, which is currently too high",
    "Add defences against poisoned client updates",
    "Host the model server so the public demo runs real inference",
  ],
  limitations: [
    "All reported scores are validation scores. The test set has not been evaluated.",
    "Only the evenly split scenario has been run. Real networks are uneven, and results there are likely to be lower.",
    "Clients are simulated on one machine.",
    "Confidence is overstated. On one synthetic stress file, 12 of 22 errors had at least 99% confidence.",
    "The deployed landing page is older than the current code.",
  ],
};
