---
title: "Corriente Eléctrica"
slug: "corriente-electrica"
---

## **1. Corriente Eléctrica**
Cuando las cargas se mueven a través de un área $A$, definimos la **corriente eléctrica** como la rapidez con la que fluye la carga:

$$
I \equiv \frac{dQ}{dt}
$$

- Unidad: **ampere (A)**  
  $$
  1\,A = 1\,\frac{C}{s}
  $$

---

## **2. Modelo Microscópico de la Corriente**
Sea:
- $n$: densidad de portadores de carga  
- $q$: carga de cada portador  
- $A$: área transversal  
- $v_d$: velocidad de arrastre (promedio)

Durante un intervalo $\Delta t$:

$$
\Delta Q = n (A\,\Delta x) q
$$

Como $\Delta x = v_d \Delta t$:

$$
dQ = n\,A\,v_d\,q\,dt
$$

Entonces la corriente es:

$$
I = n\,q\,v_d\,A
$$

---

## **3. Densidad de Corriente y Ley de Ohm (forma microscópica)**
La **densidad de corriente** se define como:

$$
\vec{J} = \frac{I}{A} = n\,q\,\vec{v_d}
$$

En la mayoría de los materiales:

$$
\vec{J} = \sigma \vec{E}
$$

donde:
- $\sigma$: conductividad eléctrica

### **Derivación de la Ley de Ohm**
$$
\frac{I}{A} = \sigma\left( -\frac{dV}{dx} \right)
$$

Separando variables:

$$
I\,dx = -\sigma A\,dV
$$

Integrando:

$$
I\,l = -\sigma A (V_a - V_b)
$$

Entonces:

$$
I = \frac{\sigma A}{l}\,\Delta V
$$

Definiendo:

$$
R = \frac{l}{\sigma A}
$$

se recupera:

$$
\Delta V = RI
$$

---

## **4. Resistencia y Resistividad**
La resistencia de un conductor:

$$
R = \frac{l}{\sigma A}
$$

La **resistividad**:

$$
\rho = \frac{1}{\sigma}
$$

Entonces:

$$
R = \rho \frac{l}{A}
$$

- La resistividad depende:
  - del **material**
  - de la **temperatura**
- La resistencia depende además de la **geometría**.

---

## **5. Resistencia y Temperatura**
La resistividad varía aproximadamente de forma lineal con la temperatura:

$$
\rho = \rho_0 [1 + \alpha (T - T_0)]
$$

De manera equivalente para la resistencia:

$$
R = R_0 [1 + \alpha (T - T_0)]
$$

donde:
- $\alpha$: coeficiente de variación de la resistividad con la temperatura  
  Unidades: $(^\circ C)^{-1}$
