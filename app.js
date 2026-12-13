(() => {
  const MAX_LITERS = 10;
  const MAX_CONC = 200;

  const inputC = document.getElementById("input-c");
  const inputV = document.getElementById("input-v");

  const validationAlert = document.getElementById("validation-alert");
  const resultPanel = document.getElementById("result-panel");
  const resultValue = document.getElementById("result-value");
  const resultSteps = document.getElementById("result-steps");
  const resultInterpretation = document.getElementById("result-interpretation");

  const chartCanvas = document.getElementById("chart-canvas");
  const chartCaption = document.getElementById("chart-caption");
  const valuesTbody = document.getElementById("values-tbody");

  function formatNum(value, decimals = 1) {
    const fixed = Number.isInteger(value) ? value.toString() : value.toFixed(decimals);
    return fixed.replace(".", ",");
  }

  /**
   * Revisa que los datos ingresados sean válidos y estén dentro de los límites.
   */
  function validateInputs(c, v) {
    if (Number.isNaN(c) || Number.isNaN(v)) {
      return "Por favor ingresa números válidos en ambos campos.";
    }
    if (c <= 0 || c > MAX_CONC) {
      return `La concentración C debe ser mayor que 0 y máximo ${MAX_CONC} g/L.`;
    }
    if (v <= 0 || v > MAX_LITERS) {
      return `Los litros a preparar V deben ser mayores que 0 y máximo ${MAX_LITERS} L (capacidad del bidón).`;
    }
    return null;
  }

  /**
   * Calcula los gramos a pesar: M(V) = C * V.
   */
  function computeMass(c, v) {
    return c * v;
  }

  /**
   * Actualiza la tabla de referencia para volúmenes de 1 a 10 litros.
   */
  function renderTable(c, activeV) {
    const volumes = [1, 2, 4, 6, 8, 10];
    valuesTbody.innerHTML = "";

    volumes.forEach((vVal) => {
      const mass = computeMass(c, vVal);
      const row = document.createElement("tr");
      if (Math.abs(vVal - activeV) < 0.001) {
        row.classList.add("active-row");
      }

      row.innerHTML = `
        <td>${formatNum(vVal)} L</td>
        <td>${formatNum(mass)} g</td>
      `;
      valuesTbody.appendChild(row);
    });
  }

  /**
   * Dibuja el gráfico lineal de Masa (g) según Volumen (L).
   */
  function drawChart(c, activeV, activeM) {
    const ctx = chartCanvas.getContext("2d");
    const width = chartCanvas.width;
    const height = chartCanvas.height;

    const pad = { top: 44, right: 32, bottom: 54, left: 72 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const maxM = computeMass(c, MAX_LITERS);
    const yMax = Math.max(10, Math.ceil(maxM / 10) * 10);

    const toPxX = (vVal) => pad.left + (vVal / MAX_LITERS) * plotW;
    const toPxY = (mVal) => pad.top + plotH - (mVal / yMax) * plotH;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    // Título
    ctx.fillStyle = "#0a414e";
    ctx.font = "bold 15px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Modelo M(V) = ${formatNum(c)} · V  (C = ${formatNum(c)} g/L)`, width / 2, 24);

    // Grilla horizontal (eje Y: gramos)
    const ySteps = 5;
    ctx.font = "12px 'Segoe UI', sans-serif";
    for (let i = 0; i <= ySteps; i += 1) {
      const yVal = (yMax / ySteps) * i;
      const py = toPxY(yVal);

      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, py);
      ctx.lineTo(width - pad.right, py);
      ctx.stroke();

      ctx.fillStyle = "#475569";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(formatNum(yVal, 0), pad.left - 8, py);
    }

    // Grilla vertical (eje X: litros de 0 a 10)
    for (let vVal = 0; vVal <= MAX_LITERS; vVal += 2) {
      const px = toPxX(vVal);

      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, pad.top);
      ctx.lineTo(px, pad.top + plotH);
      ctx.stroke();

      ctx.fillStyle = "#475569";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(String(vVal), px, pad.top + plotH + 8);
    }

    // Ejes X e Y
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top);
    ctx.lineTo(pad.left, pad.top + plotH);
    ctx.lineTo(width - pad.right, pad.top + plotH);
    ctx.stroke();

    // Etiquetas de ejes con unidades
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 12.5px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("Volumen a preparar V (Litros)", pad.left + plotW / 2, height - 8);

    ctx.save();
    ctx.translate(18, pad.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText("Masa a pesar M (Gramos)", 0, 0);
    ctx.restore();

    // Recta de la función M(V) = C * V
    ctx.strokeStyle = "#0f5c6e";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(toPxX(0), toPxY(0));
    ctx.lineTo(toPxX(MAX_LITERS), toPxY(maxM));
    ctx.stroke();

    // Líneas punteadas y punto destacado
    const activePxX = toPxX(activeV);
    const activePxY = toPxY(activeM);

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(activePxX, pad.top + plotH);
    ctx.lineTo(activePxX, activePxY);
    ctx.lineTo(pad.left, activePxY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#e67e22";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(activePxX, activePxY, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Etiqueta del punto activo
    const label = `(${formatNum(activeV)} L ; ${formatNum(activeM)} g)`;
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 12px 'Segoe UI', sans-serif";
    ctx.textAlign = activeV > 6.5 ? "right" : "left";
    ctx.textBaseline = activeM > yMax * 0.8 ? "top" : "bottom";
    const offsetX = activeV > 6.5 ? -10 : 10;
    const offsetY = activeM > yMax * 0.8 ? 10 : -8;
    ctx.fillText(label, activePxX + offsetX, activePxY + offsetY);

    chartCaption.textContent =
      `Lectura del gráfico: la recta parte en (0 L, 0 g) y pasa por ${label}. Cada litro extra suma ${formatNum(c)} gramos.`;
  }

  function updateAll() {
    const c = parseFloat(inputC.value);
    const v = parseFloat(inputV.value);

    const errorMessage = validateInputs(c, v);
    if (errorMessage) {
      validationAlert.textContent = errorMessage;
      validationAlert.classList.remove("hidden");
      resultPanel.classList.add("hidden");
      return;
    }

    validationAlert.classList.add("hidden");
    resultPanel.classList.remove("hidden");

    const mass = computeMass(c, v);
    resultValue.textContent = `${formatNum(mass)} g`;
    resultSteps.textContent = `M(${formatNum(v)}) = ${formatNum(c)} g/L × ${formatNum(v)} L = ${formatNum(mass)} g`;
    resultInterpretation.textContent =
      `Interpretación: para preparar ${formatNum(v)} litros de solución de una concentración ${formatNum(c)} de  g/L de reactivo quimico, la analista debe pesar ${formatNum(mass)} gramos de reactivo y aforar con agua hasta llegar a ${formatNum(v)} litros.`;

    renderTable(c, v);
    drawChart(c, v, mass);
  }

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-preset");
      inputC.value = "10";
      if (preset === "small") inputV.value = "2";
      if (preset === "mid") inputV.value = "4";
      if (preset === "max") inputV.value = "10";
      if (preset === "error") inputV.value = "-2";
      updateAll();
    });
  });

  [inputC, inputV].forEach((el) => el.addEventListener("input", updateAll));

  updateAll();
})();
