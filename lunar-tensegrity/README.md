# Lunar construction robotics · ASCE Earth & Space 2026

[Project page](https://baekyang.github.io/lunar-tensegrity/) · [Video](https://youtu.be/adfsO8uTSsw) · [Three papers and authors](https://baekyang.github.io/lunar-tensegrity/#publications)

**Code availability** · We plan to release the point-cloud mapping and reinforcement learning path-planning code after the ASCE Earth & Space 2026 proceedings appear, expected in January 2027. The hardware study is documented through prototype photographs and clay extrusion tests.

## [Path planning on uneven terrain](https://baekyang.github.io/lunar-tensegrity/#intelligence)

**Jeong Eun Yang**, Minsung Sung, Sumin Park, Sang Yun Kim, Heena Kim, Sae Ji Park, Hyerim Koh, Yun Mook Lim and Ju Hong Park

[![Simulated deposition with a suspended print head](assets/simulation.gif)](https://baekyang.github.io/lunar-tensegrity/#simulation)

The first 112 steps show my policy in simulation. The flat finish is illustrative. [Play the original animation and path visualization](https://baekyang.github.io/lunar-tensegrity/#simulation).

The policy chooses the next voxel to fill using curiosity-driven reinforcement learning and selective breadth-first guidance. Across 10,000 unseen simulated maps, it filled **85.6%** of target voxels on average, compared with **2.4%** for standard PPO and **99.8%** for the heuristic alone. [Full comparison](https://baekyang.github.io/lunar-tensegrity/#res-intelligence)

![Generated toolpath on unseen terrain](assets/images/reinforcement-learning/fig5b-unseen-terrain.jpg)

## [Point-cloud mapping and pose estimation](https://baekyang.github.io/lunar-tensegrity/#perception)

Each rover reconstructs a local view of the terrain. Cable constraints help align the three maps and estimate the rover trajectories.

![Reconstructed terrain and rover trajectories](assets/images/perception/fig7-point-cloud-trajectory.jpg)

## [Tensegrity hardware and extrusion](https://baekyang.github.io/lunar-tensegrity/#hardware)

Three mobile towers suspend a cable-driven print head. We tested the physical prototype with clay.

| Three-tower prototype | Clay extrusion |
| --- | --- |
| ![Prototype](assets/images/hardware/fig3-three-tower-prototype.jpg) | ![Clay print](assets/images/hardware/fig6b-clay-extrusion.jpg) |

[All projects](../)
