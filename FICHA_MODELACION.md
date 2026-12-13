# Ficha de Modelación Matemática — Más allá de la Fórmula

## 1. Vínculo con la entrevista laboral
* **Persona entrevistada:** Analista Química.
* **Problemática laboral:** En el laboratorio químico se preparan soluciones todos los días disolviendo un reactivo sólido en agua. Según cuántas muestras haya que analizar, cambia la cantidad de litros que hay que preparar, y la analista necesita calcular rápido cuántos gramos debe pesar en la balanza para mantener la misma concentración sin desperdiciar reactivo.
* **Solución desarrollada:** Una aplicación web (`index.html`, `styles.css`, `app.js`) donde se ingresa la concentración de la receta (en gramos por litro) y los litros a preparar, obteniendo de inmediato los gramos exactos a pesar, la tabla de valores y el gráfico de la función.

---

## 2. Variables, unidades y modelo matemático
*(Nota de modelación: en la entrevista se describe la proporcionalidad directa entre los litros preparados y los gramos de reactivo necesarios; el valor de ejemplo $C = 10\ \text{g/L}$ y el tope de $10\ \text{L}$ corresponden a **supuestos ilustrativos** del laboratorio).*

| Categoría | Símbolo | Significado | Unidad |
| :--- | :---: | :--- | :--- |
| Variable independiente | $V$ | Volumen de solución a preparar | Litros ($\text{L}$) |
| Variable dependiente | $M$ | Masa de producto a pesar en balanza | Gramos ($\text{g}$) |
| Parámetro | $C$ | Concentración de la receta | Gramos por litro ($\text{g/L}$) |

* **Función general:** $M(V) = C \cdot V$
* **Ejemplo con $C = 10\ \text{g/L}$:** $M(V) = 10 \cdot V$
* **Dominio justificado:** $0 < V \le 10\ \text{L}$ (no se preparan volúmenes negativos o nulos, y $10\ \text{L}$ corresponde a la capacidad máxima del bidón de laboratorio).

---

## 3. Demostración de cálculo y tabla de valores
**Ejemplo paso a paso:**
* **Datos:** Concentración $C = 10\ \text{g/L}$, Volumen $V = 4\ \text{L}$.
* **Sustitución:** $M(4) = 10\ \text{g/L} \times 4\ \text{L}$.
* **Resultado:** $M(4) = 40\ \text{g}$.
* **Interpretación:** Para preparar $4$ litros de solución a $10\ \text{g/L}$, la analista debe pesar $40$ gramos de reactivo en la balanza.

| Volumen $V$ ($\text{L}$) | Masa a pesar $M$ ($\text{g}$) |
| :---: | :---: |
| $1$ | $10$ |
| $2$ | $20$ |
| $4$ | $40$ |
| $6$ | $60$ |
| $8$ | $80$ |
| $10$ | $100$ |

---

## 4. Errores evitados por validación
1. **Volumen cero o negativo ($V \le 0$):** se bloquea el cálculo porque no tiene sentido preparar 0 o menos litros.
2. **Volumen superior al bidón ($V > 10\ \text{L}$):** avisa que supera la capacidad del recipiente.
3. **Concentración inválida ($C \le 0$) o campos vacíos:** detiene el cálculo y pide números válidos.

---

## 5. Responsabilidades del equipo
* **Entrevista y contexto laboral:** [Nombre integrante 1]
* **Modelación matemática y ficha:** [Nombre integrante 2]
* **Desarrollo HTML5 / CSS3:** [Nombre integrante 3]
* **Programación JavaScript y pruebas:** [Nombre integrante 4]
