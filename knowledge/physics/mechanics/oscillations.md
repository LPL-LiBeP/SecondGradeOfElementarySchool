---
id: physics/mechanics/oscillations
title: 振动与简谐运动
subject: physics
course: 力学
courseSlug: mechanics
order: 6
difficulty: 3
prerequisites: [physics/mechanics/work-energy]
related: [math/analysis/function-series]
tags: [简谐振动, 阻尼振动, 受迫振动, 共振]
---

# 振动与简谐运动

## 定位

振动是系统在平衡位置附近的往复运动，简谐运动是最基本的振动形式。它由线性恢复力与惯性共同决定，既是力学中能量守恒与圆周运动投影的统一，也是波动（机械波、电磁波）和量子谐振子的原型。学习本节要掌握简谐运动的运动学、动力学与能量三个描述层面。

## 知识清单

- 简谐运动的动力学条件与运动方程
- 振幅、周期、频率、角频率与相位、初相
- 简谐运动的旋转矢量表示法
- 简谐运动的能量转化
- 弹簧振子与单摆
- 阻尼振动、受迫振动与共振

## 核心内容

### 1. 简谐运动的定义与运动方程

若质点所受合力与位移成正比、方向相反（线性恢复力），

$$\mathbf F=-k\mathbf x\Rightarrow a=-\frac{k}{m}x=-\omega^2 x,$$

就做简谐运动。其运动方程为

$$x=A\cos(\omega t+\varphi),\qquad \omega=\sqrt{\frac{k}{m}},$$

其中 $A$ 是振幅（最大位移），$\omega$ 是角频率（$\mathrm{rad/s}$），$\varphi$ 是初相，$(\omega t+\varphi)$ 是相位。周期 $T=2\pi/\omega=2\pi\sqrt{m/k}$，频率 $f=1/T$。$A$、$\varphi$ 由初始条件决定：

$$x_0=A\cos\varphi,\qquad v_0=-A\omega\sin\varphi.$$

### 2. 速度与加速度

对位移求导：

$$v=\frac{\mathrm dx}{\mathrm dt}=-A\omega\sin(\omega t+\varphi),\qquad a=-A\omega^2\cos(\omega t+\varphi)=-\omega^2x.$$

速度最大值为 $v_m=A\omega$（平衡位置），加速度最大值为 $a_m=A\omega^2$（两端点）。位移达最大值时速度为零、加速度最大；过平衡位置时位移为零、速度最大、加速度为零。加速度总与位移反向，且始终指向平衡位置。

### 3. 旋转矢量表示法

把简谐运动看作长度为 $A$ 的矢量以角速度 $\omega$ 绕原点匀速旋转，它在 $x$ 轴上的投影就是 $x=A\cos(\omega t+\varphi)$。该方法把相位关系直观化：相位差直接对应旋转矢量的夹角，用于简谐运动的合成，也是 $v$ 比 $x$ 超前 $\pi/2$、$a$ 比 $x$ 超前 $\pi$ 的几何解释。

### 4. 简谐运动的能量

$$E_k=\frac12mv^2=\frac12kA^2\sin^2(\omega t+\varphi),\qquad E_p=\frac12kx^2=\frac12kA^2\cos^2(\omega t+\varphi),$$

总机械能

$$E=E_k+E_p=\frac12kA^2=\frac12m\omega^2A^2=\text{常量},$$

与振幅平方成正比。动能和势能都以 $2\omega$ 为角频率周期变化，相互转化；一个周期内动能和势能各完成两次周期变化。

### 5. 弹簧振子与单摆

弹簧振子（无摩擦、弹簧质量忽略）的 $\omega=\sqrt{k/m}$，周期 $T=2\pi\sqrt{m/k}$。单摆在小角近似 $\sin\theta\approx\theta$（$\theta\lesssim5^\circ$）下

$$\ddot\theta=-\frac{g}{l}\theta,\qquad T=2\pi\sqrt{\frac{l}{g}},$$

周期与摆球质量、振幅无关（等时性），这是小角近似的推论；大角时周期变长、不再简谐。

### 6. 阻尼振动、受迫振动与共振

阻尼振动在恢复力和阻力共同作用下振幅随时间衰减，位移可写成 $x=A_0e^{-\beta t}\cos(\omega't+\varphi)$，$\beta$ 为阻尼系数，$\omega'=\sqrt{\omega_0^2-\beta^2}$（欠阻尼情形）。受迫振动在周期性驱动力 $F_0\cos\omega_d t$ 下，稳定后以驱动频率 $\omega_d$ 振动；当 $\omega_d$ 接近系统的固有频率 $\omega_0$ 时振幅最大，称为共振。阻尼越小共振峰越尖锐。机械共振既有危害（桥梁、机器振动）也可被利用（振动筛、共振腔）。

## 关键推导与直觉

**为什么简谐运动是匀速圆周运动的投影。** 若质点在半径为 $A$ 的圆上以角速度 $\omega$ 匀速运动，其 $x$ 坐标就是 $A\cos(\omega t+\varphi)$。投影点的加速度为 $-\omega^2x$，恰是简谐运动的方程。反之，满足 $a=-\omega^2x$ 的运动也必然具有这一形式——从微分方程角度，$x=A\cos(\omega t+\varphi)$ 正好是该方程的通解。旋转矢量使"相位"这一抽象量变成可画出的角度。

**能量为什么与 $A^2$ 成正比，且总能守恒。** 总能量 $E=\frac12kx^2+\frac12mv^2$ 对时间求导：

$$\frac{\mathrm dE}{\mathrm dt}=kx\frac{\mathrm dx}{\mathrm dt}+mv\frac{\mathrm dv}{\mathrm dt}=kvx+mv a=v(kx+ma)=v(kx-\omega^2mx)=0,$$

因为 $m\omega^2=k$。所以总能量在运动中守恒，数值由最大位移处 $v=0$ 得 $E=\frac12kA^2$。位移增大时势能增加、动能减少，二者互补。

**单摆周期为什么与质量无关。** 恢复力 $mg\sin\theta\approx mg\theta$，方程 $\ddot\theta=-\frac gl\theta$ 中的 $g/l$ 与质量无关；质量同时增大恢复力与惯性，二者抵消，因此周期只由摆长与重力加速度决定。

## 常见误区

- **误区：简谐运动的速度最大处加速度也最大。** → 正解：速度最大出现在平衡位置，此时位移为零、加速度为零；加速度最大在两端点而速度为零。
- **误区：振幅越大，简谐运动的周期越长。** → 正解：简谐运动的周期只由系统参数（$k,m$ 或 $l,g$）决定，与振幅无关（等时性）；只有大角单摆等非线性振动才会出现周期随振幅变化。
- **误区：相位就是"时间乘以角频率"。** → 正解：相位是 $\omega t+\varphi$，决定振动的状态；初相 $\varphi$ 由初始位移与速度共同确定，其符号尤其要由 $v_0$ 判断。
- **误区：阻尼振动的频率与无阻尼固有频率相同。** → 正解：欠阻尼时 $\omega'=\sqrt{\omega_0^2-\beta^2}<\omega_0$，阻尼使频率略降；大阻尼时甚至不发生振动。
- **误区：受迫振动的频率由系统固有频率决定。** → 正解：稳定受迫振动的频率等于驱动力频率，只有当驱动频率接近固有频率时才发生共振。

## 自查问题

1. 简谐运动的判据是什么？为什么 $a=-\omega^2x$ 就足以说明运动是简谐的？
2. 简谐运动中，位移、速度、加速度的最大值分别在什么位置取得？它们之间相位差是多少？
3. 简谐运动的总能量为什么与振幅平方成正比？动能与势能的周期是振动周期的多少？
4. 单摆的周期为什么与摆球质量无关？小角近似的条件是什么？
5. 受迫振动的频率由什么决定？共振发生的条件是什么？阻尼如何影响共振？

（答案与解析见对应习题：`physics/mechanics/oscillations#1` 等。）
