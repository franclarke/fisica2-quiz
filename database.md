# Clase 7 — Corriente Eléctrica
*(Fuente: Clase 7 - Corriente Eléctrica.pdf)*  
:contentReference[oaicite:0]{index=0}

---

## **1. Corriente Eléctrica**
Cuando las cargas se mueven a través de un área \(A\), definimos la **corriente eléctrica** como la rapidez con la que fluye la carga:

\[
I \equiv \frac{dQ}{dt}
\]

- Unidad: **ampere (A)**  
  \[
  1\,A = 1\,\frac{C}{s}
  \]

---

## **2. Modelo Microscópico de la Corriente**
Sea:
- \(n\): densidad de portadores de carga  
- \(q\): carga de cada portador  
- \(A\): área transversal  
- \(v_d\): velocidad de arrastre (promedio)

Durante un intervalo \(\Delta t\):

\[
\Delta Q = n (A\,\Delta x) q
\]

Como \(\Delta x = v_d \Delta t\):

\[
dQ = n\,A\,v_d\,q\,dt
\]

Entonces la corriente es:

\[
I = n\,q\,v_d\,A
\]

---

## **3. Densidad de Corriente y Ley de Ohm (forma microscópica)**
La **densidad de corriente** se define como:

\[
\vec{J} = \frac{I}{A} = n\,q\,\vec{v_d}
\]

En la mayoría de los materiales:

\[
\vec{J} = \sigma \vec{E}
\]

donde:
- \(\sigma\): conductividad eléctrica

### **Derivación de la Ley de Ohm**
\[
\frac{I}{A} = \sigma\left( -\frac{dV}{dx} \right)
\]

Separando variables:

\[
I\,dx = -\sigma A\,dV
\]

Integrando:

\[
I\,l = -\sigma A (V_a - V_b)
\]

Entonces:

\[
I = \frac{\sigma A}{l}\,\Delta V
\]

Definiendo:

\[
R = \frac{l}{\sigma A}
\]

se recupera:

\[
\Delta V = RI
\]

---

## **4. Resistencia y Resistividad**
La resistencia de un conductor:

\[
R = \frac{l}{\sigma A}
\]

La **resistividad**:

\[
\rho = \frac{1}{\sigma}
\]

Entonces:

\[
R = \rho \frac{l}{A}
\]

- La resistividad depende:
  - del **material**
  - de la **temperatura**
- La resistencia depende además de la **geometría**.

---

## **5. Resistencia y Temperatura**
La resistividad varía aproximadamente de forma lineal con la temperatura:

\[
\rho = \rho_0 [1 + \alpha (T - T_0)]
\]

De manera equivalente para la resistencia:

\[
R = R_0 [1 + \alpha (T - T_0)]
\]

donde:
- \(\alpha\): coeficiente de variación de la resistividad con la temperatura  
  Unidades: \((^\circ C)^{-1}\)

### **Descripción del gráfico (página 5)**
En la diapositiva se observan dos gráficos:

1. **Resistividad vs Temperatura (ρ vs T):**  
   - Una recta con pendiente positiva.  
   - Pasa por \(\rho_0\) en \(T_0\).  
   - Muestra cómo aumenta linealmente con \(T\).

2. **Resistencia vs Temperatura (R vs T):**  
   - Misma forma que el gráfico de la resistividad.  
   - Indica proporcionalidad directa entre \(R\) y \(T\) para materiales conductores típicos.

Además, aparece una **tabla de resistividades** a \(20^\circ C\) y coeficientes \(\alpha\) para diferentes materiales, incluyendo plata, cobre, oro, aluminio, tungsteno, hierro, plomo, mercurio, grafito, germanio y silicio.

---

```markdown

# Clase 8 – Circuitos Eléctricos
:contentReference[oaicite:0]{index=0}

---

## 1. Circuito Eléctrico

En un circuito real, una batería con resistencia interna \( r \) y un resistor externo \( R \) cumple:

\[
\varepsilon = I R + I r
\]

donde:
- \( \varepsilon \): **fuerza electromotriz (fem)**  
- \( r \): resistencia interna  
- \( R \): resistencia externa  
- \( I \): corriente

Diferencia de potencial entre los bornes:

\[
\Delta V = \varepsilon - I r
\]

Corriente en el circuito:

\[
I = \frac{\varepsilon}{R + r}
\]

**Descripción del gráfico (pág. 1):**  
Se muestra:
- Una batería, interruptor y foco indicando el flujo de electrones.  
- Un esquema eléctrico donde se observa cómo la fem se reparte entre la caída en \(R\) e \(r\).  
- Un gráfico \(V\) vs. \(I\) donde la recta cae por la presencia de \(r\), mostrando que a mayor corriente, menor es el voltaje en bornes.

---

## 2. Potencia Eléctrica

Para un portador de carga \(q\):

\[
W = q\,\Delta V
\]

Derivando en el tiempo:

\[
P = \frac{dW}{dt} = \frac{dq}{dt}\Delta V = I \Delta V
\]

Por lo tanto, la **potencia eléctrica** es:

\[
P = I \Delta V
\]

### Ley de Joule
Potencia disipada en un resistor:

\[
P = I^2 R
\]

---

## 3. Resistores en Serie

Tres o más resistores conectados en **serie** tienen resistencia equivalente:

\[
R_{\text{eq}} = R_1 + R_2 + R_3 + \dots
\]

**Descripción del gráfico (pág. 3):**  
- Se muestra un circuito lineal donde la corriente es la misma en todos los resistores.  
- El diagrama indica que las caídas de tensión se suman.  
- Debajo se muestra el circuito simplificado con \(R_{\text{eq}}\).

---

## 4. Resistores en Paralelo

Tres o más resistores en **paralelo** tienen resistencia equivalente:

\[
\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \dots
\]

**Descripción del gráfico (pág. 4):**  
- Se muestran ramas paralelas con corrientes distintas \(I_1\) e \(I_2\).  
- El voltaje entre nodos es el mismo para todas las ramas.  
- Se incluye un diagrama donde los resistores paralelos se reemplazan por un único \(R_{\text{eq}}\).

---

# Clase 9 – Leyes de Kirchhoff y Circuitos RC
:contentReference[oaicite:0]{index=0}

---

## 1. Leyes de Kirchhoff

### **Ley de la unión (o del nodo)**
En cualquier nodo de un circuito, la suma algebraica de las corrientes que llegan y salen debe ser igual a cero:

\[
\sum_{\text{nodo}} I = 0
\]

### **Ley de la espira (o de la malla)**
La suma de todas las diferencias de potencial alrededor de cualquier lazo cerrado es igual a cero:

\[
\sum_{\text{circuito\ cerrado}} \Delta V = 0
\]

---

## 2. Circuitos RC – Carga de un capacitor

Al analizar el circuito durante la **carga**, la ecuación fundamental es:

\[
\varepsilon - \frac{q}{C} - iR = 0
\]

Sustituyendo \( i = \frac{dq}{dt} \):

\[
\frac{dq}{dt} = \frac{\varepsilon}{R} - \frac{q}{RC}
\]

Reordenando:

\[
\frac{dq}{q - C\varepsilon} = -\frac{dt}{RC}
\]

Integrando desde \(0 \to t\):

\[
\ln\left( \frac{q - C\varepsilon}{-C\varepsilon} \right)
= -\frac{t}{RC}
\]

Finalmente, la carga del capacitor es:

\[
q(t) = C\varepsilon\left( 1 - e^{-t/RC} \right)
\]

También puede escribirse como:

\[
q(t) = Q_{\text{max}} \left(1 - e^{-t/RC}\right)
\]

---

## 3. Circuitos RC – Corriente durante la carga

Dado que \( i = \frac{dq}{dt} \):

\[
i(t) = \frac{\varepsilon}{R} e^{-t/RC}
\]

Se define la **constante de tiempo**:

\[
\tau = RC
\]

Interpretación:  
En un tiempo \( \tau \), el capacitor alcanza el **63.2%** de su carga máxima.

### **Descripción del gráfico (pág. 3):**
- Se muestra la curva de **carga del capacitor**, comenzando en 0 y acercándose asintóticamente a \(C\varepsilon\).
- La corriente comienza en \(\varepsilon/R\) y decae exponencialmente.  
- Se marcan valores significativos:  
  - \(0.632\,Q_{\max}\) a \(t = \tau\)  
  - El capacitor se carga al **86.5%** en \(2\tau\), **95%** en \(3\tau\), etc.

---

## 4. Circuitos RC – Descarga de un capacitor

Ecuación básica para la descarga:

\[
-\frac{q}{C} - iR = 0
\]

Usando \( i = \frac{dq}{dt} \):

\[
\frac{dq}{q} = -\frac{dt}{RC}
\]

Integrando desde \(q = Q_i\) (carga inicial):

\[
\ln\left( \frac{q}{Q_i} \right) = -\frac{t}{RC}
\]

La carga del capacitor en descarga es:

\[
q(t) = Q_i e^{-t/RC}
\]

La corriente durante la descarga:

\[
i(t) = -\frac{Q_i}{RC} e^{-t/RC}
\]

---

```markdown

# Clase 10 – Magnetismo
:contentReference[oaicite:0]{index=0}

---

## 1. Introducción al Magnetismo
Los chinos ya utilizaban la brújula alrededor del año 1200, aunque se cree que puede haber surgido en Arabia o India.

**Descripción del gráfico (pág. 1–2):**  
- Se ven líneas de campo magnético saliendo del polo norte y entrando al polo sur de un imán.  
- A la derecha, un esquema de la Tierra mostrando que sus polos magnéticos no coinciden con los polos geográficos (hay ≈11° de diferencia).

---

## 2. Campo Magnético Terrestre
- William Gilbert (siglo XVI) describió que la Tierra se comporta como un imán.  
- El campo magnético terrestre **no está alineado** con los polos geográficos.  
- La orientación del campo se ha **invertido unas 183 veces**; la última hace 780 000 años.  
- Los polos magnéticos se desplazan entre **50 y 60 km por año**.  
- Su origen podría deberse a **corrientes convectivas de iones y electrones** en el núcleo terrestre; la rotación del planeta también influiría.

---

## 3. Fuerza Magnética
**Experimento:** Una corriente \(I\) experimenta una fuerza al estar en presencia de un campo magnético.

**Fuerza magnética sobre una partícula cargada:**

\[
\vec{F}_B = q\,\vec{v} \times \vec{B}
\]

- Aplica la **regla de la mano derecha**.  
- El producto vectorial \(\vec{a} \times \vec{b}\) genera un vector **perpendicular** al plano que contiene a ambos.

**Descripción del gráfico (pág. 4):**  
Se observa cómo un conductor con corriente dentro de un imán recibe una fuerza lateral dependiendo del sentido de la corriente y de \( \vec{B} \).

---

## 4. Movimiento de una Partícula Cargada en un Campo Magnético Uniforme
Partimos de:

\[
\sum \vec{F} = m\vec{a}, \qquad \vec{F}_B = q\,\vec{v} \times \vec{B}
\]

Para \( \vec{v} \perp \vec{B} \):

\[
|\vec{F}_B| = q\,v\,B
\]

Si el movimiento es circular:

\[
q\,v\,B = m \frac{v^2}{r}
\]

Entonces:

\[
r = \frac{m v}{q B}
\]

**Frecuencia angular ciclotrón:**

\[
\omega = \frac{v}{r} = \frac{qB}{m}
\]

---

## 5. Trayectoria Helicoidal cuando \( \vec{v} \) NO es perpendicular a \( \vec{B} \)

La partícula avanza con una componente de velocidad paralela a \( \vec{B} \), generando un movimiento helicoidal.

### Trabajo realizado por la fuerza magnética

\[
W = \int_A^B \vec{F}_B \cdot d\vec{l}
\]

Dado que:

\[
\vec{F}_B = q (\vec{v} \times \vec{B}), \qquad d\vec{l} = \vec{v} dt
\]

Entonces:

\[
W = \int (q\,\vec{v} \times \vec{B}) \cdot \vec{v}\, dt = 0
\]

La fuerza magnética **no realiza trabajo**, pues es siempre perpendicular a la velocidad.

---

## 6. Cinturón de Van Allen

**Descripción del gráfico (pág. 8):**
- A la izquierda se observa un esquema del campo magnético terrestre atrapando partículas cargadas en zonas toroidales alrededor del planeta.  
- A la derecha una imagen de auroras, que ocurren cuando esas partículas interactúan con la atmósfera.

---

## 7. Selector de Velocidad

La fuerza total sobre una partícula es la **fuerza de Lorentz**:

\[
\vec{F} = q\vec{E} + q\,\vec{v} \times \vec{B}
\]

Para un selector de velocidades:

\[
v = \frac{E}{B}
\]

(de modo que las fuerzas eléctrica y magnética se cancelan para esa velocidad).

---

## 8. Espectrómetro de Masas (Bainbridge)

\[
r = \frac{m v}{q B_0}
\]

Entonces:

\[
\frac{m}{q} = \frac{r B_0}{v}
\]

Si el ion es acelerado por un selector \(v = E/B\):

\[
\frac{m}{q} = r B_0 \frac{B}{E}
\]

---

## 9. Ciclotrón

Acelerador de partículas basado en campos magnéticos y eléctricos.

Velocidad final:

\[
v_f = \frac{q B R}{m}
\]

Energía cinética:

\[
\frac{1}{2} m v^2 = \frac{q^2 B^2 R^2}{2m}
\]

Inventado por Lawrence y Livingston (1934).

---

# Clase 11 – Fuerza Magnética y Momento de Torsión  
:contentReference[oaicite:0]{index=0}

---

## 1. Fuerza Magnética sobre una Corriente

### Fuerza sobre una carga puntual
\[
\vec{F}_B = q\,\vec{v} \times \vec{B}
\]

### Fuerza total en un conductor
En un conductor de longitud \(L\), sección \(A\) y con densidad de portadores \(n\):

\[
d\vec{F}_B = n(q\,\vec{v} \times \vec{B})\, A\, d\vec{L}
\]

Usando que la corriente es \( I = nqvA \):

\[
d\vec{F}_B = I\, (d\vec{L} \times \vec{B})
\]

---

## 2. Fuerza Magnética sobre una Corriente Arbitraria

Para cualquier tramo conductor \(d\vec{l}\):

\[
d\vec{F}_B = I\, (d\vec{l} \times \vec{B})
\]

La fuerza total:

\[
\vec{F}_B = \int_a^b I\, (d\vec{l} \times \vec{B})
\]

---

## 3. Momento de Torsión sobre una Espira en un Campo Magnético Uniforme

Consideramos una espira rectangular de lados \(a\) y \(b\), con corriente \(I\):

- Sobre los lados paralelos al campo magnético, la fuerza es nula:  
  \[
  \vec{F}_1 = \vec{F}_3 = 0
  \]

- Sobre los otros dos lados:  
  \[
  \vec{F}_2 = I\,a\,B\,\hat{k}
  \]
  \[
  \vec{F}_4 = I\,a\,B\,(-\hat{k})
  \]

El momento de torsión:

\[
\vec{\tau} = \vec{r}_2 \times \vec{F}_2 + \vec{r}_4 \times \vec{F}_4
\]

Con:

\[
\vec{r}_2 = \frac{b}{2}(-\hat{\imath}),\quad 
\vec{r}_4 = \frac{b}{2}(\hat{\imath})
\]

Finalmente:

\[
\vec{\tau} = (I\,B\,ab)\,\hat{\jmath}
\]

Como \(A = ab\):

\[
\vec{\tau} = (I\,B\,A)\,\hat{\jmath}
\]

---

## 4. Momento Dipolar Magnético

Se define:

\[
\vec{\mu} \equiv I\vec{A}
\]

Entonces el torque puede escribirse como:

\[
\vec{\tau} = \vec{\mu} \times \vec{B}
\]

---

## **Descripción del gráfico (pág. 5)**

- Una espira rectangular con corriente en un campo magnético uniforme.  
- Se muestran las fuerzas en cada lado y el vector momento dipolar magnético \( \vec{\mu} \).  
- Se visualiza cómo la espira experimenta un torque que intenta alinear \( \vec{\mu} \) con \( \vec{B} \).  

---

# Clase 12 – Efecto Hall y Ley de Biot–Savart  
:contentReference[oaicite:0]{index=0}

---

## 1. Efecto Hall

Los portadores de carga que se mueven en un material conductor son **desviados** debido a la fuerza magnética cuando están en presencia de un campo \( \vec{B} \).  
Este fenómeno fue descubierto por **Edwin Hall en 1879** y se conoce como **efecto Hall**.

**Descripción del gráfico (pág. 1):**  
Se muestra una lámina conductora por la cual circula una corriente. El campo magnético desvía las cargas hacia un lado, generando una diferencia de potencial transversal: el **voltaje Hall**.

---

## 2. Voltaje Hall

La desviación produce un campo eléctrico Hall:

\[
\Delta V_H \rightarrow E_H
\]

En equilibrio (cuando \( t \to \infty \)):

\[
|F_B| = |F_E|
\]

\[
q v B = q E_H
\]

\[
E_H = v B
\]

Si la muestra tiene espesor \(d\):

\[
\Delta V_H = E_H\,d = v B d
\]

La velocidad de deriva de los portadores es:

\[
v = \frac{I}{n q A}
\]

Entonces:

\[
\Delta V_H = \frac{I}{n q A} B d
\]

Como \(A = d\,t\) (siendo \(t\) el ancho de la lámina):

\[
\Delta V_H = \frac{I}{n q t} B
\]

Invirtiendo:

\[
B = \frac{n q t}{I} \Delta V_H
\]

### Coeficiente de Hall

\[
R_H = \frac{1}{n q}
\]

---

## 3. Fuentes de Campos Magnéticos

- **1819 – Oersted** descubre que una corriente eléctrica desvía la aguja de una brújula.
- **1820 – Faraday y Henry** muestran que:
  - Un imán en movimiento cerca de un circuito induce corriente.
  - Una corriente variable en un circuito genera corriente en otro cercano.
- Estas observaciones llevan a comprender que:
  - Un **campo magnético cambiante** genera un **campo eléctrico**.
  - Un **campo eléctrico cambiante** genera un **campo magnético** (Maxwell).
- **Conclusión:**  
  La **fuente del campo magnético** es una **carga eléctrica en movimiento**.

---

## 4. Ley de Biot–Savart

Biot y Savart realizaron experimentos para cuantificar la fuerza entre una corriente eléctrica y un imán, obteniendo la expresión del campo magnético creado por un elemento de corriente.

**Descripción del gráfico (pág. 4):**  
Se ve un montaje experimental clásico con cables y una aguja magnética, mostrando cómo se midió el efecto de la corriente sobre el imán.

### Expresión general

\[
d\vec{B} = \frac{\mu_0}{4\pi} \, I \, \frac{ d\vec{l} \times (\vec{r} - \vec{r}' ) }{ |\vec{r} - \vec{r}'|^3 }
\]

Donde:

- \( \mu_0 = 4\pi \times 10^{-7}\ \text{T·m/A} \): permeabilidad magnética del vacío.  
- \( \vec{r} \): punto donde se quiere calcular el campo.  
- \( \vec{r}' \): posición del elemento de corriente.  
- \( d\vec{l} \): elemento de longitud del conductor.

---

# Clase 13 – Ley de Ampère  
:contentReference[oaicite:0]{index=0}

---

## 1. Introducción
Las limaduras de hierro se alinean con las **líneas de campo magnético** producidas por la corriente eléctrica que circula en un solenoide.

**Descripción del gráfico (pág. 1):**  
A la derecha se observa un solenoide con limaduras de hierro mostrando las líneas de campo alrededor de la bobina. A la izquierda, un retrato de André-Marie Ampère.

---

## 2. Fuerza Magnética entre Conductores con Corriente

Dos conductores paralelos por los que circulan corrientes ejercen **fuerzas magnéticas** entre sí:  
- Corrientes en el **mismo sentido** → atracción.  
- Corrientes en **sentidos opuestos** → repulsión.

**Descripción del gráfico (pág. 2):**  
Se muestran dos cables paralelos conectados a una batería y la desviación que producen debido a las fuerzas magnéticas.

---

## 3. Divergencia y Rotor del Campo Magnético

### Divergencia de \( \vec{B} \)

Partimos de la expresión general del campo magnético generado por corrientes:

\[
\vec{B} = \frac{\mu_0}{4\pi} \int \frac{\vec{J} \times (\vec{r} - \vec{r}')}{|\vec{r} - \vec{r}'|^3}\, dV'
\]

Al calcular:

\[
\nabla \cdot \vec{B} = 0
\]

Aplicando el **Teorema de la Divergencia**:

\[
\int \nabla \cdot \vec{B}\, dV = \oint \vec{B}\cdot d\vec{S} = 0
\]

Esto implica que **no existen monopolos magnéticos**.

---

### Rotor de \( \vec{B} \)

\[
\nabla \times \vec{B} = \mu_0 \vec{J} \quad \text{(para corrientes estacionarias)}
\]

Aplicando el **Teorema de Stokes**:

\[
\int (\nabla \times \vec{B}) \cdot d\vec{S} = 
\oint \vec{B} \cdot d\vec{l} =
\mu_0 \int \vec{J} \cdot d\vec{S}
\]

Por lo tanto:

\[
\oint \vec{B} \cdot d\vec{l} = \mu_0 I_{\text{enc}}
\]

Esta es la **Ley de Ampère**.

---

## 4. Ejemplo de Aplicación de la Ley de Ampère

Del resultado de Biot–Savart para un conductor recto largo:

\[
\vec{B}(r) = \frac{\mu_0 I}{2\pi r} \, \hat{\varphi}
\]

Usamos la trayectoria circular donde \( \vec{B} \parallel d\vec{l} \):

\[
d\vec{l} = r\, d\varphi
\]

\[
\oint \vec{B} \cdot d\vec{l}
= \oint B\, dl
= \oint \frac{\mu_0 I}{2\pi r} r\, d\varphi
\]

\[
\oint \vec{B} \cdot d\vec{l} = \mu_0 I
\]

**Conclusión:**  
La integral de línea del campo magnético alrededor de cualquier trayectoria cerrada es:

\[
\oint \vec{B} \cdot d\vec{l} = \mu_0 I_{\text{enc}}
\]

---

## 5. Ley de Gauss para el Magnetismo

\[
\Phi_B \equiv \int \vec{B} \cdot d\vec{S}
\]

Para cualquier superficie cerrada:

\[
\oint \vec{B} \cdot d\vec{S} = 0
\]

Interpretación:  
El flujo magnético neto es siempre cero → **no existen monopolos magnéticos**.

---

# Clase 14 – Ley de Inducción de Faraday  
:contentReference[oaicite:0]{index=0}

---

## 1. Introducción a la Inducción Electromagnética

La **Ley de Inducción de Faraday** describe cómo un **campo magnético variable** puede generar una **fuerza electromotriz (fem)** en un circuito.

**Descripción del gráfico (pág. 1):**  
- A la izquierda: retrato de Michael Faraday.  
- A la derecha: dos bobinas enfrentadas; al variar la corriente en la bobina primaria, el galvanómetro conectado a la bobina secundaria registra una corriente inducida.

---

## 2. Inducción entre Bobinas

Cuando se cierra el interruptor en la bobina primaria:

- El campo magnético en el núcleo de hierro cambia.  
- Ese cambio atraviesa la bobina secundaria.  
- El amperímetro en la bobina secundaria registra una fem **momentánea**.

**Descripción del gráfico (pág. 2):**  
Se observa una batería conectada a una bobina primaria y, mediante un núcleo de hierro, el flujo magnético enlaza la bobina secundaria. Una variación en el circuito primario induce corriente en el secundario.

---

## 3. Flujo Magnético

\[
\Phi_B \equiv \int \vec{B} \cdot d\vec{S}
\]

Unidades:

\[
1\ \text{Wb} = 1\ \text{T·m}^2
\]

---

## 4. Fuerza Electromotriz (fem)

La fem se define como:

\[
\varepsilon = \int \vec{f}\, \cdot d\vec{l}
\]

donde la fuerza por unidad de carga es:

\[
\vec{f} = \vec{E} + \vec{f}\,' 
\]

La fem representa la **energía por unidad de carga** que una fuente (batería, generador, etc.) transfiere a las cargas para moverlas a través de un circuito.

En ausencia de fuentes adicionales:

\[
\varepsilon = \int \vec{E} \cdot d\vec{l}
\]

---

## 5. Ley de Inducción de Faraday (Ley del Flujo)

\[
\varepsilon = -\frac{d\Phi_B}{dt}
\]

En forma integral:

\[
\oint \vec{E} \cdot d\vec{l}
= -\frac{d}{dt}\int \vec{B} \cdot d\vec{S}
\]

Usando el teorema de Stokes:

\[
\int_{S_0} (\nabla \times \vec{E}) \cdot d\vec{S}
= - \int_{S_0} \frac{\partial \vec{B}}{\partial t} \cdot d\vec{S}
\]

---

## 6. Ley de Faraday–Lenz (Forma Diferencial)

\[
\nabla \times \vec{E} = -\frac{\partial \vec{B}}{\partial t}
\]

La dirección de la corriente inducida **se opone al cambio** del flujo magnético que la genera (regla de Lenz).

---

## **Descripción del gráfico final (pág. 4):**

Tres figuras muestran una espira que se mueve hacia adentro o afuera de un campo magnético:

- (a) La espira está fuera del campo: no hay fem.  
- (b) La espira está entrando: el flujo cambia → aparece fem inducida.  
- (c) La espira está completamente dentro del campo: el flujo es constante → no hay fem.

Debajo se muestran las dos formas de la ley:

- **Ley de Flujo:**  
  \[
  \varepsilon = -\frac{d\Phi_B}{dt}
  \]

- **Ley de Faraday-Lenz:**  
  \[
  \nabla \times \vec{E} = -\frac{\partial \vec{B}}{\partial t}
  \]

---

# Clase 16 – Ecuaciones de Maxwell  
:contentReference[oaicite:0]{index=0}

---

## 1. Ecuaciones de Maxwell (versión inicial sin término de Maxwell)

### Forma diferencial
\[
\begin{aligned}
\nabla \cdot \vec{E} &= \frac{\rho}{\varepsilon_0} \quad &&\text{(Ley de Gauss)} \\
\nabla \cdot \vec{B} &= 0 \quad &&\text{(No hay monopolos magnéticos)}\\
\nabla \times \vec{E} &= -\frac{\partial \vec{B}}{\partial t} \quad &&\text{(Ley de Faraday)}\\
\nabla \times \vec{B} &= \mu_0 \vec{J} \quad &&\text{(Ley de Ampère clásica)}
\end{aligned}
\]

### Forma integral
\[
\oint \vec{E}\cdot d\vec{s} = \frac{Q_{\text{enc}}}{\varepsilon_0}
\]
\[
\oint \vec{B}\cdot d\vec{s} = 0
\]
\[
\oint \vec{E}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}
\]
\[
\oint \vec{B}\cdot d\vec{l} = \mu_0 I
\]

---

## 2. El problema de Ampère (corrientes no estacionarias)

Sabemos que matemáticamente:

\[
\nabla \cdot (\nabla \times \vec{f}) = 0 \quad \text{(siempre)}
\]

Entonces:

- \(\nabla \cdot (\nabla \times \vec{E}) = -\frac{\partial (\nabla\cdot\vec{B})}{\partial t} = 0\)  
  ✔ compatible (no hay monopolos magnéticos)

- \(\nabla \cdot (\nabla \times \vec{B}) = \mu_0 \nabla\cdot \vec{J}\)  
  ✗ solo se cumple si \(\nabla\cdot\vec{J} = 0\), es decir **corrientes estacionarias**.

**Pregunta clave:** ¿qué ocurre cuando las corrientes *no* son estacionarias?

---

## 3. La paradoja del capacitor (superficies S1 y S2)

Cuando un capacitor está siendo cargado:

- Sobre la superficie \(S_1\):  
  \[
  \mu_0 \int_{S_1}\vec{J}\cdot d\vec{S} = \mu_0 I
  \quad \Rightarrow \quad 
  \oint_C \vec{B}\cdot d\vec{l} = \mu_0 I
  \]

- Sobre la superficie \(S_2\) (entre placas del capacitor):  
  \[
  \mu_0 \int_{S_2}\vec{J}\cdot d\vec{S} = 0
  \quad \Rightarrow \quad 
  \oint_C \vec{B}\cdot d\vec{l} = 0
  \]

Paradoja: **dos resultados distintos para la misma curva \(C\)**.

---

## 4. La corrección de Maxwell: Corriente de desplazamiento

Partimos de:

1. Ley de Ampère clásica:  
   \[
   \nabla \times \vec{B} = \mu_0 \vec{J}
   \]

2. Ecuación de continuidad:  
   \[
   \nabla \cdot \vec{J} + \frac{\partial \rho}{\partial t} = 0
   \]

3. Ley de Gauss:  
   \[
   \rho = \varepsilon_0 \nabla\cdot \vec{E}
   \]

Sustituyendo:

\[
\nabla\cdot\left(\vec{J} + \varepsilon_0 \frac{\partial \vec{E}}{\partial t}\right) = 0
\]

Redefiniendo Ampère:

\[
\nabla \times \vec{B}
= \mu_0\left(\vec{J} + \varepsilon_0 \frac{\partial \vec{E}}{\partial t}\right)
\]

La nueva cantidad:

\[
\varepsilon_0 \frac{\partial \vec{E}}{\partial t}
\]

se llama **corriente de desplazamiento**.

---

## 5. Ampère–Maxwell en forma integral

\[
\oint \vec{B}\cdot d\vec{l}
= \mu_0 I + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}
\]

Donde:

\[
\Phi_E = \int \vec{E}\cdot d\vec{S}
\]

Si \(E\) no cambia en el tiempo, la ecuación vuelve a la versión magnetostática.

---

## 6. Consecuencia física: simetría entre electricidad y magnetismo

El término agregado por Maxwell implica:

- Un **campo magnético variable** genera un **campo eléctrico** (Faraday).
- Un **campo eléctrico variable** genera un **campo magnético** (Maxwell).

Este término fue verificado experimentalmente por Hertz (ondas electromagnéticas).

---

## 7. Ecuaciones de Maxwell completas

### Forma diferencial
\[
\begin{aligned}
\nabla \cdot \vec{E} &= \frac{\rho}{\varepsilon_0} \\
\nabla \cdot \vec{B} &= 0 \\
\nabla \times \vec{E} &= -\frac{\partial \vec{B}}{\partial t} \\
\nabla \times \vec{B} &= \mu_0\vec{J} + \mu_0\varepsilon_0 \frac{\partial \vec{E}}{\partial t}
\end{aligned}
\]

### Fuerza de Lorentz
\[
\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})
\]

Con estas ecuaciones queda descrita completamente la **electrodinámica clásica**.

---

## 8. Ecuaciones de Maxwell en el vacío

En ausencia de cargas y corrientes:

\[
\begin{aligned}
\nabla \cdot \vec{E} &= 0 \\
\nabla \cdot \vec{B} &= 0 \\
\nabla \times \vec{E} &= -\frac{\partial \vec{B}}{\partial t} \\
\nabla \times \vec{B} &= \mu_0\varepsilon_0 \frac{\partial \vec{E}}{\partial t}
\end{aligned}
\]

Aplicando rotacional nuevamente:

\[
\nabla^2 \vec{E} = \mu_0\varepsilon_0 \frac{\partial^2 \vec{E}}{\partial t^2}
\]
\[
\nabla^2 \vec{B} = \mu_0\varepsilon_0 \frac{\partial^2 \vec{B}}{\partial t^2}
\]

Son ecuaciones de **ondas electromagnéticas**.

Velocidad de propagación:

\[
v = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = c
\]

De donde aparece naturalmente:

\[
c = 299\,792\,458\ \text{m/s}
\]

---

## 9. Ondas electromagnéticas planas

Soluciones tipo:

\[
\vec{E}(x,t) = \vec{E}_0 e^{i(kx - \omega t)}
\qquad
\vec{B}(x,t) = \vec{B}_0 e^{i(kx - \omega t)}
\]

Con:

\[
v = \frac{\omega}{k} = \lambda f = c
\]

Condiciones:

- \(\vec{E} \perp \vec{B}\)
- \(\vec{E} \perp\) dirección de propagación
- \(\vec{B} \perp\) dirección de propagación

---

## 10. Energía en ondas electromagnéticas

### Vector de Poynting

\[
\vec{S} = \frac{1}{\mu_0} \vec{E} \times \vec{B}
\]

Unidades:

\[
[\vec{S}] = \frac{W}{m^2}
\]

### Radiación electromagnética  
Método de transferencia de energía a través de la frontera de un sistema.

**Descripción del gráfico (pág. final):**  
Se muestra el espectro electromagnético: radio, microondas, infrarrojo, visible, ultravioleta, rayos X y gamma; indicando longitudes de onda, frecuencias y penetración en la atmósfera.  

---

# Clase 17 – Temperatura y Equilibrio Térmico  
:contentReference[oaicite:0]{index=0}

---

## 1. Termodinámica

La **termodinámica** estudia la relación entre calor, trabajo y otras formas de energía, enfocándose en cómo la energía se transforma y transfiere a nivel **macroscópico**.

---

## 2. Temperatura

El concepto nace de percepciones cualitativas como *caliente* y *frío*.  
Muchas propiedades medibles dependen de la temperatura, por ejemplo:

- longitud de una varilla metálica  
- presión del vapor en una caldera  
- resistencia eléctrica de un alambre  
- color brillante de objetos muy calientes

---

## 3. Equilibrio Térmico

**Ley Cero de la Termodinámica:**

> Si un sistema \(C\) está en equilibrio térmico con \(A\) y también con \(B\), entonces \(A\) y \(B\) están en equilibrio térmico entre sí.

**Descripción del gráfico (pág. 3):**  
Dos configuraciones muestran sistemas A, B y C en contacto térmico mediante conductores y aislantes, evidenciando la ley cero.

---

## 4. Definición operacional de temperatura

Dos sistemas están en **equilibrio térmico** si y solo si tienen la **misma temperatura**.  
Esto permite definir la temperatura como la propiedad que determina si un objeto está en equilibrio con otros.

La temperatura es una **magnitud escalar** que expresa el grado de frío o calor.

---

## 5. Escalas de Temperatura y Termómetros

Se necesita una **escala de temperatura**.  
Los **termómetros** funcionan midiendo alguna propiedad física que cambia con T.

**Descripción del gráfico (pág. 5):**
- (a) Termómetro de líquido: altura del líquido → temperatura.  
- (b) Termómetro de gas: presión del gas → temperatura.

---

## 6. Más tipos de termómetros

**Descripción del gráfico (pág. 6):**
- Termómetro bimetálico (dos metales que se curvan distinto).  
- Termopares (unión caliente/fría → voltaje).  
- Termómetro infrarrojo.  
- Termómetro analógico con bimetal en espiral.

---

## 7. Escalas Celsius y Fahrenheit

### Celsius  
- 0 °C → congelación del agua  
- 100 °C → ebullición  
- 100 intervalos → grados Celsius

### Fahrenheit  
- 32 °F → congelación  
- 212 °F → ebullición  
- 180 intervalos

Conversión:

\[
T_C = \frac{5}{9}(T_F - 32)
\]

---

## 8. Termómetros de Gas y Escala Kelvin

Relación entre presión y temperatura:

\[
P = P_0 + \rho g h
\]

Para distintos ensayos, la presión extrapolada se anula a:

\[
T = -273.15^\circ C
\]

El **cero absoluto**.

**Descripción del gráfico (pág. 8–10):**  
Las curvas de presión vs. temperatura se cortan en el mismo punto: \(-273.15^\circ C\), independientemente del gas → origen de la escala Kelvin.

---

## 9. Cero Absoluto y Punto Triple del Agua

- **Cero absoluto:** \(-273.15^\circ C\)  
- **Punto triple del agua:**  
  - 0.01 °C  
  - 4.58 mmHg  
  - Coexistencia sólido–líquido–gas

---

## 10. Escala Kelvin

En honor a Lord Kelvin.  
Los incrementos de 1 K son iguales a los de 1 °C.

\[
T_K = T_C + 273.15
\]

**Descripción del gráfico (pág. 12):**  
Se muestra la escala Kelvin y temperaturas físicas relevantes (interior del Sol, nitrógeno líquido, etc.).

---

## 11. Expansión Térmica de Sólidos y Líquidos

Los materiales se **expanden** al aumentar la temperatura.

### a) Dilatación lineal

\[
\Delta L = \alpha L_i \Delta T
\]

### b) Dilatación superficial

\[
\Delta A = 2\alpha A_i \Delta T
\]

### c) Dilatación volumétrica

\[
\Delta V = \beta V_i \Delta T, \qquad \beta = 3\alpha \text{ (sólidos)}
\]

---

## 12. Coeficientes de Expansión

**Descripción del gráfico (pág. 16):**  
Tabla con coeficientes de expansión lineal y volumétrica para sólidos, líquidos y gases: aluminio, cobre, acero, vidrio, gasolina, aire, agua, etc.

---

## 13. Relación entre Densidad y Temperatura

A mayor temperatura → mayor volumen → **menor densidad**.

**Descripción del gráfico (pág. 17):**  
Dos curvas:  
- volumen vs. temperatura: crece  
- densidad vs. temperatura: decrece

---

## 14. Expansión Térmica del Agua (caso especial)

El agua presenta **expansión térmica negativa** entre **0 y 4 °C**:  
al enfriarse en ese rango, su volumen aumenta.

**Descripción del gráfico (pág. 18–20):**
- Distribución de temperaturas en un lago en invierno.  
- Curva de densidad del agua con máximo a 4 °C.  
- Esquema molecular mostrando cómo los **puentes de hidrógeno** en el hielo generan mayor volumen → el hielo flota.

---
```markdown

# Clase 18 – Primera Ley de la Termodinámica  
:contentReference[oaicite:0]{index=0}

---

# 1. Calor y Energía Interna

### Energía interna  
La **energía interna** \(E_{\text{int}}\) es la energía asociada a los **componentes microscópicos** del sistema:  
átomos y moléculas (movimiento, vibración, rotación, interacciones).

### Calor  
El **calor** \(Q\) es **energía transferida a través de la frontera** debido a una **diferencia de temperatura** entre el sistema y los alrededores.

- Siempre fluye de mayor a menor temperatura.  
- Relacionado con la energía cinética promedio de las moléculas.  
- Mecanismos: conducción, convección, radiación.  
- Unidades: Joule (J) o calorías (cal).

> 1 cal = calor necesario para elevar \(1\ \text{g}\) de agua en \(1^\circ\text{C}\).

---

# 2. Transferencia de Calor

Si dos cuerpos con temperaturas distintas se ponen en contacto:

- El más caliente **cede calor**.
- El más frío **recibe calor**.
- El flujo continúa hasta alcanzar **equilibrio térmico**.

---

# 3. Calor Específico y Calorimetría

El calor necesario para elevar la temperatura depende de la **sustancia**.

Ejemplos:
- Agua: \(c = 4186\ \text{J/kg·°C}\)
- Cobre: \(c = 387\ \text{J/kg·°C}\)

Relación fundamental:

\[
Q = c\, m\, \Delta T
\]

El calor específico \(c\) es la energía necesaria para elevar \(1\ \text{kg}\) en \(1^\circ\text{C}\).

### Gráfico representativo (pág. 5)
Tabla de calores específicos de sólidos, líquidos y gases (Al, Cu, vidrio, hielo, agua, mercurio, aire, etc.).

---

# 4. Equivalente Mecánico del Calor

La energía mecánica perdida por fuerzas no conservativas (ej. fricción) **no desaparece**: se transforma en energía interna.

Ejemplos:
- Martillar un clavo → el clavo y la madera se calientan.  
- Frotar las manos → aumenta la temperatura.

### Experimento de Joule (pág. 8–9)

Una rueda de paletas agitada por masas descendentes calienta el agua.

Resultado:

\[
1\ \text{cal} = 4{,}186\ \text{J}
\]

---

# 5. Calorimetría

Método para medir calores específicos usando **conservación de energía**:

\[
\sum Q_i = 0
\]

\[
m_w c_w (T_f - T_w) = - m_x c_x (T_f - T_x)
\]

Se usa para determinar el calor específico de materiales.

### Ejemplo 1 (pág. 11–12)
Un lingote de metal caliente se sumerge en agua y se calcula su calor específico →  
**Resultado:** \(c \approx 453\ \text{J/kg·°C}\).

### Ejemplo 2 (pág. 13–14)
Un chip de silicio recibe energía eléctrica → ¿a qué rapidez aumenta su temperatura?  
Resultado: \(dT/dt \approx 0.46\ \text{K/s}\).

---

# 6. Calor Latente

El **calor latente** es energía absorbida o liberada durante un **cambio de fase** **sin cambio de temperatura**.

\[
Q = \pm m L
\]

Donde:
- \(L_f\): calor latente de fusión  
- \(L_v\): calor latente de vaporización  

### Tabla de calores latentes (pág. 18)
Incluye valores para helio, oxígeno, nitrógeno, agua, azufre, aluminio, plata, etc.

### Curva T vs Q (pág. 19)
Gráfico del calentamiento de hielo desde \(-30^\circ C\) hasta vapor a \(120^\circ C\).  
Se observan mesetas en:
- fusión,
- ebullición.

---

# 7. Descripción Macroscópica del Gas Ideal

Relaciones entre presión \(P\), volumen \(V\), temperatura \(T\) y moles \(n\):

\[
PV = nRT
\]

Donde:
- \(R = 8{,}314\ \text{J/mol·K}\)

Leyes experimentales:
- **Boyle**: \(PV = \text{cte}\) (T constante)  
- **Charles**: \(V \propto T\) (P constante)  
- **Gay–Lussac**: \(P \propto T\) (V constante)

---

# 8. Trabajo en Procesos Termodinámicos

El trabajo realizado sobre un gas:

\[
dW = -P\, dV
\]

Integrando:

\[
W = -\int_{V_i}^{V_f} P\, dV
\]

- \(W < 0\): compresión (trabajo hecho sobre el gas)  
- \(W > 0\): expansión (trabajo hecho por el gas)

### Gráfico representativo (pág. 23)
Tres tipos de procesos:
- compresión a presión constante,  
- volumen constante seguido de compresión,  
- compresión arbitraria.

---

# 9. Primera Ley de la Termodinámica

\[
\Delta E_{\text{int}} = Q + W
\]

Donde:
- \(Q\): calor recibido por el sistema  
- \(W\): trabajo realizado **sobre** el sistema

### Casos particulares

- **Sistema aislado**:  
  \[
  Q = W = 0 \Rightarrow \Delta E_{\text{int}} = 0
  \]

- **Proceso cíclico**:  
  \[
  \Delta E_{\text{int}} = 0,\quad Q = -W
  \]

---

# 10. Procesos Especiales

### a) Proceso isotérmico (T constante)

\[
W = nRT \ln\left(\frac{V_i}{V_f}\right)
\]
\[
\Delta E_{\text{int}} = 0,\quad Q = -W
\]

### b) Proceso isobárico (P constante)

\[
W = -P(V_f - V_i)
\]
\[
\Delta E_{\text{int}} \neq 0,\quad Q \neq 0
\]

### c) Proceso isocórico (V constante)

\[
W = 0,\quad \Delta E_{\text{int}} = Q
\]

### d) Proceso adiabático (Q = 0)

\[
\Delta E_{\text{int}} = W
\]

Para gas ideal:

\[
PV^\gamma = \text{cte},\qquad \gamma = \frac{C_P}{C_V}
\]

---

# 11. Calor Específico Molar de un Gas Ideal

Para un gas ideal monoatómico:

\[
C_V = \frac{3}{2}R \approx 12.5\ \text{J/mol·K}
\]

\[
C_P = \frac{5}{2}R \approx 20.8\ \text{J/mol·K}
\]

Relación general:

\[
C_P - C_V = R
\]

### Tabla (pág. 33)
Incluye valores de \(C_P\), \(C_V\) y \(\gamma\) para gases monoatómicos, diatómicos y poliatómicos.

---

# 12. Proceso Adiabático (detalle final)

Para \(Q = 0\) y un gas ideal:

\[
dE_{\text{int}} = nC_V dT = -P\, dV
\]

Se obtiene:

\[
PV^\gamma = \text{cte}
\]

Con \(\gamma = 1.40\) típico de gases diatómicos.

---

# Clase 19 – Transferencia de Energía Térmica  
:contentReference[oaicite:0]{index=0}

---

# 1. Conducción

La **conducción** es el intercambio de energía cinética entre partículas microscópicas  
(moléculas, átomos, electrones libres) mediante **colisiones**.

La rapidez de conducción térmica depende del material.

### Corriente de calor por conducción

\[
H = \frac{dQ}{dt} = k A \frac{T_h - T_c}{L}
\]

También puede escribirse como:

\[
H = kA \frac{dT}{dx}
\]

La misma forma funcional que la **Ley de Ohm**, pero para flujo de calor.

**Descripción del gráfico (pág. 2):**  
Se muestra la ley de Ohm y la equivalencia formal con la conducción:  
gradiente → flujo → resistencia → constante de proporcionalidad.

---

# 2. Convección

La **convección** es la transferencia de energía mediante el **movimiento real del fluido**  
(líquido o gas).

Es un proceso complejo y **no existe una ecuación única** para describirlo perfectamente.

Reglas generales:

- La corriente de calor es **proporcional al área superficial**.  
- También es **aproximadamente proporcional a \((\Delta T)^{5/4}\)** entre la superficie y el fluido.

**Descripción del gráfico (pág. 4):**  
Incluye ejemplos visuales:  
- brisa marina,  
- formación de nubes por corrientes convectivas,  
- flujos ascendentes de aire caliente y descendentes de aire frío,  
- convección en una casa (aire caliente sube, aire frío baja).

---

# 3. Radiación

La **radiación térmica** es la transferencia de energía mediante **ondas electromagnéticas**  
(luz visible, infrarrojo, ultravioleta).

Todos los objetos emiten radiación debido a las vibraciones térmicas de sus moléculas.

Ejemplos según temperatura:

- A **20°C**: casi toda la energía emitida es **infrarroja**.  
- A **800°C**: aparece luz visible (“rojo vivo”).  
- A **3000°C**: filamento de bombilla → luz abundante.

### Ley de Stefan–Boltzmann

\[
H = A\, e\, \sigma\, T^4
\]

- \(\sigma = 5.67 \times 10^{-8} \, \text{W/m}^2\text{K}^4\)  
- \(e\): emisividad (0 a 1)

---

# 4. Radiación y Absorción

Un objeto no solo emite radiación:  
también **absorbe** la proveniente del entorno.

Radiación neta:

\[
H_{\text{net}} = A e \sigma (T^4 - T_s^4)
\]

- \(T\): temperatura del cuerpo  
- \(T_s\): temperatura del entorno

**Si no absorbiera radiación, un objeto perdería energía hasta llegar al cero absoluto.**

---

# 5. Ejemplo: Radiación del cuerpo humano (pág. 8)

Se calcula la potencia radiada por una persona con:

- Área superficial: \(1.20\,\text{m}^2\)  
- Temperatura: \(30°C = 303\,\text{K}\)

Resultado:

\[
H = A e \sigma T^4 \approx 574\ \text{W}
\]

Luego se descuenta la radiación absorbida del entorno:

\[
H_{\text{net}} \approx 172\ \text{W}
\]

El valor positivo implica que el cuerpo **pierde calor incluso en un entorno cálido**.

---

# 6. Resumen visual de los mecanismos de transferencia (pág. 9)

**Descripción del gráfico:**  
- Una mano tocando un metal caliente → **conducción**.  
- Una fogata calentando las manos → **convección**.  
- Ondas provenientes del fuego → **radiación**.

---

# 7. La Botella Dewar (Termo)

Inventada por **Sir James Dewar** (1842–1923).

Principio:

- Doble pared de vidrio **al vacío** → elimina conducción y convección.  
- Paredes **plateadas** → reflejan radiación hacia el interior.  
- Máxima aislación térmica posible.

Conceptos:

- Un cuerpo con emisividad \(e = 1\) es un **cuerpo negro ideal** → absorbe y emite radiación perfectamente.  
- Un objeto con \(e \approx 0\) actúa como **reflector ideal**.

---

```markdown

--- CUESTIONARIOS ---

# Cuestionario 6 – Física 2 (30/10/2020)
*(Preguntas y respuestas múltiples, solo el contenido relevante)*  
*Fuente: Cuestionario 6 Física 2 - 30_10_2020.pdf*  
:contentReference[oaicite:0]{index=0}

---

## **Problema 1**
**Pregunta:**  
Una batería tiene una fem de 10 V y tiene una tensión entre sus terminales de 11,4 V cuando proporciona una corriente de 0,3 A. Al cerrar el circuito, se disipa una cierta potencia en la resistencia interna de la batería.

**Respuesta correcta:**  
- **13 W**

---

## **Problema 2**
**Pregunta:**  
Una batería con una fem de 12 V tiene una tensión entre sus bornes de 11,4 V cuando proporciona una corriente de 30 A. ¿Cuál es la resistencia interna?

**Opciones:**  
a) 0,02 Ω  
b) 0,03 Ω  
c) 0,04 Ω  
d) 0,06 Ω  

**Respuesta correcta:**  
- **0,03 Ω**

---

## **Problema 3**
**Pregunta:**  
Se desea medir una corriente entre **1 A y 10 A** usando un galvanómetro de **25 Ω** que llega al fondo de escala con **4 mA**. ¿Qué resistencia usar en paralelo?

**Respuesta correcta:**  
- **Colocar una resistencia en paralelo de 10 mΩ con el galvanómetro.**

---

## **Problema 4**
**Pregunta:**  
(En la figura se muestra un galvanómetro usado como amperímetro colocando una resistencia adecuada en paralelo.)

**Respuesta correcta:**  
- **La opción que indica: colocar una resistencia adecuada en paralelo con el galvanómetro.**

---

## **Problema 5**
**Descripción del circuito:**  
Un puente simétrico de resistencias iguales. (Imagen tipo puente Wheatstone con corrientes circulando por cada rama.)

**Pregunta:**  
Indique cuál afirmación es **incorrecta** entre relaciones de tensiones y corrientes.

**Respuesta correcta:**  
- **Vₐb = Vₐc + Vcd + Vdb** *(incorrecta)*

---

## **Problema 6**
**Descripción:**  
Circuito con foco y resistor R iguales, resistencia interna r de la batería, y dos interruptores S₁ (cerrado) y S₂ (se abre).

**Pregunta:**  
¿Qué ocurre al abrir S₂?

**Respuesta correcta:**  
- **B. La potencia entregada por la fem no varía.**

---

## **Problema 7**
*(La página solo indica “La respuesta correcta es:” sin contenido visible. El PDF no muestra la pregunta completa.)*

---

## **Problema 8**
**Descripción:**  
Circuito con resistencias iguales en forma simétrica (similar al Problema 5).

**Pregunta:**  
Indique cuál afirmación es incorrecta.

**Respuesta correcta:**  
- **Vₐb ≠ Vbd** *(incorrecta)*

---

## **Problema 9**
**Descripción (según figura):**  
Circuito con tres mallas, resistores R₁–R₅ y dos fuentes V₁, V₂.  
Corrientes indicadas i₁, i₂, i₃.

**Se piden relaciones correctas entre ecuaciones de malla y potencias.**

**Opciones incluyen:**  
I. Ecuación de malla 3  
II. Ecuación de malla 2  
III. Ecuación de malla 1  
IV. Potencia disipada en R₃

**Respuesta correcta:**  
- **Todas**

---

## **Problema 10**
*(No se muestra contenido en el PDF adjunto.)*

---

### **Notas sobre imágenes representativas**
- **Problemas 5 y 8** muestran circuitos en puente simétrico, útiles para visualizar igualdad de tensiones por simetría.  
- **Problema 6** muestra un foco y un resistor en paralelo/serie con un interruptor que cambia la corriente total del circuito.  
Si necesitás, puedo describir cada circuito en detalle o reconstruirlo en ASCII.

```markdown

# Cuestionario 7 – Física 2 (06/11/2020)
*(Preguntas + respuesta correcta. Solo contenido relevante.)*  
:contentReference[oaicite:0]{index=0}

---

## **Problema 1**
**Situación:** Tres espiras idénticas sometidas a un campo magnético uniforme (vista lateral).  
**Respuesta correcta:**  
- **I, II y V**

---

## **Problema 2**
*(El PDF no contiene texto visible de la pregunta ni respuesta. La página está vacía.)*

---

## **Problema 3**
**Situación:** Espira semicircular formada por tramos AB, CD, EF y GH.  
**Pregunta:** Indicar cuál afirmación es **incorrecta**.  
**Respuesta correcta:**  
- **En presencia de un campo magnético externo \(\vec{B}=B_0\hat{z}\) aparecerán fuerzas sobre los distintos tramos de la espira tal que el momento neto tiende a aumentar su abertura.**

---

## **Problema 4**
**Situación:** Electrón ingresa con velocidad \( \vec{v} \) en una región con campo magnético uniforme.  
**Respuesta correcta:**  
- **Negativo**

---

## **Problema 5**
**Situación:** Electrones entrando a una región con campo magnético perpendicular a la página.  
**Respuesta correcta:**  
- **La partícula 1 se desviará al lugar C; la 2 a H; la 3 a K.**

---

## **Problema 6**
**Situación:** Espira que se mueve en un campo magnético saliendo parcialmente del plano.  
**Respuesta correcta:**  
- **III, IV y V**

---

## **Problema 8**
**Situación:** Espira semicircular en presencia de campo magnético.  
**Respuesta correcta:**  
- **Todas son falsas** (opción *"f"*: *"todas"*).

---

## **Problema 9**
**Situación:** Misma espira semicircular que en el problema 3, analizar afirmaciones.  
**Respuesta correcta:**  
- **Sólo II y V**

---

## **Problema 10**
**Situación:** Tres espiras sometidas a campo magnético horizontal.  
Afirmaciones:  
I. Rotarán antihorario.  
II. Fuerzas sobre cada espira son coplanares.  
III. Momento magnético mayor en (c) que en (b) y (a).  

**Respuesta correcta:**  
- **e) Sólo III**

---

## **Problema 12**
**Situación:** Alambre recto largo con corriente \( I_1 \), espira parcial alrededor llevando corriente \( I_2 \).  
**Respuesta correcta:**  
- **La espira se acercará al alambre conductor en el sentido del vector \( \vec{F}_2 \).**

---

## **Problema 13**
**Situación:** Alambre plegado en ángulo recto (dos segmentos). Campo magnético en puntos P y Q.  
Afirmaciones:  
I. El campo en P es cero.  
II. El campo en Q es \( \frac{2}{a}\frac{\mu_0 I}{2\pi} \), perpendicular y sale del plano.  
III. Segmento 2 produce campo en P.  
IV. Segmento 1 produce campo en Q.  

**Respuesta correcta:**  
- **III y IV**

---

## **Problema 14**
**Situación:** Electrón entra en región con campo magnético uniforme y describe una trayectoria curva.  
**Respuesta correcta:**  
- **Perpendicular al plano y saliente del mismo.**

---

## **Problema 15**
**Situación:** Alambre semicircular de radio R con corrientes y campo magnético externo \( \vec{B}=B_0\hat{\jmath} \).  
**Respuesta correcta:**  
- **Sólo IV**

---

### Notas sobre imágenes representativas
- **Problemas 3, 8 y 9:** muestran espiras semicirculares donde los tramos rectos y curvos generan campos/cinemáticas particulares.  
- **Problemas 12 y 13:** muestran configuraciones clásicas de amperianas (alambre recto con espira, alambre doblado en ángulo).  
Si necesitás, puedo reconstruir cualquier figura en ASCII o explicarla en detalle.

```markdown

---

# Cuestionario 8 – Física 2 (13/11/2020)
*(Preguntas + respuestas correctas, solo información relevante.)*  
:contentReference[oaicite:0]{index=0}

---

## **Problema 1**
**Situación:** Una espira semicircular con corriente \(I\) en un campo magnético uniforme \(\vec{B}\) perpendicular al plano.  
**Respuesta correcta:**  
- **I y III**

---

## **Problema 2**
**Situación:** Cuatro trayectorias cerradas rodeando una o dos corrientes (según la figura).  
**Pregunta:** ¿Cómo se ordenan de menor a mayor los valores de la circulación del campo magnético \( \oint \vec{B}\cdot d\vec{l} \)?  
**Respuesta correcta:**  
- **C₂ < C₃ < C₁ < C₄**

---

## **Problema 3**
**Situación:** Misma figura del problema anterior, se pide orden de menor a mayor circulación.  
**Respuesta correcta:**  
- **C₂ < C₃ < C₁ < C₄**

---

## **Problema 4**
*(La página no contiene texto visible, solo un título. No hay pregunta ni respuesta en el PDF.)*

---

## **Problema 5**
**Situación:** Varilla conductora cae con velocidad constante entre rieles conectados a un circuito con resistencia.  
**Respuesta correcta:**  
- **La fuerza que debe realizarse sobre la varilla es distinta de cero.**

---

## **Problema 6**
**Situación:** Espira que gira en un campo magnético. Se pide cuál gráfico representa la corriente inducida.  
**Respuesta correcta:**  
- **(b)**  
*(Gráfico sinusoidal decreciente en el tiempo.)*

---

## **Problema 7**
**Situación:** Espira rectangular junto a un cable recto con corriente hacia arriba.  
Se pide el sentido de la corriente inducida.  
**Respuesta correcta:**  
- **Horario, hacia la izquierda y hacia la derecha.**

---

## **Problema 8**
**Situación:** Disco conductor girando con dos escobillas. Se busca qué dirección debe tener el campo magnético para producir \( V_A > V_B \).  
**Respuesta correcta:**  
- **En dirección paralela al eje de rotación y hacia la derecha.**

---

## **Problema 9**
**Situación:** Mismo disco conductor giratorio (caso repetido del problema anterior).  
**Respuesta correcta:**  
- **En dirección paralela al eje de rotación y hacia la derecha.**

---

### Notas sobre imágenes representativas
- **Problema 1:** semicircunferencia con corriente, útil para visualizar fuerza magnética.  
- **Problemas 2–3:** cuatro curvas cerradas rodeando corrientes (explica Amper).  
- **Problema 7:** espira junto a un cable recto, clásico caso de inducción por variación de flujo.  
- **Problemas 8–9:** disco conductor tipo dinamo con escobillas.

```markdown

---

# Cuestionario 9 – Física 2 (01/12/2020)
*(Preguntas y respuestas, únicamente contenido relevante.)*  
:contentReference[oaicite:0]{index=0}

---

## **Problema 1**
**Pregunta:** Ordenar temperaturas de menor a mayor.  
**Respuesta correcta:**  
- **Ninguna de las anteriores.**

---

## **Problema 2**
**Situación:** Gráfica de expansión lineal de dos barras A y B.  
**Respuesta correcta:**  
- **La información brindada no es suficiente para concluir nada.**

---

## **Problema 3**
**Situación:** Gráfica de expansión lineal de dos barras A y B con temperatura inicial \(T_0\).  
**Respuesta correcta:**  
- **\(\alpha_A > \alpha_B\)**

---

## **Problema 4**
**Pregunta:** Ordenar temperaturas de mayor a menor.  
(Valores en °C, °F y K.)  
**Respuesta correcta:** *(no se muestra explícitamente en el PDF)*

---

## **Problema 5**
**Situación:** Gráfica de calor absorbido \(Q\) vs. temperatura para cuerpos A y B.  
**Respuesta correcta:**  
- **Si ambos cuerpos entregan la misma cantidad de calor, el cuerpo B sufrirá una disminución de temperatura mayor que el cuerpo A.**

---

## **Problema 6**
**Situación:** Gráfica de calentamiento de 50 g de una sustancia (con cambios de fase).  
**Respuesta correcta:**  
- **El calor específico de la sustancia en estado líquido es mayor que en estado gaseoso.**

---

## **Problema 7**
**Tema:** Densidad del agua.  
**Respuesta correcta:**  
- **Aumenta mientras la temperatura aumenta, de 0°C a 4°C.**

---

## **Problema 8**
**Pregunta:** Ordenar temperaturas de mayor a menor: I) 50°C, II) 0°C, III) 0°F, IV) 50°F, V) 50K.  
**Respuesta correcta:**  
- **I, IV, II, III, V**

---

## **Problema 9**
**Situación:** Barras A y B con coeficientes de expansión lineal.  
**Respuesta correcta:**  
- **\(\alpha_A > \alpha_B\)**

---

## **Problema 10**
*(El PDF no muestra texto completo ni la respuesta, solo el título.)*

---

## **Problema 11**
**Situación:** Gráfica calor absorbido vs. temperatura para cuerpos A y B.  
**Respuesta correcta:**  
- **Si ambos absorben la misma cantidad de calor, el cuerpo B sufrirá una disminución de temperatura mayor que el cuerpo A.**

---

## **Problema 12**
**Situación:** Misma gráfica que en Problema 11.  
**Respuesta correcta:**  
- **El calor específico de A es mayor que el de B.**

---

## **Problema 13**
**Situación:** Termómetro de poso sensorial.  
**Respuesta correcta:**  
- **E (aumentar la longitud del tubo de vidrio).**

---

## **Problema 14**
*(Texto y respuesta no visibles.)*

## **Problema 15**
*(Texto y respuesta no visibles.)*

## **Problema 16**
*(Texto y respuesta no visibles.)*

## **Problema 17**
*(Texto y respuesta no visibles.)*

---

# **Sección: Problemas Anteriores**

## **Problema A**
**Respuesta correcta:**  
- **e) C > A > E > B > D**

---

## **Problema B**
**Respuesta correcta:**  
- **b) \(\alpha_A > \alpha_B\)**

---

## **Problema C**
**Respuesta correcta:**  
- **a**

---

## **Problema D**
**Respuesta correcta:**  
- **d**

---

## **Problema E**
**Tema:** Densidad del agua.  
**Respuesta correcta:**  
- **e) Aumenta mientras la temperatura aumenta, de 0°C a 4°C**

---

### *Notas sobre imágenes representativas*
- Varias figuras muestran **gráficas de calor vs. temperatura**, útiles para interpretar calor específico y cambios de fase.  
- Problemas 2, 3 y 9 presentan **gráficas de dilatación térmica** comparando barras A y B.  
Si querés, puedo reconstruir cada gráfica en ASCII o explicarlas más claro.

```markdown

---

# Cuestionario 10 – Física 2 (04/12/2020)
*(Solo preguntas + respuestas correctas)*  
:contentReference[oaicite:0]{index=0}

---

## **Problema 1**
*(El PDF no contiene texto visible, solo título, sin pregunta ni respuesta.)*

---

## **Problema 2**
**Pregunta:** Indicar cuál(es) afirmación(es) es correcta:  
I. La transferencia de calor a través de un caño de paredes cilíndricas no depende de la longitud.  
II. La transferencia de calor por paredes planas depende del coeficiente de conductividad.  
III. La transferencia de calor es mayor a través de capas finas que gruesas.  

**Respuesta correcta:**  
- **Todas son incorrectas.**

---

## **Problema 3**
**Pregunta:** Objeto de plomo a 20°C colocado en horno a 500°C. Temperatura a los 20 min.  
**Respuesta correcta:**  
- **112,5°C**

---

## **Problema 4**
**Pregunta:** “¿Es posible ceder calor a un gas sin que su temperatura varíe?”  
**Respuesta correcta:**  
- **Sí, porque el gas puede realizar un trabajo sobre su vecindad exactamente igual al calor que se le proporciona.**

---

## **Problema 5**
**Pregunta:** Sobre afirmaciones acerca de convección forzada y natural.  
I. Convección forzada es más efectiva que natural.  
II. Convección natural se produce por diferencias de densidad en el aire.  
III. Convección es más efectiva que conducción.  

**Respuesta correcta:**  
- **I y II**

---

## **Problema 6**
*(Texto no incluido, solo rta en documento previo.)*

---

## **Problema 7**
**Pregunta:** Filamento de tungsteno: ¿cuántas veces debe aumentar la temperatura para duplicar potencia emitida?  
**Respuesta correcta:**  
- **1,2 veces**

---

## **Problema 8**
**Pregunta:** Proceso adiabático: W > 0 cuando el medio realiza trabajo sobre el gas.  
**Respuesta correcta:**  
- **W > 0 y ΔU > 0**

---

## **Problema 9**
**Afirmaciones sobre conducción, convección y aire en espacios pequeños.**  
**Respuesta correcta:**  
- **Ninguna es correcta.**

---

## **Problema 10**
**Situación:** Pieza de metal y pieza de madera en habitación homogénea.  
**Respuesta correcta:**  
- **El coeficiente de conductibilidad térmica del metal es mayor que el de la madera.**

---

## **Problema 11**
*(Texto no incluido en el PDF para pregunta; aparece solo respuesta en notas posteriores.)*

---

## **Problema 12**
**Pregunta:** Sobre absorción, reflexión y emisividad térmica.  
I. Buen absorvedor = buen reflector.  
II. Vaso de aluminio caliente enfría más rápido que uno pintado.  
III. Emisividad mínima vale -1.  

**Respuesta correcta:**  
- **Todas son incorrectas.**

---

## **Problema 13**
**Pregunta:** Transferencia de calor en caños, paredes planas y coeficientes de conductividad.  
**Respuesta correcta:**  
- **Todas son incorrectas.**

---

## **Problema 14**
**Pregunta:** Afirmaciones sobre transmisión del calor.  
**Respuesta correcta:**  
- **En la convección no hay transferencia de materia fría o caliente de un punto a otro.**

---

# **Sección: Problemas Anteriores**

## **(1)** Proceso isotérmico:  
**Respuesta correcta:**  
- **W>0 y ΔU=0**

---

## **(2)** Convección y conducción:  
I. Convección forzada más efectiva que natural.  
II. Natural por diferencias de densidad.  
III. Convección más efectiva que conducción.  

**Respuesta correcta:**  
- **I y II**

---

## **(3)** Mecanismos de transferencia de calor:  
I. Radiación en sólidos y fluidos.  
II. Convección solo en fluidos.  
III. Radiación en sólidos y fluidos.  

**Respuesta correcta:**  
- **Sólo II**

---

## **(4)**  
**Respuesta correcta:**  
- **d**

---

## **(5)** Conducción térmica:  
**Respuesta correcta:**  
- **La transferencia de calor por conducción puede darse aun sin contacto y con vacío entre medios.**

---

## **(6)**  
**Respuesta correcta:**  
- **a**

---

## **(7)**  
**Respuesta correcta:**  
- **d**

---

## **(8)** Filamento de tungsteno (segunda versión):  
**Respuesta correcta:**  
- **b**

---

## **(9)**  
**Respuesta correcta:**  
- **33 min**

---

## **(10)**  
**Respuesta correcta:**  
- **c**

---

## **(11)**  
**Respuesta correcta:**  
- **d**

---

## **(12)**  
**Respuesta correcta:**  
- **b**

---

---

### **Notas sobre imágenes representativas**
- Varias figuras muestran **curvas de enfriamiento y calentamiento**, **procesos isotérmicos e isobáricos**, y **diagramas P–V** (especialmente en las últimas páginas).  
- Gráficos de **convección y conducción** ayudan a visualizar las diferencias entre mecanismos de transferencia de calor.  
- Diagramas de **tungsteno y radiación térmica** ilustran la dependencia con \(T^4\).

Si querés, puedo reconstruir cualquiera en ASCII o explicarlo paso a paso.
```markdown

--- COLOQUIOS ---

# Coloquio – Tercer Parcial (5 de diciembre de 2019)
:contentReference[oaicite:0]{index=0}

---

## **1. Tema de discusión: Ley de Enfriamiento de Newton**

La ley de enfriamiento de Newton establece que:

> **La velocidad con la que un cuerpo intercambia calor con el ambiente es proporcional a la diferencia de temperatura entre el cuerpo y el entorno.**

Matemáticamente:

\[
\frac{dT}{dt} = -k\, (T - T_{\text{amb}})
\]

donde:  
- \(T\): temperatura del cuerpo,  
- \(T_{\text{amb}}\): temperatura ambiente,  
- \(k\): constante que depende del material y de las propiedades del sistema (como aislamiento),  
- El signo negativo indica que el cuerpo tiende a acercarse a la temperatura ambiente.

Esto implica:
- **Un objeto caliente pierde calor más rápido cuando la diferencia con el ambiente es grande.**
- **Un objeto frío gana calor más rápido cuando la diferencia con el ambiente es grande.**

---

## **2. Análisis conceptual sobre termos A y B**

Se comparan:
- **Termo A:** mantiene agua caliente por 18 horas **y** agua fría por 18 horas.  
- **Termo B:** mantiene agua caliente *y fría* ambas por 18 horas (presentación ambigua, suena redundante).

Temperaturas mencionadas:  
- Agua caliente ≈ **80°C**  
- Agua fría ≈ **5°C**

Aplicando la ley de Newton:  
- La efectividad de un termo no depende de si el contenido es caliente o frío, sino de **cuán bien reduce el intercambio de calor**.  
- Un buen termo debe minimizar el **coeficiente de transferencia de calor** → minimizar \(k\).

Por lo tanto:
- Ambos termos deberían mantener caliente y frío por igual **si el aislamiento es bueno**.
- **Tiene más sentido el termo A**, porque expresa explícitamente que mantiene ambas condiciones.  
- El termo B es redundante, dice lo mismo dos veces.

---

## **3. Ejercicio práctico — “La tablita”**

Se hace referencia a un ejercicio típico donde se analizan variaciones de temperatura, tiempos o calor transferido utilizando tablas de datos (como la que aparece en la fotografía).  
Aunque la foto no permite leer completamente la tabla, este tipo de ejercicios generalmente implica:

- Aplicar la ley de enfriamiento o calentamiento.  
- Completar valores faltantes.  
- Comparar períodos en que el enfriamiento es más rápido o lento.  

*(La imagen muestra una tabla de temperaturas en función del tiempo junto a un gráfico climático; si creés que es relevante puedo reconstruirla o interpretarla.)*

---

## **4. Solo ítems b) y c)**

Indica que, dentro del ejercicio de la tabla mencionado en el punto anterior, solamente se requería resolver los apartados **b)** y **c)**, usualmente asociados a:
- **b)** interpretación de variaciones de temperatura,  
- **c)** estimación del coeficiente de enfriamiento o ajuste a la ecuación exponencial.

---
```markdown

---

# Coloquio – Física II (Segundo Cuatrimestre 2019)
:contentReference[oaicite:0]{index=0}

---

## **1. Medición de una resistencia muy baja con instrumentos no ideales**

### **Amperímetro y voltímetro no ideales**
- Un **amperímetro real** tiene **resistencia interna distinta de cero**, normalmente baja.  
- Un **voltímetro real** tiene **resistencia interna finita**, pero alta.

### **a) Esquema recomendado**
Para medir una resistencia **muy baja**, la mejor disposición es:

- **Amperímetro en serie** con la resistencia desconocida \(R\).  
- **Voltímetro en paralelo** con la resistencia \(R\).  

Esto minimiza:
- El error introducido por la resistencia interna del voltímetro.  
- La caída adicional por la resistencia interna del amperímetro.

> **Imagen representativa (descripción):**  
> Un circuito simple: batería ideal → amperímetro → resistencia R.  
> El voltímetro conectado en paralelo únicamente sobre R.

### **b) ¿La medición da menor, mayor o igual que la real?**
- El voltímetro introduce una resistencia en paralelo → **disminuye la resistencia equivalente**.  
- Resultado: **la resistencia medida es menor que la real**.

### **c) Si la batería no es ideal**
Si la batería tiene resistencia interna:
- Se agrega una caída de tensión **extra**.  
- Tanto la corriente como el voltaje medido cambian.  
- El error se incrementa, pero **la tendencia sigue siendo la misma**: la medición da **menor** que el valor real.

---

## **2. Efecto Hall**

El **Efecto Hall** ocurre cuando:
- Un conductor o semiconductor con corriente \(I\) se somete a un campo magnético perpendicular \( \vec{B} \).  
- Las cargas experimentan una fuerza magnética que las desvía a un lado del material.  
- Esto produce una **diferencia de potencial transversal**, llamada **tensión Hall**.

### **Expresión básica**
\[
V_H = \frac{IB}{nqd}
\]

donde:
- \(n\): densidad de portadores,  
- \(q\): carga del portador,  
- \(d\): espesor del material.

### **Aplicaciones**
- Determinación del **signo de los portadores** (electrones o huecos).  
- **Sensores Hall**: detectores de posición, velocidad y corriente.  
- Sensores en motores brushless, encoders, lectores magnéticos.  
- Medición de campos magnéticos.

---

## **3. Fem de movimiento vs Fem inducida**

### **Fem de movimiento**
- Ocurre cuando un conductor se desplaza dentro de un campo magnético.  
- Las cargas experimentan una fuerza de Lorentz \( \vec{F} = q \vec{v} \times \vec{B} \).  
- Surge una diferencia de potencial entre los extremos del conductor.

Ejemplo: una barra metálica moviéndose sobre rieles en un campo \(B\).

\[
\varepsilon_{\text{mov}} = B \, \ell \, v
\]

### **Fem inducida (Ley de Faraday)**
- Se genera cuando cambia el **flujo magnético** a través de una superficie.  
- No requiere movimiento del conductor, sino variación del flujo.

\[
\varepsilon_{\text{ind}} = - \frac{d\Phi_B}{dt}
\]

### **Diferencias**
| Fem de Movimiento | Fem Inducida |
|-------------------|--------------|
| Producción mecánica por movimiento. | Producción electromagnética por cambio de flujo. |
| Requiere velocidad \(v\). | Requiere \(d\Phi/dt\). |
| Fuerza de Lorentz. | Ley de Faraday-Lenz. |
| Típica en generadores lineales. | Típica en bobinas, transformadores, espiras. |

---

## **4. Espira móvil en un campo magnético (Serway, p. 946–947)**

El archivo incluye un fragmento del ejemplo del libro: una **espira rectangular que entra y sale de una región con campo magnético uniforme**, moviéndose con velocidad constante \(v\).

### **Comportamiento físico clave**
- Cuando la espira **entra al campo**, aumenta el flujo → aparece **fem inducida**.  
- Cuando está **totalmente dentro**, el flujo es constante → fem = 0.  
- Cuando **sale**, el flujo disminuye → fem inducida de signo contrario.

> **Gráfico representativo (descripción)**  
> - La parte superior muestra la espira moviéndose hacia la derecha y entrando en una zona con campo magnético uniforme.  
> - Las gráficas inferiores muestran:
>   - Flujo magnético \( \Phi_B(t) \): sube linealmente, se mantiene constante, luego baja.  
>   - Fem inducida \( \varepsilon(t) \): pulsos positivos y negativos.  
>   - Fuerza externa necesaria para mover la espira: debe compensar la fuerza magnética inducida.

### **Fuerza externa necesaria**
Para mantener velocidad constante:
- Debe realizarse fuerza **opuesta** a la fuerza magnética inducida.  
- Esta fuerza depende de \(I\), \(B\), \(L\) y de la fracción de la espira dentro del campo.

\[
F = I \, L \, B
\]

Cuando la espira entra o sale:
- La fuerza inducida se opone al movimiento (Lenz).  
- La fuerza externa debe ser mayor para compensarlo.

---

```markdown

---

# Coloquio – Teoría de Física II  
:contentReference[oaicite:0]{index=0}

---

## **1. Medición de una resistencia con instrumentos no ideales (R muy baja)**

### **Concepto general**
Para medir una resistencia muy baja se debe minimizar la influencia de:

- La **resistencia interna del amperímetro** (pequeña pero relevante en resistencias bajas).  
- La **resistencia interna del voltímetro** (alta, pero genera errores si se conecta mal).  

### **Configuración correcta**
- **Amperímetro en serie** con la resistencia \(R\).  
- **Voltímetro en paralelo** únicamente sobre \(R\).

> **Justificación:**  
> Si el voltímetro se conecta mal, se suma la resistencia interna del amperímetro y la lectura de tensión deja de corresponder solo a \(R\).  
>  
> **Error típico:**  
> La presencia del voltímetro en paralelo reduce la resistencia equivalente → la resistencia medida resulta **menor** que la real.

### **Caso con batería no ideal**
- La resistencia interna de la batería agrega una caída de tensión.  
- La corriente medida es menor y la tensión medida no corresponde solo a \(R\).  
- El error aumenta, pero sigue siendo **menor que la resistencia real**.

---

## **2. Efecto Hall**

El **Efecto Hall** consiste en:

- Un conductor o semiconductor con corriente \(I\) sometido a un campo magnético perpendicular \(\vec{B}\).  
- La fuerza magnética \( \vec{F} = q \vec{v} \times \vec{B} \) desvía las cargas.  
- Se acumulan cargas en un lado → aparece una **tensión transversal** llamada **tensión Hall**.

### **Aplicaciones**
- Determinar el **signo y densidad** de portadores en semiconductores.  
- **Sensores Hall**: detectores de posición, proximidad y velocidad.  
- Medición de **corrientes intensas** sin contacto.  
- Motores brushless.

---

## **3. Fem inducida vs. fem por movimiento**

### **Fem inducida (Faraday)**
Se origina cuando cambia el **flujo magnético**:

\[
\varepsilon = -\frac{d\Phi_B}{dt}
\]

No requiere movimiento del conductor.  
Presente en bobinas, transformadores, espiras estacionarias.

### **Fem por movimiento**
Un conductor moviéndose en un campo \(\vec{B}\) experimenta:

\[
\varepsilon = B \ell v
\]

El origen es la fuerza de Lorentz sobre las cargas.  
Típica en barras que se deslizan, generadores lineales, discos de Faraday.

### **Diferencias clave**

| Fem inducida | Fem por movimiento |
|--------------|--------------------|
| Por variación del flujo. | Por movimiento del conductor. |
| Puede ocurrir sin velocidad. | Requiere velocidad. |
| Se rige por Faraday. | Se rige por fuerza de Lorentz. |

---

## **4. Espira que se desplaza a través de una región con campo magnético**

La espira atraviesa una región de campo uniforme de ancho \(2l\). El lado izquierdo avanza desde \(x = 0\) hasta \(x = 4l\).

### **a) Corriente inducida**
- **Entra al campo:** aumenta flujo → corriente inducida según Lenz.  
- **Dentro de la región completa:** flujo constante → no hay corriente inducida.  
- **Sale del campo:** disminuye flujo → corriente opuesta a la fase anterior.

> **Descripción de gráfico representativo:**  
> La corriente vs. posición presenta dos pulsos:  
> - Un pulso positivo (entrada).  
> - Una zona de cero (adentro).  
> - Un pulso negativo (salida).

### **b) Fuerza magnética**
- Mientras hay corriente inducida habrá una fuerza \(\vec{F} = I \ell B\) que **se opone al movimiento** (Lenz).  
- Esta fuerza desaparece cuando la espira está completamente dentro del campo.

---

## **5. Resistencia interna de una batería**

### **Concepto**
Toda batería posee una resistencia interna \(r\).  
El voltaje en bornes es:

\[
V = \varepsilon - Ir
\]

### **Cómo se determina**
- Midiendo \(V\) para distintos valores de corriente \(I\).  
- Ajustando la recta \(V(I)\).  
- La pendiente permite obtener \(r\).

### **Inconveniente de una resistencia interna alta**
- Caída de tensión mayor bajo carga.  
- Disminuye el rendimiento.  

### **a) Caso ideal (sin resistencia interna)**
Desconectar un foquito en paralelo:
- La corriente total baja, pero la tensión en bornes sigue igual.  
- El foquito 2 mantiene **igual brillo**.

### **b) Con resistencia interna**
- Al desconectar el foquito 1 disminuye la corriente total.  
- Con menor corriente, la caída \(Ir\) disminuye.  
- El voltaje en bornes **aumenta** → el foquito 2 brilla **más**.

---

## **6. Fuerza magnética sobre un conductor con corriente**

Un conductor con corriente \(I\) sometido a un campo \(\vec{B}\) experimenta:

\[
\vec{F} = I \, \vec{\ell} \times \vec{B}
\]

### **Motor de corriente continua**
- Una espira con corriente en un campo experimenta pares de fuerzas opuestos.  
- Esto genera un **momento** que hace girar la espira.  
- El conmutador invierte la corriente cada media vuelta, manteniendo el giro continuo.

---

## **7. Ley de Faraday e inducción en una espira cerca de un conductor recto**

### **Ley de Faraday**
\[
\varepsilon = -\frac{d\Phi_B}{dt}
\]

Significa que toda variación de flujo induce una corriente que **se opone al cambio** (Lenz).

### **Espira cerca de un alambre con corriente hacia la derecha**

#### **i) La espira se acerca al alambre**
El flujo aumenta → corriente inducida que genere un campo opuesto → **sentido antihorario**.

#### **ii) Se mueve paralelo (izq → der)**
El flujo no cambia → **no hay corriente inducida**.

#### **iii) Se aleja del alambre**
El flujo disminuye → corriente que refuerce el campo externo → **sentido horario**.

#### **iv) Se acerca desde abajo**
El flujo aumenta → corriente que se oponga → **antihorario** (igual al caso i).

#### **v) Fuerza necesaria para velocidad constante**
Debe **compensar la fuerza magnética inducida**, siempre opuesta al movimiento.

#### **vi) La espira rota alrededor de su centro**
- El flujo cambia durante la rotación.  
- Sí hay corriente inducida.  
- Su sentido depende del instante: alterna según la rotación.

---

## **8. Medición de una resistencia muy alta**

### **a) Configuración**
- **Voltímetro en serie** con la resistencia no debe hacerse.  
- Para resistencias altas:  
  - **Voltímetro en paralelo** con R (su resistencia interna es muy grande).  
  - **Amperímetro en serie**, pero su resistencia interna introduce error pequeño.

### **b) ¿Mayor, menor o igual?**
- El voltímetro roba una corriente pequeña pero no despreciable.  
- La resistencia medida resulta **menor** que la real.

---

## **9. Bobinas de Helmholtz**

### **Funcionamiento**
- Dos bobinas idénticas, separadas una distancia igual a su radio.  
- Corriente en el mismo sentido en ambas.  
- La superposición de campos genera un **campo magnético uniforme** entre ellas.

### **Aplicaciones**
- Calibración de sensores magnéticos.  
- Creación de campos controlados en laboratorios.  
- Experimentos de física atómica y electrónica.

---

## **10. Fem por movimiento en una barra giratoria – y análisis de un circuito con bobina secundaria**

### **a) Barra giratoria**
- Las cargas experimentan fuerza magnética radial.  
- El punto de mayor potencial es el **extremo más alejado del eje de giro**.

### **b) Sentido de corriente inducida en la bobina secundaria**

#### **i) Se cierra S2 (S1 abierto)**
El cambio de flujo induce una corriente → **sentido según Lenz** (opuesto al campo creciente).

#### **ii) Varios segundos después de cerrar S2**
El flujo es constante → **no hay corriente inducida**.

#### **iii) Condensador cargado, se cierra S1**
La descarga produce un cambio de flujo → corriente inducida en sentido opuesto al cambio.

#### **iv) Varios segundos después de cerrar S1**
La corriente se estabiliza → **no hay corriente inducida**.

---

```markdown

---

# Teoría de Física – Preguntas de Coloquio  
:contentReference[oaicite:0]{index=0}

---

## **1. Determinación de una resistencia muy baja con instrumentos no ideales**

### **Concepto general**
Al medir una resistencia muy baja, los errores debidos a los instrumentos se vuelven significativos:

- El **amperímetro real** tiene una resistencia interna pequeña pero no nula.  
- El **voltímetro real** tiene resistencia interna grande pero finita.

### **Configuración correcta**
- **Amperímetro en serie** con la resistencia a medir.  
- **Voltímetro en paralelo** exclusivamente sobre la resistencia.

> **Justificación:**  
> El voltímetro, al tener resistencia grande, desvía poca corriente si se coloca en paralelo.  
> Si se colocara en serie, la tensión medida incluiría la caída del amperímetro → error mayor.

### **Error en la medición**
- La resistencia equivalente (R || Rv) es menor que la real.  
- **Resultado:** la resistencia medida será **menor** que la real.

---

## **2. Fuerza magnética, galvanómetro y funcionamiento de instrumentos**

### **Fuerza magnética sobre un conductor**
Un conductor con corriente \(I\) en un campo magnético \(\vec{B}\) experimenta:

\[
\vec{F} = I\,\vec{l} \times \vec{B}
\]

La dirección depende de la regla de la mano derecha.

### **Relación con el galvanómetro**
- El galvanómetro consiste en una bobina que gira en un campo magnético.  
- La fuerza magnética genera un **par de torsión** proporcional a la corriente.  
- Un resorte devuelve la bobina a su posición → equilibrio → lectura proporcional.

### **Construcción interna de voltímetro y amperímetro**
Ambos derivan del galvanómetro:

| Instrumento | Modificación | Consecuencia |
|-------------|--------------|--------------|
| **Amperímetro** | Se coloca una **resistencia shunt** muy baja en paralelo | Permite medir corrientes grandes desviando solo una fracción al galvanómetro. |
| **Voltímetro** | Se coloca una **resistencia serie** grande | Limita la corriente y permite medir grandes voltajes. |

---

## **3. Fem por movimiento, fem inducida y freno electromagnético**

### **Fem inducida**
Dada por la ley de Faraday:

\[
\varepsilon = -\frac{d\Phi_B}{dt}
\]

Cualquier cambio en el flujo magnético induce una fem.

### **Fem por movimiento**
Una barra conductora moviéndose en un campo sufre fuerza de Lorentz sobre sus cargas:

\[
\varepsilon = B \ell v
\]

### **Freno electromagnético (corrientes parásitas)**
- Un electroimán cercano a un riel genera un campo variable respecto del movimiento del tren.  
- El movimiento del metal dentro del campo induce **corrientes parásitas** (Eddy).  
- Estas corrientes generan un campo propio que se opone al movimiento → **fuerza de frenado**.

### **Disco conductor giratorio**
Para obtener \(V_A < V_B\):

- Se debe aplicar un campo magnético perpendicular al plano del disco.  
- El punto con mayor velocidad tangencial genera mayor fem → mayor potencial.  
- La dirección del campo se elige para que la fuerza de Lorentz empuje cargas en el sentido que haga \(V_A < V_B\).

---

## **4. Puente de Wheatstone como alarma térmica**

### **Componentes**
- Dos resistencias fijas.  
- Un resistor variable.  
- Un termistor \(T\) (resistencia depende de la temperatura).  
- Un buzzer \(B\).

### **Funcionamiento**
- El puente está balanceado para una temperatura de referencia.  
- Cuando cambia la temperatura, el termistor varía su resistencia.  
- El puente se desbalancea → aparece una diferencia de potencial entre los nodos centrales.  
- Esta tensión acciona el buzzer → **alarma por temperatura fuera del rango**.

---

## **5. Granjas de criptomonedas – Termodinámica**

### **a) Por qué se ubican en zonas frías y con electricidad barata**
Basado en el **Segundo Principio** y la **Eficiencia de Carnot**:

\[
\eta = 1 - \frac{T_{\text{fría}}}{T_{\text{caliente}}}
\]

- El calor disipado por los procesadores debe evacuarse.  
- Mientras más fría sea la temperatura externa, **menos trabajo** debe realizar el aire acondicionado para mantener el interior entre 18–23°C.  
- La energía eléctrica representa el mayor costo operativo.

### **b) Condensación al abrir ventanas (35°C interno → 5°C externo)**

Al bajar la temperatura del aire interior hasta 5°C:

- El vapor de agua contenido puede **condensarse** sobre las superficies frías.  
- Para evitarlo, la **humedad relativa** debe ser tal que:

\[
T_{\text{rocío}} < 5°C
\]

> El aire debe tener una humedad suficientemente baja para que su punto de rocío esté por debajo de 5°C.

### **c) Descargas electrostáticas a baja humedad (<20%)**
- Cuando la humedad es muy baja, aumenta la resistividad del aire.  
- El cuerpo humano o equipos acumulan carga electrostática.  
- Una descarga puede dañar componentes electrónicos.

La temperatura mínima necesaria debe satisfacer:

\[
\text{HR} > 20\% \quad \Rightarrow \quad T \text{ tal que evite que el aire alcance humedad muy baja.}
\]

En ambientes fríos el aire pierde humedad relativa, por lo que debe calentarse para elevarla.

---

## **6. Experiencia de laboratorio de termodinámica**

Ejemplos típicos:

- Calorímetro midiendo calor específico.  
- Dilatación térmica.  
- Procesos isobáricos/isotérmicos.

### **Principio observado**
Transferencia de energía térmica y conservación de la energía.

### **Conclusiones**
- Se valida la ley de calor específico.  
- Se obtienen curvas de calentamiento y enfriamiento.  
- Se identifica la influencia del entorno.

### **Aplicaciones**
- Conservación de energía en intercambiadores de calor.  
- Uso doméstico: hervidores, ollas, radiadores.  
- Diseño de sistemas térmicos en ingeniería.

---

## **7. Fenómeno de ebullición**

- La ebullición ocurre cuando la presión de vapor del líquido iguala la presión externa.  
- Se forman burbujas en toda la masa del líquido.

### **Caso del frasco cerrado que re–hierve al enfriarlo**
1. El frasco hierve abierto → presión interna = presión atmosférica.  
2. Se sella → no entra ni sale vapor.  
3. Se enfría el exterior → la presión interna baja.  
4. Al bajar la presión, el **punto de ebullición disminuye**.  
5. El agua del interior vuelve a hervir aun estando por debajo de 100°C.

Este es un ejemplo directo de cómo el **punto de ebullición depende de la presión**.

---

```markdown


---

## 1. Determinación de una resistencia con instrumentos no ideales

### a) Configuración del circuito para medir una resistencia muy alta

Cuando se sospecha que **R es muy grande**, el **voltímetro no ideal** absorberá parte de la corriente. Para minimizar el error:

* Se coloca el **amperímetro en serie** con la resistencia.
* El **voltímetro en paralelo** con la resistencia **y el amperímetro**.

Esto reduce el desvío de corriente por el voltímetro, aunque la lectura de tensión queda afectada por la resistencia interna del amperímetro.

**Efecto en la medición:**
La lectura de corriente es aceptable, pero la diferencia de potencial medida será menor a la real.

### b) ¿La resistencia medida será mayor, menor o igual a la real?

Aplicando ( R = \Delta V / I ):

* La **corriente** se mide bien.
* La **tensión medida es menor** (por el amperímetro no ideal).

➡️ **La resistencia obtenida será menor que la real.**

---

## 2. Bobinas de Helmholtz

Son dos bobinas circulares separadas una distancia igual a su radio, con corrientes iguales en el mismo sentido. Su función:

* Crear un **campo magnético uniforme** en la región central.
* Se usa en calibraciones, experimentos biomédicos, sensores y medición precisa de campos.

---

## 3. Fem inducida y fem por movimiento

### Fem inducida (Faraday)

Ocurre cuando **varía el flujo magnético** a través de una espira.

Ejemplo observado:

* Acercar un imán → corriente en un sentido.
* Detenerlo → corriente cero.
* Alejarlo → corriente en sentido opuesto.
* Mover la espira respecto del imán → corriente aparece mientras cambia el flujo.

Matemáticamente:
[
\varepsilon = -\frac{d\Phi_B}{dt}
]

**Solo existe mientras el flujo cambia.**

### Fem por movimiento

Aparece cuando un **conductor se mueve en un campo magnético constante**.

Caso típico (representado en la imagen de la página 2):

* Una barra metálica se desplaza perpendicularmente a un campo (B).
* Los electrones experimentan fuerza ( F = q, \vec{v} \times \vec{B} ).
* Se acumulan cargas → aparece un campo eléctrico interno.

Resultado:

[
E = vB \quad \text{y} \quad \Delta V = BLv
]

### Diferencia esencial

| Fem inducida                          | Fem por movimiento                      |
| ------------------------------------- | --------------------------------------- |
| Requiere **campo magnético variable** | Requiere **conductor moviéndose**       |
| Surge por cambio de flujo             | Surge por fuerza magnética sobre cargas |
| Puede no implicar movimiento          | Requiere velocidad ≠ 0                  |

---

## 4. Fem por movimiento en una barra giratoria

* Al girar, cada punto de la barra posee una velocidad distinta en un campo magnético.
* Se induce una fem mayor cuanto más lejos del eje.

➡️ **El extremo más alejado del eje tiene mayor potencial.**

---

## 5. Corriente inducida en el dispositivo con interruptores S1 y S2

(Referencia: figura en página 4)

### i) Cerrar S2 (S1 abierto)

La corriente inducida en R va **hacia la izquierda**.

### ii) Después de varios segundos con S2 cerrado (S1 abierto)

* El capacitor se carga completamente.
* La corriente en A se anula.
* No hay variación de flujo → **no se induce corriente en B**.

### iii) Con el capacitor cargado, abrir S2 y cerrar S1

Aparece una descarga a través del solenoide → se induce corriente en B **hacia la derecha**.

### iv) Luego de varios segundos con S1 cerrado (S2 abierto)

Se descarga por completo → sin corriente → **no hay corriente inducida**.

---

## 6. Resistencia interna de una batería

* El material interno de la batería se comporta como una **resistencia r**.
* Cuando circula corriente, la tensión entre terminales es:
  [
  \Delta V = \varepsilon - I r
  ]

Una resistencia interna alta:

* Reduce la tensión útil.
* Reduce la potencia entregada:
  [
  P = I \Delta V
  ]

---

## 7. Brillo de dos foquitos en paralelo (batería ideal)

### Caso 1: Batería ideal

* Resistencias iguales en paralelo → cada foco recibe ( \varepsilon / R ).
* Si se desconecta uno, el otro queda solo con la batería.

➡️ **El brillo del foquito 2 permanece igual.**

### Caso 2: Batería con resistencia interna

* En paralelo: ( R/2 + r ) → corriente más alta.
* Desconectar uno → ( R + r ) → baja menos la corriente total → gana brillo.

➡️ **Brillo del foquito 2 aumenta al desconectar el foquito 1.**

---

## 8. Fuerza magnética sobre un conductor con corriente

Sobre un alambre con corriente (i):

[
\vec{F} = i, \vec{L} \times \vec{B}
]

Para un elemento infinitesimal:

[
d\vec{F} = i, d\vec{s} \times \vec{B}
]

---

## 9. Funcionamiento del motor eléctrico CC

* Una espira con corriente en un campo magnético uniforme experimenta fuerzas en lados opuestos.
* Estas fuerzas forman un **par** o **momento de torsión**:
  [
  \vec{\tau} = \vec{\mu} \times \vec{B}, \quad \mu = IA
  ]
* La espira rota continuamente si se invierte la corriente en cada medio giro mediante un conmutador.


---

## 10. Ley de Inducción de Faraday

La **fem inducida** en un circuito es proporcional a la rapidez de cambio del **flujo magnético**:

[
\varepsilon = -\frac{d\Phi_B}{dt}
]

El **signo negativo** expresa la **Ley de Lenz**:
Toda corriente inducida aparece en un sentido tal que **se opone al cambio de flujo** que la produjo.

### Formas de inducir fem

1. Variando la **magnitud de B** en el tiempo.
2. Variando el **área** de la espira.
3. Variando el **ángulo** entre la normal del circuito y B.
4. Cualquier combinación de las anteriores.

---

## 11. Aplicación de la Ley de Lenz a la barra móvil

(Referencia: imagen de página 9)

* Si la barra se mueve hacia la derecha → aumenta el área → aumenta el flujo entrante.
* La corriente inducida debe generar un campo **saliente** para oponerse.

➡️ **La corriente inducida va en sentido antihorario si B entra en la página.**

Si la barra se mueve hacia la izquierda:

* El flujo entrante disminuye.
* La corriente inducida debe generar un campo **entrante**.

➡️ **La corriente inducida irá en el sentido de las agujas del reloj.**

---

## 12. Corriente inducida en una espira cerca de un alambre con corriente

### i) La espira se acerca al alambre

* El campo del alambre aumenta.
* B apunta “hacia afuera” de la hoja en la zona superior (según la regla de la mano derecha).
* La espira se opone al aumento produciendo un campo entrante.

➡️ **Corriente inducida en sentido horario.**

### ii) La espira se mueve horizontalmente (izquierda → derecha)

Aquí **no cambia la distancia al alambre**, por lo que:

* El campo magnético es el mismo en todo el movimiento.
* No hay cambio de flujo.

➡️ **No se induce corriente.**

### iii) La espira se aleja del alambre

* Disminuye el flujo saliente.
* La espira “quiere mantenerlo”.

➡️ **Corriente antihoraria.**

### iv) Se acerca desde abajo

* En la parte inferior del alambre, el campo es **entrante**.
* Al acercarse, ese flujo entrante aumenta.
* La espira intenta oponerse → genera campo saliente.

➡️ **Corriente antihoraria.**

### v) ¿Qué fuerza hay que ejercer para que la espira se mueva a velocidad constante?

En todos los casos donde hay corriente inducida:

* Aparece una fuerza magnética que **se opone al movimiento** (fuerza de Lenz).
* Para mantener velocidad constante hay que aplicar una fuerza externa **igual y opuesta** a esa resistencia magnética.

➡️ **Debe aplicarse una fuerza externa en el sentido del movimiento.**

### vi) Si la espira rota sobre su eje sin acercarse o alejarse

* No cambia la distancia al conductor.
* No cambia el flujo a través de la espira.

➡️ **No se induce corriente.**

---

## 13. Efecto Hall

Cuando un conductor con corriente se ubica en un campo magnético:

* Los portadores de carga sufren una fuerza ( \vec{F} = q \vec{v}_d \times \vec{B} ).
* Se acumulan cargas en uno de los bordes del conductor.
* Esto genera un **voltaje Hall** entre los lados.

El equilibrio se alcanza cuando:

[
qE = q v_d B \quad \Rightarrow \quad E = v_d B
]

### Utilidad práctica

* Identificar **tipo de portadores** (electrones o huecos).
* Medir **densidad de cargas**.
* Funciona en **sensores de posición**, velocímetros, dispositivos de medición de B.

---

## 14. Ley de Ampère

[
\oint \vec{B} \cdot d\vec{\ell} = \mu_0 I_{\text{enc}}
]

* Permite calcular campos magnéticos en sistemas con **alta simetría**.
* Útil para: alambres infinitos, solenoides largos, toroides.

---

## 15. Ley de Biot–Savart

Describe el campo magnético generado por un elemento de corriente:

[
d\vec{B} = \frac{\mu_0}{4\pi} \frac{i, d\vec{s} \times \hat{r}}{r^2}
]

Permite calcular B para geometrías arbitrarias (menos simétrica pero más general que Ampère).

---

## 16. Ejercicios rápidos

### **29.1**

Electrón se mueve hacia arriba en la hoja, B hacia la derecha.

→ Fuerza magnética: **hacia afuera de la página**.

### **29.2**

Partícula con mayor velocidad → **radio mayor**.
Si aumenta B → **radio menor**.

### **29.3**

Alambre con corriente hacia arriba y fuerza hacia la derecha.

→ B debe apuntar **fuera de la hoja**.

### **29.4 – Momento de torsión en espiras**

Orden:
**C > B > A**

* C: máximo momento.
* A: torque nulo.

Fuerza neta:
**A = B = C = 0** (campo uniforme).

---

## 17. Campo magnético debido a diferentes posiciones (figura 30.2)

Orden de mayor a menor:

**B > C > A**

* B es más cercano.
* A da cero (vectores paralelos → producto cruz nulo).

---

## 18. Espira en resorte con corriente (30.2)

Las espiras transportan corriente en la misma dirección → **se atraen**.
El resorte se **acorta**.

---

## 19. Integral de Ampère (∮B·dl) en diferentes trayectorias (30.11)

Orden:
**b < d < a < c**

Depende únicamente de la **corriente encerrada**.

---

## 20. Más trayectorias (30.12)

* b: **no encierra corriente**.
* a = c = d: **encierran la misma corriente**.

---

## 21. Campo en solenoides

Incrementar B:

➡️ **Agregar otra capa de espiras** (opción c).
Ni el radio ni la longitud afectan el campo en uno “ideal” muy largo.

---

## 22. Corriente inducida en espira circular (31.1)

No induce corriente si:

➡️ **Se mueve a lo largo de las líneas de campo sin cambiar flujo** (opción c).

---

## 23. Barra móvil y potencia (31.2)

Si la velocidad se duplica:

* La fuerza requerida se duplica.
* La potencia aumenta por factor 4.

➡️ **Respuesta correcta: 2F y 4P.**

---

## 24. Espira cayendo hacia un cable con corriente (31.3)

La corriente inducida será:

➡️ **Antihoraria**.


# 📘 **Resumen del Coloquio – Teoría de Física**


---

## 1. ¿Por qué se siente más el calor en un día húmedo?

El cuerpo regula su temperatura mediante dos mecanismos principales:

* **Vasodilatación:** aumenta el flujo sanguíneo a la piel.
* **Sudoración:** el sudor (agua) absorbe calor al evaporarse → este proceso enfría el cuerpo.

**Problema con la humedad:**
Cuando la humedad relativa es alta, el aire está saturado de vapor de agua → el sudor **no puede evaporarse**, queda en la piel y **no absorbe calor**, haciendo más difícil enfriar el cuerpo.

**Resultado:**
Mayor sensación térmica y acumulación de humedad en la piel.

---

## 2. Termodinámica y gases reales

### Compresión isotérmica

* **Gas ideal:** sigue la ley de Boyle: ( pV = \text{cte} ).
  Aumenta la presión continuamente mientras disminuye el volumen.

* **Gas real:** al comprimir:

  * Primero se comporta parecido a un gas ideal.
  * Al alcanzar cierta presión aparece **licuación** → el volumen disminuye sin aumentar la presión.
  * Requiere gran presión adicional para comprimir el líquido.

**Temperatura crítica:**
Por encima de ella, el gas **no puede licuarse** por más presión que se aplique.

*(La gráfica del archivo muestra dos curvas: gas perfecto y gas real, con el tramo plano correspondiente a la condensación.)*

---

## 3. Segunda ley de la Termodinámica

Relacionada con máquinas térmicas, bombas de calor y refrigeradores.

**Enunciados:**

### 🔹 Kelvin

Imposible construir una máquina que **convierta todo el calor absorbido en trabajo**.

### 🔹 Clausius

El calor **no fluye espontáneamente** desde un cuerpo frío a uno caliente.

---

## Máquinas térmicas

Una máquina térmica:

* Operan en **ciclos**.
* Reciben calor desde un depósito caliente ( Q_c ).
* Realizan trabajo ( W ).
* Ceden calor a un depósito frío ( Q_f ).
* En un ciclo:
  [
  \Delta U = 0 \quad \Rightarrow \quad W = Q_c - Q_f
  ]

### **Eficiencia térmica**

[
\eta = \frac{W}{Q_c} = 1 - \frac{Q_f}{Q_c}
]

Nunca puede llegar al 100% sin violar la 2° ley (sería necesario ( Q_f = 0 )).

---

## Refrigeradores y bombas de calor

Funcionan como las máquinas térmicas, pero **al revés**:

* Toman calor del depósito frío ( Q_f ).
* Requieren trabajo ( W ).
* Entregan calor al depósito caliente ( Q_c ).

### **COP – Coeficiente de desempeño**

[
COP = \frac{Q}{W}
]

---

## 4. Diagrama de fases – Punto crítico, triple y fusión

(El archivo incluye una tabla con datos para realizar un diagrama P-T.)

**Conceptos claves:**

* **Punto triple:** coexisten sólido, líquido y vapor.
* **Punto crítico:** por encima, ya no existe distinción entre líquido y vapor.
* **Curvas de coexistencia:** marcan las condiciones de equilibrio entre fases.

*(El archivo pide hacer un diagrama, pero aquí solo transcribimos la teoría.)*

---

## 5. Humedad relativa y temperatura

### Humedad absoluta

Cantidad de vapor de agua por unidad de volumen.

### Humedad relativa (HR)

[
HR = \frac{P_{\text{parcial}}}{P_{\text{vapor saturación}}} \times 100
]

* Si (HR = 100%): el aire está saturado.
* Si (HR = 0%): no hay vapor de agua.

### Relación con la temperatura

A mayor temperatura:

* Aumenta la presión de vapor de saturación.
* El aire puede contener más vapor → **menor HR** para la misma cantidad de vapor.

---

## 6. Punto de rocío

Temperatura a la cual:

[
P_{\text{vapor saturación}} = P_{\text{vapor parcial}}
]

→ HR = 100%.

Es un método preciso para determinar la humedad.

---

## 7. Ley de enfriamiento de Newton

“La velocidad de variación de la temperatura de un cuerpo es proporcional a la diferencia entre la temperatura del cuerpo y la del ambiente.”

[
\frac{dT}{dt} = -k (T - T_{amb})
]

Solución aproximada (decaimiento exponencial):

[
T(t) = T_{amb} + (T_0 - T_{amb}) e^{-kt}
]

Válida para pequeñas diferencias entre el cuerpo y el ambiente.

---

## 8. Mecanismos de transferencia de calor

### 🔹 **Conducción**

Transferencia de energía por contacto material, sin movimiento de masa.
Los metales son buenos conductores; aire y madera, aislantes.

Ejemplos:

* El piso se siente más frío que una alfombra.
* Un acolchado retarda la pérdida de calor.
* Mangos de madera en utensilios metálicos.

---

### 🔹 **Convección**

Transferencia por movimiento del fluido.

* **Natural:** diferencias de densidad por temperatura.
* **Forzada:** ventiladores, bombas.

Ejemplos:

* Corrientes dentro de nubes de tormenta.
* Telgopor como aislante debido al aire atrapado.

---

### 🔹 **Radiación**

Transferencia por ondas electromagnéticas. No requiere medio material.

Ejemplo:

* Calor del Sol llegando a la Tierra a través del vacío.

Radiación del cuerpo negro:

[
H_{\max} = \sigma A T^4
]

---

## 9. Procesos termodinámicos

### **Isocórico (V constante)**

* ( W = 0 )
* Todo el calor entra como variación de energía interna.

### **Isobárico (P constante)**

[
W = -P(V_f - V_i)
]

### **Isotérmico (T constante)**

* Para gas ideal, ( \Delta U = 0 ).
  [
  Q = -W
  ]

### **Adiabático (Q = 0)**

* Rápidos y sin intercambio de calor.
* Presentes en motores (compresión/expansión rápida).

---

## 10. Máquinas de Carnot, motor naftero y motor diésel

### **Motor naftero – Ciclo Otto**

6 procesos aproximados, incluyendo compresión adiabática, calentamiento a volumen constante, expansión adiabática y expulsión de calor.

### **Motor diésel**

Similar, pero la combustión ocurre a presión casi constante.

### **Máquina de Carnot**

El ciclo más eficiente posible entre dos temperaturas:

* 2 isotermas
* 2 adiabáticas

Nunca alcanza 100% de eficiencia.

---

# 📘 **Resumen del Coloquio – Teoría de Física**



---

## 1. ¿Por qué se siente más el calor en un día húmedo?

El cuerpo regula su temperatura mediante dos mecanismos principales:

* **Vasodilatación:** aumenta el flujo sanguíneo a la piel.
* **Sudoración:** el sudor (agua) absorbe calor al evaporarse → este proceso enfría el cuerpo.

**Problema con la humedad:**
Cuando la humedad relativa es alta, el aire está saturado de vapor de agua → el sudor **no puede evaporarse**, queda en la piel y **no absorbe calor**, haciendo más difícil enfriar el cuerpo.

**Resultado:**
Mayor sensación térmica y acumulación de humedad en la piel.

---

## 2. Termodinámica y gases reales

### Compresión isotérmica

* **Gas ideal:** sigue la ley de Boyle: ( pV = \text{cte} ).
  Aumenta la presión continuamente mientras disminuye el volumen.

* **Gas real:** al comprimir:

  * Primero se comporta parecido a un gas ideal.
  * Al alcanzar cierta presión aparece **licuación** → el volumen disminuye sin aumentar la presión.
  * Requiere gran presión adicional para comprimir el líquido.

**Temperatura crítica:**
Por encima de ella, el gas **no puede licuarse** por más presión que se aplique.

*(La gráfica del archivo muestra dos curvas: gas perfecto y gas real, con el tramo plano correspondiente a la condensación.)*

---

## 3. Segunda ley de la Termodinámica

Relacionada con máquinas térmicas, bombas de calor y refrigeradores.

**Enunciados:**

### 🔹 Kelvin

Imposible construir una máquina que **convierta todo el calor absorbido en trabajo**.

### 🔹 Clausius

El calor **no fluye espontáneamente** desde un cuerpo frío a uno caliente.

---

## Máquinas térmicas

Una máquina térmica:

* Operan en **ciclos**.
* Reciben calor desde un depósito caliente ( Q_c ).
* Realizan trabajo ( W ).
* Ceden calor a un depósito frío ( Q_f ).
* En un ciclo:
  [
  \Delta U = 0 \quad \Rightarrow \quad W = Q_c - Q_f
  ]

### **Eficiencia térmica**

[
\eta = \frac{W}{Q_c} = 1 - \frac{Q_f}{Q_c}
]

Nunca puede llegar al 100% sin violar la 2° ley (sería necesario ( Q_f = 0 )).

---

## Refrigeradores y bombas de calor

Funcionan como las máquinas térmicas, pero **al revés**:

* Toman calor del depósito frío ( Q_f ).
* Requieren trabajo ( W ).
* Entregan calor al depósito caliente ( Q_c ).

### **COP – Coeficiente de desempeño**

[
COP = \frac{Q}{W}
]

---

## 4. Diagrama de fases – Punto crítico, triple y fusión

(El archivo incluye una tabla con datos para realizar un diagrama P-T.)

**Conceptos claves:**

* **Punto triple:** coexisten sólido, líquido y vapor.
* **Punto crítico:** por encima, ya no existe distinción entre líquido y vapor.
* **Curvas de coexistencia:** marcan las condiciones de equilibrio entre fases.

*(El archivo pide hacer un diagrama, pero aquí solo transcribimos la teoría.)*

---

## 5. Humedad relativa y temperatura

### Humedad absoluta

Cantidad de vapor de agua por unidad de volumen.

### Humedad relativa (HR)

[
HR = \frac{P_{\text{parcial}}}{P_{\text{vapor saturación}}} \times 100
]

* Si (HR = 100%): el aire está saturado.
* Si (HR = 0%): no hay vapor de agua.

### Relación con la temperatura

A mayor temperatura:

* Aumenta la presión de vapor de saturación.
* El aire puede contener más vapor → **menor HR** para la misma cantidad de vapor.

---

## 6. Punto de rocío

Temperatura a la cual:

[
P_{\text{vapor saturación}} = P_{\text{vapor parcial}}
]

→ HR = 100%.

Es un método preciso para determinar la humedad.

---

## 7. Ley de enfriamiento de Newton

“La velocidad de variación de la temperatura de un cuerpo es proporcional a la diferencia entre la temperatura del cuerpo y la del ambiente.”

[
\frac{dT}{dt} = -k (T - T_{amb})
]

Solución aproximada (decaimiento exponencial):

[
T(t) = T_{amb} + (T_0 - T_{amb}) e^{-kt}
]

Válida para pequeñas diferencias entre el cuerpo y el ambiente.

---

## 8. Mecanismos de transferencia de calor

### 🔹 **Conducción**

Transferencia de energía por contacto material, sin movimiento de masa.
Los metales son buenos conductores; aire y madera, aislantes.

Ejemplos:

* El piso se siente más frío que una alfombra.
* Un acolchado retarda la pérdida de calor.
* Mangos de madera en utensilios metálicos.

---

### 🔹 **Convección**

Transferencia por movimiento del fluido.

* **Natural:** diferencias de densidad por temperatura.
* **Forzada:** ventiladores, bombas.

Ejemplos:

* Corrientes dentro de nubes de tormenta.
* Telgopor como aislante debido al aire atrapado.

---

### 🔹 **Radiación**

Transferencia por ondas electromagnéticas. No requiere medio material.

Ejemplo:

* Calor del Sol llegando a la Tierra a través del vacío.

Radiación del cuerpo negro:

[
H_{\max} = \sigma A T^4
]

---

## 9. Procesos termodinámicos

### **Isocórico (V constante)**

* ( W = 0 )
* Todo el calor entra como variación de energía interna.

### **Isobárico (P constante)**

[
W = -P(V_f - V_i)
]

### **Isotérmico (T constante)**

* Para gas ideal, ( \Delta U = 0 ).
  [
  Q = -W
  ]

### **Adiabático (Q = 0)**

* Rápidos y sin intercambio de calor.
* Presentes en motores (compresión/expansión rápida).

---

## 10. Máquinas de Carnot, motor naftero y motor diésel

### **Motor naftero – Ciclo Otto**

6 procesos aproximados, incluyendo compresión adiabática, calentamiento a volumen constante, expansión adiabática y expulsión de calor.

### **Motor diésel**

Similar, pero la combustión ocurre a presión casi constante.

### **Máquina de Carnot**

El ciclo más eficiente posible entre dos temperaturas:

* 2 isotermas
* 2 adiabáticas

Nunca alcanza 100% de eficiencia.


---

## 11. ¿Se puede calcular la humedad relativa con temperatura = 30 °C y punto de rocío = 3 °C?

El archivo solo menciona la pregunta; no desarrolla la resolución.
(Tomo nota: solo transcribo, no agrego contenido externo.)

---

## 12. Sustancia con puntos triple/crítico y preguntas de fases

Se dan los valores:

| Característica              | Temperatura (K) | Presión (atm) |
| --------------------------- | --------------- | ------------- |
| Punto triple                | 100             | 0.5           |
| Punto crítico               | 200             | 5             |
| Coexistencia sólido–líquido | 90              | 1             |
| Coexistencia líquido–vapor  | 170             | 3             |

El archivo pide:

* Realizar diagrama P–T.
* Indicar fase a diferentes condiciones.
* Determinar si puede hervir a 150 K.
* Efecto de aumentar presión a 9 K.
* Comparar densidades entre sólido y líquido.

(Solo transcripción; no se resuelven aquí.)

---

## 13. Temperatura, calor y comportamiento inusual del agua

### Temperatura

* Indica si dos cuerpos están en equilibrio térmico.
* Principio Cero: si A y B están en equilibrio con C, entonces están en equilibrio entre sí.
* La temperatura se mide utilizando propiedades que cambian con T (densidad, volumen, conductividad, etc.).

### Calor

* Es **transferencia de energía** por diferencia de temperatura.
* No es una propiedad del cuerpo; es un proceso.

### Comportamiento anómalo del agua

* Entre 0 °C y 4 °C, **el agua se contrae** al calentarse.
* A 4 °C alcanza **máxima densidad**.
* Encima de 4 °C se expande normalmente.

### Calorimetría

* Método experimental para obtener calores específicos.
* Si el sistema está aislado:
  [
  Q_{\text{frío}} = - Q_{\text{caliente}}
  ]

---

## 14. Ebullición y calor latente

* La ebullición ocurre cuando la temperatura del líquido alcanza el **punto de ebullición** a esa presión.
* Durante el cambio de fase, la temperatura se mantiene constante.
* Calor latente = energía requerida para cambiar de fase sin variar T.

---

## 15. Comparación entre gases ideales y reales

### Comportamiento general

* Gas real ≈ comportamiento ideal cuando:

  * **baja presión**,
  * **alta temperatura**.

* Un gas real **puede licuarse** si ( T < T_c ).

* Un gas ideal **nunca** se licua.

### Tres regiones mostradas en el gráfico del archivo:

a. Similar al ideal.
b. Región donde **disminuye volumen sin aumentar presión** (condensación).
c. Zona líquida: muy poco comprensible → gran presión requerida para reducir volumen.

### Punto crítico

* Para ( T > T_c ), la condensación es imposible.

### Conceptos importantes

* **Vapor:** gas con ( T < T_c ).
* **Presión de vapor:** presión del vapor en equilibrio con el líquido a una temperatura dada.
* (\ P = P_v ): coexistencia líquido–vapor.
* (\ P > P_v ): solo líquido.
* (\ P < P_v ): solo vapor.

---

## 16. Verdadero/Falso (con justificación incluida en el archivo)

a. **La transmisión de calor depende del área.**
Verdadero.

b. **Todas las moléculas se dilatan con el calor.**
Falso (el agua entre 0–4 °C es la excepción).

c. **El calor no puede convertirse totalmente en trabajo.**
Verdadero (2a Ley).

d. **Solo el ciclo de Carnot tiene rendimiento 100%.**
Falso.
Ningún ciclo puede tener 100%.

e. **El COP de una bomba de calor es siempre < 1.**
Falso.
Puede ser > 1.

f. **Si se comprime isotérmicamente un gas real a baja T y alta P su presión aumenta sí o sí.**
Falso (puede entrar en condensación y mantenerse constante).

g. **El punto de ebullición varía con la presión atmosférica.**
Verdadero.

h. **Abrir la heladera enfría la casa.**
Falso.
El calor expulsado vuelve al mismo ambiente.

---

## 17. Diagramas P–T de H₂O y CO₂

### Descripción general

Un diagrama P–T indica:

* Regiones sólido, líquido y vapor.
* Curvas de coexistencia.
* Punto triple.
* Punto crítico.

### Interpretación de pendientes (ecuación de Clausius–Clapeyron)

[
\frac{dP}{dT} = \frac{L}{T(V_2 - V_1)}
]

* Depende del calor latente y del cambio de volumen.

### Comparación de sustancias

**H₂O:**

* El hielo tiene **mayor volumen específico** que el agua → pendiente de fusión **negativa**.
* Puede existir como líquido a condiciones normales.

**CO₂:**

* A presión atmosférica **no puede existir como líquido**.
* Sublima (hielo seco).
* Punto crítico a alta presión.

---

## 18. Calor específico del zinc mediante calorimetría

El archivo solo indica:

> *“Halle el calor específico del zinc si se necesitan 300 cal para elevar su temperatura de 20 °C a 50 °C.”*

(Tomo nota: solo transcripción.)

---

## 19. ¿Por qué una papa se cocina más rápido con una aguja metálica?

* La papa normalmente se cocina **de afuera hacia adentro**.
* El centro está aislado por las capas exteriores.
* La aguja metálica es **buen conductor** → lleva calor al centro → mayor uniformidad → se cocina más rápido.

---

## 20. Cortinas pesadas para aislamiento térmico

El aire atrapado entre la cortina y el vidrio **actúa como aislante**:

* En invierno: evita que el calor interior escape.
* En verano: reduce el ingreso de calor exterior.

---

## 21. Intensidad del fuego para cocinar carne carbonizada

* La superficie carbonizada actúa como **aislante térmico**.
* A medida que se quema, el calor penetra menos.
* Por ello se requiere **mayor intensidad de fuego**.

---

## 22. Fenómeno de rehielo (muy importante)

* Ocurre en sustancias que **dilatan al solidificar** (ej: agua).
* A mayor presión → **disminuye el punto de fusión**.
* El ejemplo del archivo: un alambre tensa un bloque de hielo → debajo del alambre el hielo se funde (por aumento de presión) → el agua fluye → luego vuelve a congelarse.
* El alambre termina **atravesando el bloque sin “cortarlo”**.

---

## 23. Fenómeno del hielo seco (CO₂)

* El CO₂ **contrae** al solidificar, por lo que el punto de solidificación **aumenta** con la presión.
* A presión atmosférica existe solo como **sólido o vapor**.
* Al calentarse, **sublima** directamente sin pasar por líquido.

---

## 24. Gas ideal vs real (con recuadro polémico del archivo ya filtrado)

### Gas ideal:

* Moléculas sin volumen.
* Sin fuerzas de atracción.
* Sigue ( pV = nRT ).

### Gas real:

* Moléculas con volumen.
* Con fuerzas atractivas.
* Ecuación de Van der Waals:
  [
  \left(p + \frac{a}{v^2}\right)(v - b) = RT
  ]

---

## 25. Presión de vapor de saturación

Definición:

> Presión a la que coexisten líquido y vapor en equilibrio.

* Para cada temperatura existe una presión de vapor correspondiente.
* En un recipiente cerrado se llega a un equilibrio dinámico.

---

## 26. Verdadero/Falso (segunda tanda, no chequeados según archivo)

a. **La HR es independiente de T.**
Falso.

b. **Por encima del punto triple, la sustancia está en fase gas.**
Falso.

c. **Para CO₂, la temperatura de congelamiento disminuye al aumentar la presión.**
Falso.

d. **La ecuación de Van der Waals solo aplica en cambios de fase.**
Falso.

e. **En el desierto no se necesitan posavasos.**
Falso.

f. **Se puede condensar un gas aumentando presión sin cambiar T.**
Verdadero.

g. **En días húmedos el calor se siente más.**
Verdadero.

---

## 27. Gas real y ecuación de Van der Waals

Un gas real:

* Se observa a **alta presión y baja temperatura**.
* Tiene volumen molecular y fuerzas atractivas.

Ecuación:

[
\left(p + a\frac{n^2}{V^2}\right)(V - nb) = nRT
]

### a) ¿Por qué a grandes volúmenes parece ideal?

* A grandes volúmenes ↓ presión → las correcciones (a) y (b) se vuelven despreciables.

### b) Ordenar He, Ar, Kr según mayor radio atómico

Según parámetro (b):

* **Kr > Ar > He**

---


# **Tercer Coloquio **



## **14. Verdadero y Falso — Justificaciones teóricas**

### **A.**

> La eficiencia nunca puede ser del 100%, ya que siempre existe un (Q_f).

**Verdadero.**
La eficiencia de una máquina térmica es:
[
e = \frac{Q_c - Q_f}{Q_c}
]
Para que (e = 1), debería cumplirse (Q_f = 0), lo cual contradice la segunda ley de la termodinámica.

---

### **B.**

> Carnot tiene eficiencia 100%.

**Falso.**
El ciclo de Carnot es el **máximo teórico** posible, pero **nunca igual a 1**, porque requiere (T_f > 0):
[
e_{Carnot} = 1 - \frac{T_f}{T_c}
]

---

### **C.**

> Abrir la puerta de la heladera enfría un ambiente.

**Falso.**
Un refrigerador extrae calor del interior (tomado como foco frío) y lo libera al ambiente, junto con el trabajo aportado por el compresor.
→ Abrir la puerta solo hace que ese calor vuelva a entrar, aumentando además el calor liberado por el motor.

---

### **D.**

> Si se achica el volumen, la presión aumenta.

**Verdadero.**
Ley de Boyle:
[
PV = nRT \quad (T \text{ constante})
]

---

### **E. Presión de vapor de saturación**

Es la presión en la cual coexisten fase líquida y gaseosa en equilibrio.
Es la presión que tendría un gas en equilibrio con su líquido **a una temperatura dada**.

(Relacionada con el punto de rocío y humedad relativa.)

---

## **15. Ejemplo de cálculo de punto de rocío**

Si la humedad relativa se define como:
[
HR = \frac{P_{sat}(T_{\text{rocío}})}{P_{sat}(T_{\text{amb}})}
]

Y se conoce la tabla de presiones de saturación, se puede usar:

* **Temperatura ambiente:** 30 °C
* **Temperatura del rocío:** aquella en la cual la presión de saturación coincide con la fracción indicada por la HR.

(Este ejercicio dependía de la tabla incluida en el enunciado.)

---

## **16. Más Verdadero/Falso (segunda parte teórica)**

### **A.**

> En conducción, convección y radiación, el área aparece en la fórmula.

**Verdadero.**
En las tres formas de transferencia, el flujo depende del área.

---

### **B.**

> Un cuerpo siempre se expande al calentarse.

**Falso si no se aclara el signo de (\Delta T).**
El cambio de volumen depende de:
[
\Delta V = \beta V_0 \Delta T
]
Si (\Delta T < 0), el volumen disminuye.

---

### **C.**

> La radiación se puede dar en vacío.

**Verdadero.**

---

### **D.**

> El rendimiento puede llegar al 100%.

**Falso.**

---

### **E.**

> El COP de una bomba de calor es siempre menor que 1.

**Falso.**
El coeficiente de performance de bombas de calor puede ser **mayor que 1**:
[
COP = \frac{Q_c}{W}
]

---

### **F.**

> Si disminuye el volumen, aumenta la presión.

**Verdadero.**

---

### **G.**

> Toda sustancia tiene los tres estados en el diagrama de fases.

**Verdadero.**
Todo material posee:

* punto triple
* punto crítico
* regiones de sólido, líquido y vapor

---

## **17. Punto triple, punto crítico y diagramas de fases**

### **Punto triple**

Estado donde **coexisten** las tres fases: sólido + líquido + vapor.

### **Punto crítico**

Temperatura y presión por encima de la cual **no existe superficie de separación líquido–vapor** (densidades iguales).

### **Comportamientos según material**

Ejemplos mencionados:

* **Agua:** el punto de solidificación **baja** al aumentar la presión.
* **CO₂:** el punto de solidificación **sube** al aumentar la presión.

El archivo incluye un **diagrama P–T** donde se observan:

* curva de fusión,
* curva de vaporización,
* curva de sublimación,
* punto triple,
* punto crítico.

---

## **18. Comportamiento de gases reales**

* Para temperaturas **por debajo** de la temperatura crítica, un gas real puede **licuarse** al comprimirse.
* El gráfico de Van der Waals muestra correcciones por:

  * **interacciones intermoleculares** (corrigen presión),
  * **volumen propio de moléculas** (corrigen volumen).

---

## **19. Leyes de la Termodinámica**

### **Ley Cero**

Si A está en equilibrio térmico con C, y B está en equilibrio térmico con C → A y B tienen la misma temperatura.

---

### **Primera Ley**

No es posible obtener trabajo sin consumir una cantidad equivalente de energía.

[
\Delta U = Q - W
]

Imposible crear una máquina de movimiento perpetuo de **primera especie**.

---

### **Segunda Ley**

Tiene dos enunciados equivalentes:

* **Kelvin–Planck:** imposible transformar calor de un único foco completamente en trabajo.
* **Clausius:** imposible que el calor fluya espontáneamente de frío a caliente.

Imposibilidad de máquina de **segunda especie**.

---

### **Tercera Ley**

Imposible alcanzar el cero absoluto en un número finito de operaciones.



---

# **Tercer Coloquio **

## **20. Variación del punto de solidificación según presión**

### **Agua (H₂O)**

* El punto de solidificación **desciende** al aumentar la presión.
* Esto se debe a que el agua **se dilata al congelarse**; aplicar presión favorece el estado líquido.

### **Dióxido de carbono (CO₂)**

* El punto de solidificación **aumenta** al aumentar la presión.
* El CO₂ se **contrae** al solidificar, contrario al agua.

---

## **21. Interpretación de diagramas P–T (presión vs temperatura)**

En los diagramas de fases se observan:

* **Curva de fusión:** separa sólido ⇄ líquido.
* **Curva de vaporización:** separa líquido ⇄ vapor.
* **Curva de sublimación:** separa sólido ⇄ vapor.
* **Punto triple:** intersección de las tres curvas (coexistencia de fases).
* **Punto crítico:** final de la curva líquido–vapor; más allá ya no existe diferencia entre fases.

El archivo incluía imágenes donde se ve:

* El área azul (región líquido–vapor) que desaparece al superar el punto crítico.
* Isotermas que, en gases reales, presentan “bucle” de Van der Waals.
* Las líneas continuas que representan comportamiento real, y líneas suaves idealizadas.

---

## **22. Verdadero/Falso final (conceptos termodinámicos y de fases)**

### **a)**

> A mayor temperatura ambiente, menor humedad relativa (si el contenido de vapor es el mismo).

**Verdadero.**
La humedad relativa depende de la presión de saturación, que aumenta con la temperatura.

---

### **b)**

> Si cambia la presión, puede cambiar la fase de la sustancia.

**Verdadero.**
La fase depende de la combinación (P, T), según el diagrama de fases.

---

### **c)**

> El punto de sublimación disminuye con presión (para toda sustancia).

**Falso en general.**
Depende del material; no todas las sustancias se comportan como el CO₂.

---

### **d)**

> Los efectos de Van der Waals solo importan cerca de la temperatura crítica.

**Falso.**
Las correcciones a la ley de gases ideales existen siempre; solo se vuelven más notorias cuando el gas real se acerca a condiciones donde puede licuarse.

---

### **e)**

> Si el clima es 0% humedad relativa, no transpiramos.

**Falso.**
Transpiramos igual; lo que ocurre es que **la evaporación es extremadamente eficiente**, por lo que el cuerpo se enfría rápidamente.
El sudor puede no notarse porque se evapora de inmediato.

---

### **f)**

> Todo gas real, si se comprime por debajo de su temperatura crítica, terminará licuándose.

**Verdadero.**

---

### **g)**

> Se siente más calor cuando la humedad es alta.

**Verdadero.**
El aire saturado dificulta la evaporación del sudor.

---

## **23. Síntesis general de las Leyes de la Termodinámica**

### **Ley Cero**

Define la temperatura como propiedad de equilibrio térmico.

---

### **Primera Ley (conservación de energía)**

[
\Delta U = Q - W
]
No se puede crear o destruir energía; solo transformarla.

---

### **Segunda Ley (irreversibilidad)**

Dos formulaciones equivalentes:

* **Kelvin–Planck:** no existe máquina térmica 100% eficiente.
* **Clausius:** el calor no fluye espontáneamente de frío → caliente.

---

### **Tercera Ley**

No se puede llegar al cero absoluto en un número finito de transformaciones.

---

# 🧪 Teoría – Resumen General de Termodinámica, Calor y Gases

## Dilatación Térmica

### Dilatación lineal

Cuando aumenta la temperatura de un cuerpo, sus dimensiones se expanden. Para una barra, solo interesa el cambio en longitud.
La variación es proporcional a:

* la longitud inicial,
* la variación de temperatura,
* el coeficiente de dilatación lineal **α**.

**Definición:**

> Variación relativa de la longitud por grado de temperatura.

#### Elemento bimetálico

Dispositivo formado por dos láminas de distintos metales unidas.
Si uno tiene coeficiente mayor, la lámina se curva hacia el lado del coeficiente menor.
La deflexión transversal es mayor que la expansión individual de cada metal.
Se usa en termostatos y termómetros mecánicos.

---

### Dilatación superficial

Para una lámina rectangular de largo **l₀** y ancho **b₀** a temperatura inicial:

[
A = A_0(1 + 2\alpha \Delta T)
]

El coeficiente superficial es **≈ 2α**.

---

### Dilatación volumétrica

Para sólidos:

[
\Delta V = V_0(3\alpha \Delta T)
]

El coeficiente volumétrico es **≈ 3α**.

---

## Cantidad de Calor

El calor no es una sustancia; se mide por el **efecto** que produce.

### Unidades

* **cal/kg**: calor para elevar 1 kg de agua en 1 °C.
* **cal/g** o “caloría gramo”: más usada.
  Las unidades varían levemente con la temperatura del agua.

### Diferencia entre calor y temperatura

La **misma cantidad de calor** aplicada a masas diferentes produce **incrementos distintos** de temperatura.

Ejemplo:
Calentar igual tiempo dos recipientes, uno con más agua que otro:

* ambos reciben la **misma energía**,
* pero la temperatura del recipiente con menos agua sube más.

---

## Equivalente mecánico del calor

Busca relacionar calor con energía mecánica (Joules).
Fue determinado por **Joule**, midiendo cuánta energía mecánica se transforma en calor.

---

## Capacidad calorífica y calor específico

### Capacidad calorífica

[
C = \frac{Q}{\Delta T}
]

Calor necesario para elevar un cuerpo 1 °C.
Unidad: **cal/°C**.

### Calor específico

[
c = \frac{C}{m}
]

Calor necesario para elevar **1 g** de sustancia en **1 °C**.

[
Q = mc\Delta T
]

El agua tiene uno de los valores más altos.

---

## Propagación del Calor

### 1. Conducción

Transferencia mediante colisiones moleculares.
Los metales conducen bien debido a los **electrones libres**.

**Dirección:** siempre desde la zona de mayor temperatura hacia la de menor.

**Ley de conducción:**

[
H = K A \frac{\Delta T}{L}
]

#### Placas compuestas

[
H = A\frac{\Delta T}{\sum \frac{L_i}{K_i}}
]

#### Tubo cilíndrico

[
H = 2\pi L K \frac{\Delta T}{\ln (b/a)}
]

---

### 2. Convección

Transferencia por **movimiento real del fluido**.

* **Forzada:** ventiladores, bombas.
* **Libre:** diferencias de densidad (aire caliente asciende).

---

### 3. Radiación

Transferencia en forma de **ondas electromagnéticas**.
No requiere medio material.

**Ley de Stefan–Boltzmann:**

[
W = e \sigma T^4
]

* **e:** emisividad (0 a 1).
* **σ:** constante de Stefan-Boltzmann.
* **T:** temperatura absoluta.

#### Emisor / Absorbedor ideal (cuerpo negro)

Superficie que absorbe toda la radiación incidente.
Es también el mejor emisor posible.

---

## Cambios de Estado

### Caso del agua

1. **Calentamiento del hielo** hasta 0 °C.
2. **Fusión:**

   * Temperatura constante en 0 °C.
   * Se absorbe calor sin cambio de temperatura.
3. **Calentamiento del agua** hasta 100 °C.
4. **Ebullición:**

   * Temperatura constante en 100 °C.
   * Se absorbe calor de vaporización.
5. Si continúa calentándose vapor **a volumen fijo**, se vuelve **vapor recalentado**.

### Calor latente

[
Q = mL
]

* **L**: calor de transformación (fusión o vaporización).

---

## Trabajo en cambios de volumen

Cuando un líquido hierve en un cilindro cerrado:

* el vapor empuja el émbolo,
* se realiza trabajo externo,
* parte del calor suministrado va a:

  * el aumento de energía interna,
  * el trabajo realizado.

[
Q = \Delta U + W
]

Si la presión no es constante:

[
W = \int_{V_i}^{V_f} P , dV
]

**Interpretación gráfica:**
El trabajo es el área bajo la curva **P–V**.

* Expansión: **W > 0** (el sistema realiza trabajo).
* Compresión: **W < 0** (se realiza trabajo sobre el sistema).

---

## Propiedades de los gases

### Ley de Boyle (isotérmico)

[
P V = \text{cte}
]

Representa hipérbolas en un diagrama PV.

Transformación **reversible** → compresión lenta con intercambio de calor para mantener T constante.

---

### Energía interna del gas

Depende solo de la **temperatura**, no del volumen.

---

### Procesos adiabáticos

[
Q = 0
]

La energía interna cambia debido al trabajo.

---

## Gases reales y van der Waals

Correcciones respecto al gas ideal:

1. **Volumen propio** de las moléculas → se resta **b**.
2. **Fuerzas atractivas** → se añade término **a/v²**.

Para volúmenes grandes, el gas real se aproxima al gas perfecto.

---

## Humedad atmosférica

* **Humedad absoluta:** masa de vapor de agua por unidad de volumen.
* **Presión parcial:** cada gas ejerce presión como si estuviera solo.
* **Vapor saturado:** presión parcial = presión de vapor.
* **Humedad relativa:**

[
HR = 100 \frac{P_{\text{vapor}}}{P_{\text{vapor,sat}}}
]

---

## Leyes de la Termodinámica (resumen)

### Ley cero

Si A está en equilibrio con C, y B también, entonces A y B están en equilibrio entre sí.

---

### Primera ley

[
\Delta E_{\text{int}} = Q + W
]

---

# 🧪 Teoría – Resumen General

## Energía Interna

La **energía interna** es toda la energía asociada a las partículas microscópicas del sistema (átomos y moléculas), vista desde un sistema de referencia donde el centro de masa está en reposo.

Incluye:

* energía cinética microscópica (vibración, rotación, traslación),
* energía potencial intermolecular,
* cambios debidos a compresión/expansión o transferencia de calor.

La energía interna puede cambiar por:

* **calor Q**,
* **trabajo W**,
* o ambos.

---

## Calor

Es la **transferencia de energía** entre un sistema y su entorno debido exclusivamente a una **diferencia de temperatura**.

Al agregar calor sin cambiar energía cinética ni potencial macroscópica, **aumenta la temperatura**.

---

## Capacidad calorífica y calor específico

* **Capacidad calorífica (C):** energía necesaria para elevar la temperatura de un cuerpo 1 °C.
* **Calor específico (c):** capacidad calorífica por unidad de masa.

[
Q = mc\Delta T
]

El calor específico cambia con la temperatura, pero para intervalos pequeños puede considerarse constante.

El **agua** posee uno de los valores más altos, lo que afecta fenómenos climáticos y estabilidad térmica.

---

## Calorimetría

Técnica para medir calor específico.

Método típico:

1. Se calienta una muestra de masa conocida a una temperatura conocida.
2. Se coloca dentro de agua fría con masa conocida.
3. Se mide la temperatura final de equilibrio.
4. Se aplica conservación de energía:

[
Q_{\text{frío}} = - Q_{\text{caliente}}
]

El dispositivo usado se denomina **calorímetro**.

---

## Calor Latente

Durante un **cambio de fase**, la temperatura permanece constante aunque se transfiera energía.

* **Fusión:** sólido → líquido
* **Vaporización:** líquido → gas

Energía requerida:

[
Q = mL
]

donde **L** es el calor latente correspondiente.

El cambio se debe a **reordenamiento molecular**, ruptura o formación de enlaces, sin variación de temperatura.

---

## Mecanismos de transferencia de calor

### Conducción

Transferencia por colisiones microscópicas.

* En sólidos, las partículas vibran más fuerte al elevar la temperatura.
* En metales, participan los **electrones libres**.

Ley de conducción:

[
H = K A \frac{dT}{dx}
]

Donde:

* **H:** potencia de transferencia de calor,
* **K:** conductividad térmica (alta en metales, baja en aislantes),
* **A:** área,
* **dT/dx:** gradiente de temperatura.

---

### Convección

Transferencia por movimiento real de un fluido caliente.

Ejemplos:

* Aire caliente que asciende desde una llama,
* Radiadores que calientan el ambiente,
* Corrientes de convección naturales.

Puede ser:

* **Libre:** por diferencias de densidad,
* **Forzada:** por ventiladores o bombas.

---

### Radiación

Emisión de ondas electromagnéticas debido a la agitación térmica.

Ley de Stefan–Boltzmann:

[
H = \sigma A e T^4
]

Donde:

* **σ:** constante,
* **e:** emisividad (0 a 1),
* **T:** temperatura absoluta.

**Absorbedor ideal (cuerpo negro):**

* absorbe toda la radiación,
* tiene e = 1.

**Reflector ideal:**

* no absorbe nada,
* e = 0.

Un cuerpo está en equilibrio térmico radiativo cuando **absorbe** y **emite** energía al mismo ritmo.

---

## Segunda ley de la Termodinámica

### Planteo básico

Cuando dos cuerpos con diferente temperatura se ponen en contacto térmico:

* la transferencia neta va **del más caliente** al **más frío**,
* nunca ocurre espontáneamente en sentido contrario.

Prohíbe:

* máquinas que conviertan **toda** la energía de calor en trabajo,
* procesos naturales de transferencia de calor hacia temperaturas mayores sin aporte externo.

---

## Máquinas térmicas

Dispositivos que:

1. absorben energía por calor desde un foco caliente,
2. realizan trabajo,
3. expulsan parte del calor a un foco frío.

Ciclo completo ⇒ variación de energía interna = 0.

[
W = Q_h - Q_c
]

### Eficiencia térmica

[
e = \frac{W}{Q_h} = \frac{Q_h - Q_c}{Q_h}
]

El rendimiento sería 100% solo si **Qc = 0**, lo cual es imposible por la segunda ley.

---

## Bombas térmicas y refrigeradores

Funcionan *al revés* que una máquina térmica:

* toman calor de un reservorio frío,
* mediante trabajo mecánico lo expulsan hacia uno caliente.

Ejemplo: aire acondicionado.

No pueden funcionar sin aporte de energía externa.

Ambos sistemas emplean **serpentinas** e intercambiadores de calor.

---

## Procesos reversibles e irreversibles

### Reversibles

* Pueden invertirse recorriendo el mismo camino en el diagrama P–V.
* El sistema permanece en equilibrio termodinámico en todo momento.
* Requieren procesos lentos.

### Irreversibles

* Ocurren rápida o espontáneamente.
* No pueden revertirse sin introducir cambios externos.
* Incluyen fricción, turbulencia, expansión libre, etc.

---

## Máquina de Carnot

La máquina ideal **más eficiente posible** entre dos temperaturas Th y Tc.

Opera mediante:

1. **Expansión isotérmica** a Th
2. **Expansión adiabática** de Th a Tc
3. **Compresión isotérmica** a Tc
4. **Compresión adiabática** de Tc a Th

### Eficiencia de Carnot

[
e = \frac{T_h - T_c}{T_h}
]

Depende solo de las temperaturas, no del gas usado.

**Teorema de Carnot:**
Ninguna máquina real puede ser más eficiente que una de Carnot entre las mismas temperaturas.

---

## Motores de combustión interna

### Motor Diesel

* No usa bujía.
* Comprime aire adiabáticamente hasta temperatura suficiente.
* Se inyecta combustible y arde espontáneamente.
* Primera parte de la expansión ≈ presión constante.
* Luego, expansión adiabática.
* Ciclo: admisión → compresión → combustión → expansión → escape.

### Motor naftero (Otto)

Ciclo dividido en:

1. **Admisión (O → A):** entra mezcla aire–combustible a presión atmosférica.
2. **Compresión (A → B):** compresión adiabática.
3. **Combustión (B → C):** proceso muy corto y casi isocórico.
4. **Expansión (C → D):** adiabática.
5. **Escape (D → A y A → O):** expulsión de gases a presión constante.

### Eficiencia del ciclo Otto

[
e = 1 - \frac{1}{r^{\gamma - 1}}
]

donde

* **r = V₁ / V₂** (relación de compresión),
* **γ** = Cp/Cv.

---

## Polarización Eléctrica (inicio del tema siguiente)

En un medio dieléctrico neutro que se polariza, se produce una **separación de cargas** en cada elemento de volumen ΔV.

Aparece un **momento dipolar eléctrico** asociado a cada elemento.

La **polarización** se define como:

[
\vec P = \lim_{\Delta V \to 0} \frac{\Delta \vec p}{\Delta V}
]

Perfecto, Fran.
Este es el **chunk 3**, que completa el archivo.
Como pediste: **solo contenido, en Markdown, sin agregar nada externo**.

---

# 🧲 Polarización Eléctrica (Chunk final)

## Definición de polarización

Consideremos un pequeño elemento de volumen **ΔV** de un medio dieléctrico eléctricamente neutro.

Cuando el medio se **polariza**, aparece una **separación de cargas positivas y negativas**, lo que produce un **momento dipolar eléctrico** en ese volumen.

### Momento dipolar de ΔV

[
\vec{p}_{\Delta V}
]

Este momento dipolar es el que genera campo eléctrico a distancia.

---

## Polarización del medio

La **polarización** se define como:

[
\vec{P} = \frac{\Delta \vec{p}}{\Delta V}
]

y en el límite macroscópico:

[
\vec{P} = \lim_{\Delta V \to 0} \frac{\Delta \vec{p}}{\Delta V}
]

Es decir, **momento dipolar por unidad de volumen**.

---

# 📘 Otras Leyes y Conceptos Termodinámicos (Resumen complementario)

> Esta sección es el **resumen final** incluido en el archivo, con formulaciones claras.

---

## Ley Cero de la Termodinámica

Si dos cuerpos **A** y **B** están cada uno en equilibrio térmico con un tercer cuerpo **C**, entonces **A y B están en equilibrio térmico entre sí**.

### Conceptos asociados

* **Contacto térmico:** hay intercambio de energía por calor o radiación entre cuerpos.
* **Equilibrio térmico:** no hay intercambio neto de energía; están a la misma temperatura.

---

## Expansión térmica

Cuando aumenta la temperatura → aumenta el volumen.

---

## Primera Ley de la Termodinámica

[
\Delta E_{\text{int}} = Q + W
]

El cambio de energía interna depende solo de los **estados inicial y final**, no del proceso.

---

# 💧 Energía Interna, Calor y Calorimetría

### Energía interna

Energía asociada al movimiento y configuración microscópica.

### Calor

Transferencia de energía por diferencia de temperatura.

### Capacidad calorífica

Energía necesaria para elevar 1 °C una muestra completa.

### Calor específico

[
Q = mc\Delta T
]

Depende del material, puede variar con T, pero se trata como constante para intervalos pequeños.

### Calorimetría

Basada en la conservación de la energía:

[
Q_{\text{frío}} = -Q_{\text{caliente}}
]

---

# ❄️ Calor Latente y Cambios de Fase

Durante cambios de fase:

* la **temperatura no cambia**,
* sí cambia la **energía interna**.

[
Q = \pm mL
]

* **L** de fusión: sólido → líquido
* **L** de vaporización: líquido → gas

---

# 🔥 Transferencia de Calor

## Conducción

[
H = K A \frac{dT}{dx}
]

* Intercambio por colisiones microscópicas.
* Los metales conducen mejor por sus electrones libres.

---

## Convección

Energía transferida por **movimiento** de un fluido caliente.

* libre (natural),
* forzada.

---

## Radiación

[
H = \sigma A e T^4
]

* Ondas electromagnéticas.
* No requiere medio material.
* Emisividad e = absorbencia.

Potencia neta irradiada:

[
H = \sigma A e (T^4 - T_0^4)
]

---

# 🔁 Segunda Ley de la Termodinámica

* El calor fluye espontáneamente **del cuerpo más caliente al más frío**.
* No se puede convertir **toda** la energía de calor en trabajo.
* Impone límites a la **eficiencia** de máquinas térmicas.

---

# 🔧 Máquinas Térmicas

Absorben calor **Qh**, realizan trabajo **W**, expulsan calor **Qc**:

[
W = Q_h - Q_c
]

### Eficiencia térmica

[
e = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h}
]

Nunca puede ser 100%.

---

# ❄️ Bombas térmicas y refrigeradores

Funcionan a la inversa de una máquina térmica:

* extraen calor de un foco frío,
* mediante trabajo lo expulsan a uno caliente.

Ejemplo: aire acondicionado.

---

# 🔄 Procesos reversibles e irreversibles

### Reversibles

* pueden revertirse exactamente,
* ocurren infinitamente lento,
* todo el sistema está en equilibrio.

### Irreversibles

* espontáneos o rápidos,
* incluyen fricción, turbulencia, expansiones libres, etc.

---

# 🌀 Máquina de Carnot

Ciclo ideal reversible entre **Th** y **Tc**.

Secuencia:

1. expansión isotérmica (Th)
2. expansión adiabática
3. compresión isotérmica (Tc)
4. compresión adiabática

### Eficiencia máxima posible

[
e = \frac{T_h - T_c}{T_h}
]

Depende únicamente de las temperaturas.

---

# 🚗 Motores de combustión

## Motor Diesel

* aire comprimido adiabáticamente,
* se inyecta combustible → combustiona por temperatura,
* parte inicial a presión constante.

## Motor naftero (Otto)

### Etapas

1. **Admisión (O → A)**
2. **Compresión adiabática (A → B)**
3. **Combustión isocórica (B → C)**
4. **Expansión adiabática (C → D)**
5. **Escape (D → A → O)**

### Eficiencia del ciclo Otto

[
e = 1 - \frac{1}{r^{\gamma - 1}}
]

donde **r = V₁ / V₂**.
