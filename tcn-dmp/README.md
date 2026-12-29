# TCN-DMP · Learning multi-stage manipulation from one demonstration

**Jeong Eun Yang** and Minsung Sung (equal contribution), Sumin Park, Hyuntaek Choi and Ju Hong Park · POSTECH

[Project page](https://baekyang.github.io/tcn-dmp/) · [Robot video](https://youtu.be/LPciLKWUjDE) · [Results](https://baekyang.github.io/tcn-dmp/#results)

When the container moves to another shelf, the robot still needs to lift it vertically before moving sideways. A diagonal lift can hit the shelf above.

![Approach, pick, pour and replace with a robot arm](assets/images/fig1-pipeline.jpg)

We split one demonstration into approach, pick, pour and replace stages. A temporal convolutional network predicts the forcing term of a dynamic movement primitive for each stage. At unseen shelf heights, TCN-DMP achieved a mean task-success score of **72.7**, compared with **36.4** for MLP-DMP.

**Code availability** · The implementation is private. No release date has been set.

[All projects](../)
