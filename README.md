# Samsung PRISM: VLM-TAMP Robotics Progress Portal

Interactive progress update website and research presentation portal built for the **Samsung PRISM** project:  
**"VLM-TAMP – A ROS2 implementation for language-guided Robotic Manipulation"**  
Department: **CTECH & Mechanical, SRM Institute of Science and Technology (SRMIST)**

---

## 🚀 Live Local Access
The website is served locally via HTTP:
```
http://localhost:8085/index.html
```

To run the local server anytime in the presentation directory:
```powershell
python -m http.server 8085
```
Or open `index.html` directly in any modern browser (Chrome, Edge, Firefox).

---

## 📋 What the Portal Covers

### 1. Project Foundations & Scope (From Initial Proposal)
* **Slide 1 Overview (`project_overview_slide1.png`)**:
  * **Title:** [Samsung PRISM] Preliminary Discussion — *VLM-TAMP: A ROS2 implementation for language-guided Robotic Manipulation*.
  * **Faculty Mentors:** Dr. B. Sowmiya (`sowmiyab@srmist.edu.in`), Dr. Dr. V. Manoj Kumar (`manojkuv@srmist.edu.in`).
  * **Student Researchers:** Jasveer Singh Tuteja (`jt9019@srmist.edu.in`), Revant Lenka (`rl7977@srmist.edu.in`), Sattwik Bose (`sb1674@srmist.edu.in`), Saravanan R (`sr7874@srmist.edu.in`).
  * **Institution:** SRM Institute of Science and Technology (CTECH & Mechanical).
* **Slide 2 Requirements (`worklet_requirements_slide2.png`)**:
  * **Problem Statement:** Modular, ROS2-native Vision-Language-Model-guided Task and Motion Planning (VLM-TAMP) for long-horizon robot manipulation. Takes natural language goals and scene states, queries VLM for semantic subgoals, ensures geometric feasibility via TAMP, executes on robots in simulation, and enables closed-loop dynamic replanning.
  * **Core ROS2 Modules:** `vlm_subgoal_node`, `tamp_planner_node`, `plan_executor_node`, `scene_state_node`.
  * **Action Interfaces:** `GenerateSubgoals`, `PlanTask`, `ExecutePlan`.

---

### 2. Past Work: Quick Historical Recap (Phases 1 – 4)
* **Phase 1: Baseline Manipulation in Kitchen World (Completed)**
  * Scissors pick-and-place operation on tabletop tray.
  * Cabbage retrieval from refrigerator to counter.
  * Chicken leg retrieval and grasp execution.
  * Bottle pick-and-place manipulation.
  * Custom 4-Room World Model with human dynamic obstacles.
* **Phase 2: World Model & Scene Graph Runtime (Completed)**
  * Continuous PyBullet physical body to Scene Graph semantic object synchronization.
  * Dynamic relationships: `HOLDS(Robot, obj)`, `SUPPORTS(Counter, obj)`, `CONTAINS(Cupboard, obj)`.
  * Event manager detecting `OBJECT_ADDED`, `OBJECT_MOVED`, `OBJECT_REMOVED`, `OBJECT_PICKED`, `OBJECT_DROPPED`.
  * Natural language chatbot integration for conversational prompting.
* **Phase 3: Dynamic Replanning Architecture (Completed)**
  * Real-time bridge `DynamicReplanner` delegating to PDDLStream agents.
  * **Environment B Stress Test Success:** Successfully recovered from moving obstacle disturbance at `(0.5, 0.5, 0.45)` with `0.0000 m` final error!
  * 12-case perturbation test matrix (T1 through T12).
* **Phase 4: Previous Sprint: Kitchen World Upgrade & Dynamic Replanning Testing (Validated)**
  * Upgraded PyBullet Kitchen World environment with realistic appliances (dishwasher, braiser, multi-station counters).
  * Direct runtime hook embedded in `pddlstream_agent.py` to intercept disturbance events.
  * Validated through `cabbage_runtime_final.log` and captured in `replanning.webm`.

---

### 3. ⭐ Current Active Sprint Updates (Run 3 – Dec 2026, Run 2 & Run 1)

#### A. Latest Run 3 (Dec 2026): Dynamic Environment-Aware PR2 Navigation (`new_3.mp4` / `new_3.webm`)
* **Title:** Dynamic Environment-Aware PR2 Navigation | PyBullet Kitchen Simulation (`A* + D* Lite + DWA`)
* **Video Files:** `new_3.mp4` (2.7 MB faststart MP4) & `new_3.webm` (5.1 MB WebM)
* **7-Stage Navigation Pipeline:**
  1. **PyBullet Kitchen:** PR2 robot & static kitchen geometry (Counter, Braiser, Oven, Dishwasher, Basin, Fridge).
  2. **Static Occupancy Grid (`navigation/occupancy_grid.py`):** Collision-derived `94 × 189` grid (`17,766` cells at `0.05 m` resolution; `14,485` free `81.52%`, `3,281` occupied `18.48%`).
  3. **A* Global Planner (`navigation/astar.py`):** Initial `111`-cell route (`129.468` grid units = `6.4734 m`).
  4. **Dynamic Obstacle Layer (`navigation/dynamic/obstacle_layer.py`):** Converts PyBullet AABB + `0.45 m` margin into `529` changed occupancy cells in `8.294 ms`.
  5. **D* Lite (`navigation/dstar_lite.py`):** Incrementally repairs `625` affected vertices into a `106`-cell detour route in `109.246 ms`.
  6. **DWA Local Controller (`navigation/local_controller.py`):** Samples `(vx, vy)` velocity commands (`0.20 m/s` max, `Δt = 0.10 s`, `1.0 s` horizon).
  7. **Kinematic Executor (`navigation/kinematic_executor.py`):** Executes `274` control cycles with 5 intermediate collision checks per step, travelling `6.2565 m` in `41.862 s` to reach within `0.0996 m` of the goal (`GOAL_REACHED`).
* **2D Occupancy Grid Breakdown (`pr2_occupancy_grid.jpg`):**
  * **Discrete Cell Labels:** `0 – FREE`, `1 – OCCUPIED`, `-1 – UNKNOWN` (treated as blocked by default).
  * **Dimensions & Cell Area:** `94 × 189 = 17,766` cells at `0.05 m` (`4.70 m × 9.45 m`, `0.0025 m²` per cell); `14,485` free (`81.52%`), `3,281` occupied (`18.48%`), `0` unknown.
  * **Automated Creation:** Virtually positioned the PR2 at each cell centre at fixed heading (`θ = π`), checked full-body collision geometry against static kitchen obstacles, and marked out-of-bounds floor regions as occupied.

#### B. Run 2: Dynamic Target Selection & Obstacle Avoidance (`new 2.webm` / `new_2.mp4`)
* **Title:** Dynamic Target Selection & Obstacle Avoidance (Bottle Pickup with Moving Human & Dynamic Cube)
* **Video File:** `new_2.webm` (11.0 MB WebM)
* **7-Step Process Walkthrough:**
  1. **Define Candidate Targets:** Two approach positions, Target 1 and Target 2, defined near the kitchen counter where the bottle is located.
  2. **Monitor the Environment:** The PR2 observes changing 3D positions of the moving human and cube in the simulated kitchen.
  3. **Evaluate Target Safety:** The system checks obstacle proximity, safety clearance, and whether a collision-free path exists to each target.
  4. **Compare Target Costs:** The system evaluates available paths based on travel distance and safety risk trade-off.
  5. **Select the Best Target:** The PR2 selects the safest reachable target, preferring the alternative when one is blocked.
  6. **Navigate and Re-evaluate:** The PR2 follows the planned path while human and cube continue moving. If conditions change, the system reassesses targets and dynamically switches to the safer alternative.
  7. **Bottle Pickup:** After reaching the selected approach position, the PR2 moves its arm toward the bottle, closes the gripper, and lifts the bottle.
* **Expected Outcome:** The PR2 dynamically chooses between alternative counter approach positions, adapts its navigation to moving obstacles, and proceeds to bottle pickup with 100% success.

#### C. Active Run 1: In-Flight Disturbance Recovery (`new 1 .mp4` / `new_1.mp4`)
* **Title:** In-Flight Cabbage Disturbance Recovery & Dynamic Decision Engine Run
* **Video File:** `new_1.mp4` (7.2 MB MP4)
* **Experimental Trial 1:** PR2 mobile manipulator performing cabbage retrieval in the upgraded Kitchen World. At $t = 0.40\text{ s}$, an exogenous disturbance displaces the cabbage. The Scene Graph detects movement in $0.33\text{ s}$, the Decision Engine assesses geometric clearance, triggers PDDLStream replanning ($3.50\text{ s}$), and executes recovery to the counter with 100% task completion.

---

### 4. The 13-Stage Overall Architecture & Core Research Contribution
```
Natural Language Goal
        ↓
VLM / Task Understanding
        ↓
Task / Subgoal Decomposition
        ↓
PDDLStream Interface
        ↓
TAMP Planner [Symbolic Planning, IK/Grasp, Motion Planning, Collision Checking]
        ↓
Robot Execution (PR2 / TIAGo)
        ↓
Physical Environment (PyBullet Simulator: Cabbage, Bottle, Human, Cube)
        ↓
Dynamic Scene Graph
        ↓
Event Detection (GraphUpdater: OBJECT_MOVED, TARGET_BLOCKED)
        ↓
Decision State [Obstacle Distance, Path Clearance, Displacement, Target Availability]
        ↓
Decision Engine [CONTINUE / REPLAN / SWITCH TARGET]
        ↓
Dynamic Replanning (FastDownward & RRT)
        ↓
PDDLStream Feedback Loop
```
* **Core Contribution:** Establishing the closed feedback loop:
  $$\text{Environment change} \longrightarrow \text{Observe} \longrightarrow \text{Quantify} \longrightarrow \text{Decide} \longrightarrow \text{Replan} \longrightarrow \text{Recover}$$
  rather than blindly executing pre-computed trajectories.

---

### 5. The 7 Quantitative Evaluation Metrics
1. **Obstacle Distance ($d_{\text{obs}}$):** Minimum instantaneous geometric distance to obstacles:
   $$d_{\text{obs}} = \min_{o \in \mathcal{O}} d(\text{robot}, o)$$
   *PyBullet `getClosestPoints()`, physics-grounded. Resolved the floor/mesh query bug ($0.00023\text{ m}$) via semantic object filtering.*
2. **Path Clearance ($C_{\text{path}}$):** Free space along future planned trajectory waypoints:
   $$C_{\text{path}} = \min_{q \in \text{trajectory}} d(q, \mathcal{O})$$
   *Enables predictive replanning before the robot breaches safety thresholds.*
3. **Collision Risk:** Decision-level safety classification (LOW $>0.50\text{m}$, MEDIUM $0.30-0.50\text{m}$, HIGH $<0.30\text{m}$, CRITICAL $\le 0.00\text{m}$).
4. **Time of Disturbance ($T_{\text{disturbance}}$):** Ground-truth timestamping of exogenous environmental changes ($t = 0.40\text{ s}$ in R1).
5. **Detection Latency ($T_{\text{detect}}$):** Perception layer responsiveness:
   $$T_{\text{detect}} = T_{\text{event}} - T_{\text{disturbance}} = 0.73\text{ s} - 0.40\text{ s} = 0.33\text{ s}$$
6. **Replanning Latency ($T_{\text{replan}}$):** TAMP solver efficiency (FastDownward + IK + RRT):
   $$T_{\text{replan}} = T_{\text{newplan}} - T_{\text{replan\_start}} \approx 3.50\text{ s}$$
7. **Successful Recovery ($RECOVERY \in \{0, 1\}$):** Verification of actual physical goal achievement in simulation ($\text{On}(\text{cabbage}, \text{indigo\_tmp})$ and $\text{Pick}(\text{bottle})$), not merely non-null plan generation.

---

### 6. Integrated Media Catalog (All 10 Demonstrations)
1. `new_3.mp4` (`new_3.webm`) — **⭐ NEWEST RUN (Run 3 – Dec 2026):** Dynamic Environment-Aware PR2 Navigation (`A* + D* Lite + DWA`).
2. `new_2.mp4` (`new_2.webm`) — **⭐ CURRENT SPRINT (Run 2):** Dynamic Target Selection & Obstacle Avoidance (Bottle Pickup).
3. `new_1.mp4` (`new 1 .mp4`) — **⭐ CURRENT SPRINT (Run 1):** In-Flight Cabbage Disturbance Recovery & Decision Metrics.
3. `replanning.webm` — **PAST SPRINT:** Dynamic Replanning in Upgraded Kitchen World.
4. `cabbage.webm` — Baseline: Cabbage Retrieval from Refrigerator.
5. `cabbage_with_screen_graph.webm` — Scene Graph: Real-Time World Model Overlay.
6. `chatbot_integration.webm` — VLM: Natural Language Chatbot Interface.
7. `chicken_leg.webm` — Baseline: Organic Irregular Mesh Grasping.
8. `fork.webm` — Baseline: Precision Thin Utensil Manipulation.
9. `dynamic_recovery_sim.webm` — Recovery: Environment B Moving Obstacle Perturbation.
