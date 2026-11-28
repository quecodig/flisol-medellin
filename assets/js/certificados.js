/* ==========================================================================
   FLISoL Medellín - Generador y validador estático de certificados
   100% compatible con GitHub Pages (sin PHP ni backend).
   ========================================================================== */

(function () {
  const SALT = 'flisolmedellin';

  const ROLE_PHRASES = {
    ASISTENTE: 'Por su valiosa participación como ASISTENTE',
    PONENTE: 'Por su destacada participación como PONENTE',
    VOLUNTARIO: 'Por su invaluable aporte como VOLUNTARIO(A)',
    PATROCINADOR: 'Por su generoso respaldo como PATROCINADOR / ALIADO',
    ORGANIZADOR: 'Por su dedicación en el EQUIPO ORGANIZADOR'
  };

  function normalizeId(raw) {
    return raw.trim().toLowerCase().replace(/\s+/g, '');
  }

  // SHA-256 nativo con Web Crypto API y respaldo puro JS (para contextos no HTTPS)
  async function sha256Hex(message) {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(message);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    return sha256Fallback(message);
  }

  function sha256Fallback(ascii) {
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const utf8 = unescape(encodeURIComponent(ascii));
    const bitLength = utf8.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    const padded = utf8 + '\x80';
    let padLen = padded.length;
    while (padLen % 64 !== 56) padLen++;
    for (let i = 0; i < padLen; i++) {
      const ch = i < padded.length ? padded.charCodeAt(i) : 0;
      words[i >> 2] |= ch << ((3 - i) % 4) * 8;
    }
    words[words.length] = (bitLength / maxWord) | 0;
    words[words.length] = bitLength;

    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }

    for (let i = 0; i < 8; i++) {
      for (let j = 3; j >= 0; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, currentY);
        line = words[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, currentY);
    return currentY;
  }

  function loadLogo(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function renderCertificate(canvas, record) {
    const W = 1600;
    const H = 1131;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Fondo oscuro con brillo sutil en ámbar
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#0a0a0f');
    bgGrad.addColorStop(0.5, '#13131b');
    bgGrad.addColorStop(1, '#08080c');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.5, H * 0.25, 40, W * 0.5, H * 0.35, 760);
    glow.addColorStop(0, 'rgba(255, 166, 70, 0.16)');
    glow.addColorStop(1, 'rgba(255, 166, 70, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Marcos decorativos
    ctx.strokeStyle = '#ffa646';
    ctx.lineWidth = 5;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(62, 62, W - 124, H - 124);

    // Esquinas acentuadas
    ctx.fillStyle = '#ffa646';
    const corner = 24;
    ctx.fillRect(42, 42, corner, 6);
    ctx.fillRect(42, 42, 6, corner);
    ctx.fillRect(W - 42 - corner, 42, corner, 6);
    ctx.fillRect(W - 48, 42, 6, corner);
    ctx.fillRect(42, H - 48, corner, 6);
    ctx.fillRect(42, H - 42 - corner, 6, corner);
    ctx.fillRect(W - 42 - corner, H - 48, corner, 6);
    ctx.fillRect(W - 48, H - 42 - corner, 6, corner);

    // Logo oficial
    const logo = await loadLogo('../assets/img/logo.png');
    if (logo) {
      const targetH = 110;
      const targetW = (logo.naturalWidth / logo.naturalHeight) * targetH;
      ctx.drawImage(logo, (W - targetW) / 2, 95, targetW, targetH);
    }

    ctx.textAlign = 'center';

    // Encabezado
    ctx.fillStyle = '#ffa646';
    ctx.font = '600 24px Jost, sans-serif';
    ctx.fillText('FESTIVAL LATINOAMERICANO DE INSTALACIÓN DE SOFTWARE LIBRE', W / 2, 260);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 72px "Bebas Neue", Impact, sans-serif';
    ctx.fillText('CERTIFICADO DE PARTICIPACIÓN', W / 2, 345);

    ctx.fillStyle = '#cfd3da';
    ctx.font = '400 26px Jost, sans-serif';
    ctx.fillText('La comunidad FLISoL Medellín otorga el presente reconocimiento a:', W / 2, 420);

    // Nombre del participante
    ctx.fillStyle = '#ffa646';
    const nameSize = record.nombre.length > 34 ? 54 : 68;
    ctx.font = `700 ${nameSize}px Jost, sans-serif`;
    ctx.fillText(record.nombre, W / 2, 520);

    // Línea separadora bajo nombre
    ctx.strokeStyle = 'rgba(255, 166, 70, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.22, 552);
    ctx.lineTo(W * 0.78, 552);
    ctx.stroke();

    // Rol y descripción
    const rolePhrase = ROLE_PHRASES[record.tipo] || `Por su participación como ${record.tipo}`;
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 32px Jost, sans-serif';
    ctx.fillText(`${rolePhrase} en FLISoL Medellín ${record.anio}`, W / 2, 622);

    let nextY = 678;
    if (record.detalle) {
      ctx.fillStyle = '#cfd3da';
      ctx.font = 'italic 28px Jost, sans-serif';
      nextY = wrapText(ctx, `Actividad: "${record.detalle}"`, W / 2, nextY, W - 260, 40) + 52;
    } else {
      ctx.fillStyle = '#cfd3da';
      ctx.font = '400 25px Jost, sans-serif';
      nextY = wrapText(
        ctx,
        'Promoviendo el uso, estudio, modificación y difusión del software libre y el conocimiento abierto.',
        W / 2,
        nextY,
        W - 300,
        36
      ) + 54;
    }

    ctx.fillStyle = '#939aa6';
    ctx.font = '500 24px Jost, sans-serif';
    ctx.fillText(`${record.fecha || `Edición ${record.anio}`}  |  ${record.sede || 'Medellín, Colombia'}`, W / 2, Math.min(nextY, 790));

    // Firmas comunitarias
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(260, 935);
    ctx.lineTo(660, 935);
    ctx.moveTo(940, 935);
    ctx.lineTo(1340, 935);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '600 24px Jost, sans-serif';
    ctx.fillText('Coordinación FLISoL Medellín', 460, 972);
    ctx.fillText('Comunidad de Software Libre', 1140, 972);

    ctx.fillStyle = '#939aa6';
    ctx.font = '400 19px Jost, sans-serif';
    ctx.fillText('flisolmedellin.org', 460, 1002);
    ctx.fillText('flisol.info/Colombia', 1140, 1002);

    // Código verificable
    ctx.fillStyle = 'rgba(255, 166, 70, 0.85)';
    ctx.font = '500 18px monospace';
    ctx.fillText(`Código de verificación: ${record.codigo}`, W / 2, 1058);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('cert-form');
    const resultBox = document.getElementById('cert-result');
    const modal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('cert-modal-title');
    const modalSub = document.getElementById('cert-modal-sub');
    const closeBtn = document.getElementById('cert-modal-close');
    const dismissBtn = document.getElementById('cert-modal-dismiss');
    const canvas = document.getElementById('cert-canvas');
    const downloadBtn = document.getElementById('cert-download-btn');
    const printBtn = document.getElementById('cert-print-btn');

    if (!form) return;

    let currentRecord = null;

    const openModal = () => {
      if (!modal) return;
      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('open'));
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      if (!modal) return;
      modal.classList.remove('open');
      document.body.style.overflow = '';
      window.setTimeout(() => {
        if (!modal.classList.contains('open')) modal.hidden = true;
      }, 220);
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (dismissBtn) dismissBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        closeModal();
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const ident = document.getElementById('identificador').value.trim();
      const tipo = document.getElementById('tipo').value.trim().toUpperCase();
      const anio = document.getElementById('anio').value.trim();

      const index = Array.isArray(window.FLISOL_CERTIFICADOS) ? window.FLISOL_CERTIFICADOS : [];
      const payload = `${anio}|${tipo}|${normalizeId(ident)}|${SALT}`;
      const digest = await sha256Hex(payload);
      const match = index.find((item) => item.hash === digest);

      resultBox.hidden = false;
      resultBox.classList.remove('is-error', 'is-success');

      if (match) {
        currentRecord = match;
        resultBox.classList.add('is-success');
        resultBox.innerHTML =
          `<strong>Certificado verificado:</strong> ${match.nombre} (${match.tipo}, ${match.anio}) - Código <code>${match.codigo}</code>.` +
          `<div style="margin-top: 12px;"><button type="button" class="btn btn-outline" id="cert-reopen-btn">Ver certificado de nuevo</button></div>`;
        const reopenBtn = document.getElementById('cert-reopen-btn');
        if (reopenBtn) reopenBtn.addEventListener('click', openModal);

        if (modalTitle) modalTitle.textContent = match.nombre;
        if (modalSub) modalSub.textContent = `${match.tipo} - FLISoL Medellín ${match.anio} | Código: ${match.codigo}`;

        await renderCertificate(canvas, match);
        openModal();
      } else {
        currentRecord = null;
        closeModal();
        const subject = encodeURIComponent(`Consulta de certificado FLISoL Medellín ${anio} (${tipo})`);
        const body = encodeURIComponent(
          `Hola equipo de FLISoL Medellín,\n\nNo encontré mi certificado y solicito revisión con estos datos:\n- Correo o documento: ${ident}\n- Tipo: ${tipo}\n- Año: ${anio}\n\nMuchas gracias.`
        );
        const mailto = `mailto:flisolmedellinofficial@gmail.com?subject=${subject}&body=${body}`;
        resultBox.classList.add('is-error');
        resultBox.innerHTML =
          `<strong>No encontramos un certificado</strong> con ese correo o documento, tipo y año.<br><br>` +
          `Verifica que hayas ingresado los mismos datos de tu registro, o escríbenos para revisarlo:<br><br>` +
          `<a class="btn btn-primary" href="${mailto}">Solicitar revisión por correo</a>`;
      }
    });

    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        if (!currentRecord || !canvas) return;
        const safeName = currentRecord.nombre
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        const link = document.createElement('a');
        link.download = `certificado-flisol-medellin-${currentRecord.anio}-${safeName || 'participante'}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  });
})();
