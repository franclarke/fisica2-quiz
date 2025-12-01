---
title: "Leyes de Kirchhoff y Circuitos RC"
slug: "leyes-de-kirchhoff-y-circuitos-rc"
---

## 1. Leyes de Kirchhoff

### **Ley de la unión (o del nodo)**
En cualquier nodo de un circuito, la suma algebraica de las corrientes que llegan y salen debe ser igual a cero:

$$
\sum_{\text{nodo}} I = 0
$$

*(Consecuencia de la conservación de la carga)*

### **Ley de la espira (o de la malla)**
La suma de todas las diferencias de potencial alrededor de cualquier lazo cerrado es igual a cero:

$$
\sum_{\text{circuito\ cerrado}} \Delta V = 0
$$

*(Consecuencia de la conservación de la energía)*

---

## 2. Circuitos RC – Carga de un capacitor

Al analizar el circuito durante la **carga**, la ecuación fundamental es:

$$
\varepsilon - \frac{q}{C} - iR = 0
$$

La carga del capacitor en función del tiempo es:

$$
q(t) = C\varepsilon\left( 1 - e^{-t/RC} \right) = Q_{\text{max}} \left(1 - e^{-t/RC}\right)
$$

---

## 3. Circuitos RC – Corriente durante la carga

Dado que $ i = \frac{dq}{dt} $:

$$
i(t) = \frac{\varepsilon}{R} e^{-t/RC}
$$

Se define la **constante de tiempo**:

$$
\tau = RC
$$

Interpretación:  
En un tiempo $ \tau $, el capacitor alcanza el **63.2%** de su carga máxima.

---

## 4. Circuitos RC – Descarga de un capacitor

Ecuación básica para la descarga:

$$
-\frac{q}{C} - iR = 0
$$

La carga del capacitor en descarga es:

$$
q(t) = Q_i e^{-t/RC}
$$

La corriente durante la descarga:

$$
i(t) = -\frac{Q_i}{RC} e^{-t/RC}
$$
