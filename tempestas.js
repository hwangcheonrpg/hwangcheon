/* tempestas: Crónica (f9) — ventana de juego con lluvia, relámpagos y apariciones. Estilos + fuente omina (game-icons, CC BY 3.0) */
(function () {
  if (!document.getElementById('tm-css')) {
    var st = document.createElement('style');
    st.id = 'tm-css';
    st.textContent = "@font-face{font-family:omina;src:url(data:font/woff2;base64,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) format(\"woff2\");font-display:block}\n.om{font-family:omina;font-style:normal;font-weight:400;line-height:1;display:inline-block}\n.tempestas{--tb:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-bosque-comeback.webp);--tv:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-ventanas-comeback.webp);--ts:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-estacion-comeback.webp);--tg:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-gumiho-comeback.webp);--te:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-eoduksini-comeback.webp);--mx:0;--my:0;--sp:0;--fl:0;position:relative;width:1120px;height:700px;font:11px Arial,Helvetica,sans-serif;color:var(--lux)}\nhtml.abyssus .tempestas{--tb:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-bosque-bn_profundo.webp);--tv:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-ventanas-bn_profundo.webp);--ts:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-estacion-bn_profundo.webp);--tg:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-gumiho-bn_profundo.webp);--te:url(https://cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cronica-eoduksini-bn_profundo.webp)}\nli.row[data-f^=\"/f9-\"]{--tm-a:color-mix(in srgb,var(--rubor) 72%,var(--lux));--tm-m:color-mix(in srgb,var(--lux) 62%,var(--nox));position:relative;height:700px;padding:0;background:none}\nli.row[data-f^=\"/f9-\"] dl.icon{padding:0;background:none;height:700px}\nli.row[data-f^=\"/f9-\"] dd.dterm{float:none;width:auto;padding:0;margin:0}\nli.row[data-f^=\"/f9-\"] dd.dterm>div{margin:0;padding:0}\nli.row[data-f^=\"/f9-\"] dd.dterm>div>br,li.row[data-f^=\"/f9-\"] dd.dterm>div>strong,li.row[data-f^=\"/f9-\"] dd.lastpost br,li.row[data-f^=\"/f9-\"] .last-post-icon{display:none}\n.tm-cap{height:70px;display:flex;align-items:center;justify-content:center;gap:14px;color:var(--rubor)}\n.tm-cap h2{margin:0;font-size:36px;line-height:1;color:var(--littera)}\n.tm-cap .om{font-size:16px}\n.tm-orn{width:190px;height:1px;background:linear-gradient(90deg,transparent,var(--linea))}\n.tm-orn:last-child{background:linear-gradient(90deg,var(--linea),transparent)}\n.tm-sc{position:relative;width:1120px;height:630px;overflow:hidden;background:var(--nox);isolation:isolate}\n.tm-sc>*{position:absolute}\n.tm-sc::before{content:\"\";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(var(--nox),transparent 26%,transparent 72%,var(--nox));opacity:.6}\n.tm-silva{inset:-30px;background:var(--tb) center/cover;transform:translate(calc(var(--mx)*-5px),calc(var(--my)*-3px + var(--sp)*24px));filter:brightness(calc(1 + var(--fl)*.9))}\n.tm-imber{left:0;top:78px;width:1120px;height:310px;pointer-events:none}\n.tm-umbrae{inset:0;transform:translate(calc(var(--mx)*-9px),calc(var(--my)*-5px + var(--sp)*16px))}\n.tm-umbra{position:absolute;background:center/contain no-repeat;opacity:0;transform-origin:50% 100%;filter:brightness(calc(1 + var(--fl)*1.4))}\n.tm-umbra.tm-gumiho{left:238px;top:149px;width:443px;height:481px;background-image:var(--tg)}\n.tm-umbra.tm-eoduksini{left:437px;top:33px;width:373px;height:389px;background-image:var(--te);transform-origin:50% 0}\n.tm-fulgur{left:0;top:78px;width:1120px;height:310px;pointer-events:none;background:radial-gradient(ellipse at 50% 15%,var(--lux),transparent 75%);mix-blend-mode:screen;opacity:calc(var(--fl)*.75)}\n.tm-prope{inset:0;transform:translate(calc(var(--mx)*-14px),calc(var(--my)*-7px)) scale(1.04);pointer-events:none}\n.tm-prope>div{position:absolute}\n.tm-vitrum{left:22px;top:104px;width:1098px;height:262px;background:var(--tv) 0 0/100% 100%}\n.tm-statio{inset:0;background:var(--ts) 0 0/100% 100%}\n.tm-lumen{inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 35%,var(--lux),transparent 70%);mix-blend-mode:soft-light;opacity:calc(var(--fl)*.5)}\n.tm-tactus{z-index:2}\n.tm-tactus.tm-gumiho{left:250px;top:158px;width:340px;height:207px}\n.tm-tactus.tm-eoduksini{left:466px;top:104px;width:304px;height:261px}\n.tm-tactus:not(.tm-vis){pointer-events:none}\n.tm-p{position:relative;background:linear-gradient(90deg,color-mix(in srgb,var(--nox) 82%,transparent),color-mix(in srgb,var(--nox) 55%,transparent));border:1px solid var(--taenia);color:var(--lux)}\n.tm-p::after{content:\"\";position:absolute;inset:0;background:var(--sordes);mix-blend-mode:var(--misce);opacity:.3;pointer-events:none}\n.tempestas a,li.row[data-f^=\"/f9-\"] a{color:var(--lux);text-decoration:none}\n.tm-sub{z-index:3;left:410px;top:52px;width:300px;display:flex;justify-content:center;align-items:center;gap:10px;font-size:9px;font-weight:700;letter-spacing:3px;color:var(--lux)}\n.tm-sub .om{color:var(--tm-a);font-size:11px}\nli.row[data-f^=\"/f9-\"] h3.hierarchy{position:absolute;z-index:3;left:410px;top:80px;width:300px;margin:0;padding:0;text-align:center}\nli.row[data-f^=\"/f9-\"] a.forumtitle{font:36px/1 Hwangcheon,Arial,sans-serif;color:var(--lux)}\n.tm-menu{z-index:3;right:14px;top:14px;display:flex;gap:6px}\n.tm-menu span{width:52px;height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:7px;font-weight:700;letter-spacing:.5px;opacity:.6}\n.tm-menu .om{font-size:19px}\n.tm-menu span::before{content:\"\\e932\";font:8px omina;position:absolute;right:3px;top:3px;color:var(--tm-a)}\n.tm-iter{z-index:3;right:14px;top:74px;width:290px;display:flex;flex-direction:column;gap:6px}\n.tm-iter a{display:grid;grid-template-columns:34px 1fr;column-gap:10px;padding:8px 10px;border-right:2px solid var(--rubor)}\n.tm-iter .om{grid-row:span 3;align-self:center;width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-size:19px;border:1px solid var(--taenia);border-radius:50%;color:var(--tm-a)}\n.tm-iter em{font-style:normal;font-size:8px;font-weight:700;letter-spacing:2px;color:var(--tm-a)}\n.tm-iter strong{font-size:10.5px;letter-spacing:.3px}\n.tm-iter small{font-size:9px;color:var(--tm-m);margin-top:2px}\nli.row[data-f^=\"/f9-\"] dd.lastpost{position:absolute;z-index:3;left:14px;top:84px;width:280px;height:66px;margin:0;padding:0 10px 0 76px;box-sizing:border-box;background:linear-gradient(90deg,color-mix(in srgb,var(--nox) 82%,transparent),transparent);border:0;font-size:9px;color:var(--tm-m);text-transform:uppercase;font-weight:700}\nli.row[data-f^=\"/f9-\"] dd.lastpost>span:not(.lastpost-avatar){display:flex;flex-direction:column;justify-content:center;height:66px;overflow:hidden;white-space:nowrap}\nli.row[data-f^=\"/f9-\"] dd.lastpost>span>a:not(.last-post-icon){order:1;color:var(--lux);overflow:hidden;text-overflow:ellipsis;font-size:9.5px;margin-top:3px}\nli.row[data-f^=\"/f9-\"] dd.lastpost strong{order:-1;font-size:12px;margin-bottom:3px}\nli.row[data-f^=\"/f9-\"] dd.lastpost strong a{overflow:hidden;text-overflow:ellipsis;display:block}\nli.row[data-f^=\"/f9-\"] .lastpost-avatar{position:absolute;left:0;top:0;width:62px;height:62px;border:2px solid var(--taenia);border-radius:50%;overflow:hidden;background:var(--nox)}\nli.row[data-f^=\"/f9-\"] .lastpost-avatar img{width:100%;height:100%;object-fit:cover;object-position:center}\nli.row[data-f^=\"/f9-\"] dd.topics,li.row[data-f^=\"/f9-\"] dd.posts{position:absolute;z-index:3;left:90px;width:204px;height:12px;margin:0;padding:0;border:0;display:flex;align-items:center;gap:6px;font-size:9px;font-weight:700;color:var(--lux)}\nli.row[data-f^=\"/f9-\"] dd.topics{top:154px}\nli.row[data-f^=\"/f9-\"] dd.posts{top:169px}\nli.row[data-f^=\"/f9-\"] dd.topics dfn,li.row[data-f^=\"/f9-\"] dd.posts dfn{order:-2;display:block;width:58px;font-style:normal;font-size:8px;letter-spacing:1px;text-transform:uppercase;color:var(--tm-m)}\nli.row[data-f^=\"/f9-\"] dd.topics::before,li.row[data-f^=\"/f9-\"] dd.posts::before{content:\"\";order:-1;flex:1;height:5px;background:linear-gradient(90deg,var(--cruor),var(--rubor));border:1px solid var(--taenia)}\nli.row[data-f^=\"/f9-\"] dd.posts::before{background:linear-gradient(90deg,var(--stramen),var(--pallor))}\n.tm-medidor{z-index:3;left:14px;top:200px;width:112px;height:112px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}\n.tm-radar{inset:8px;position:absolute;border-radius:50%;border:1px solid var(--taenia);background:conic-gradient(from calc(var(--rot,0)*1deg),color-mix(in srgb,var(--tm-a) 70%,transparent),transparent 22%),repeating-radial-gradient(circle,transparent 0 13px,var(--taenia) 13px 14px)}\n.tm-lectio{position:relative;font-size:22px;line-height:1}\n.tm-medidor small{position:relative;font-size:7px;font-weight:700;letter-spacing:2px;color:var(--tm-m);margin-top:3px}\n.tm-status{position:relative;font-style:normal;font-size:7px;font-weight:700;letter-spacing:1px;margin-top:2px}\n.tm-alerta .tm-lectio,.tm-alerta .tm-status{color:var(--tm-a)}\n.tm-ficha{z-index:4;width:226px;padding:14px 14px 12px;box-sizing:border-box;opacity:0;transition:opacity .35s;pointer-events:none;border-left:2px solid var(--tm-a)}\n.tm-ficha.tm-gumiho{left:596px;top:150px}\n.tm-ficha.tm-eoduksini{left:222px;top:120px}\n.tm-ficha.tm-on{opacity:1}\n.tm-ficha>.om{float:right;font-size:26px;color:var(--tm-a)}\n.tm-ficha h3{margin:0;font-size:26px;line-height:1;color:var(--lux)}\n.tm-ficha small{display:block;font-size:8px;font-weight:700;letter-spacing:2px;color:var(--tm-a);margin:4px 0 8px}\n.tm-ficha p{margin:0 0 10px;font-size:10.5px;line-height:1.5;color:var(--lux)}\n.tm-pistas{display:flex;align-items:center;gap:6px;font-size:8px;font-weight:700;letter-spacing:2px;color:var(--tm-m)}\n.tm-pistas .om{width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:12px;border:1px solid var(--taenia)}\n.tm-acta{z-index:3;left:330px;bottom:30px;width:460px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px}\n.tm-acta p{margin:0;padding:3px 10px;font-size:10px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--nox) 70%,transparent) 20%,color-mix(in srgb,var(--nox) 70%,transparent) 80%,transparent);text-align:center}\n.tm-acta em{font-style:normal;font-size:8px;font-weight:700;letter-spacing:1.5px;color:var(--tm-a);margin-right:8px}\n.tm-acta .tm-aviso{color:var(--vena)}\n.tm-arcus{z-index:3;left:18px;bottom:16px;display:grid;grid-template-columns:auto auto;column-gap:12px;align-items:end}\n.tm-arcus small{grid-column:1;font-size:8px;font-weight:700;letter-spacing:2px;color:var(--tm-m)}\n.tm-arcus>b{grid-column:1;grid-row:2/4;font-size:48px;line-height:.9;color:var(--lux)}\n.tm-arcus span{grid-column:2;display:flex;align-items:center;gap:6px;font-size:8px;font-weight:700;letter-spacing:1.5px}\n.tm-arcus span .om{font-size:12px;color:var(--tm-a)}\n.tm-dies{z-index:3;left:0;bottom:0;width:1120px;height:3px;background:var(--taenia)}\n.tm-dies b{display:block;height:3px;width:0;background:var(--tm-a)}\n.tm-porta{z-index:3;right:22px;bottom:22px;width:92px;height:92px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:8px;font-weight:700;letter-spacing:2px;background:radial-gradient(circle,color-mix(in srgb,var(--rubor) 55%,var(--nox)),var(--nox) 72%);border:1px solid var(--taenia);outline:1px solid var(--taenia);outline-offset:6px}\n.tm-porta .om{font-size:32px}\n.tm-ictus{z-index:3;right:132px;bottom:30px;width:38px;height:38px;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:17px;color:var(--lux)}\n.quies .tm-ictus{display:none}";
    document.head.appendChild(st);
  }

  function init() {
    var sc = document.querySelector('.tempestas .tm-sc');
    if (!sc || sc.tmListo) return;
    sc.tmListo = 1;
    var root = sc.parentNode, H = document.documentElement;
    var q = function (s) { return sc.querySelector(s); };
    var quieto = function () { return H.classList.contains('quies'); };

    /* hora de la isla (Chile) y barra del día */
    var horaEl = q('.tm-hora'), dia = q('.tm-dies b');
    function hora() {
      var p = new Intl.DateTimeFormat('es-CL', { timeZone: 'America/Santiago', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var h = 0, m = 0;
      p.forEach(function (x) { if (x.type === 'hour') h = +x.value % 24; if (x.type === 'minute') m = +x.value; });
      horaEl.textContent = (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
      dia.style.width = ((h * 60 + m) / 14.4).toFixed(2) + '%';
    }
    hora();
    setInterval(hora, 30000);

    /* lluvia y rayos */
    var cv = document.createElement('canvas');
    cv.className = 'tm-imber';
    cv.width = 1120; cv.height = 310;
    sc.insertBefore(cv, q('.tm-fulgur'));
    var cx = cv.getContext('2d');
    var gotas = [];
    for (var i = 0; i < 170; i++) gotas.push({ x: Math.random() * 1180, y: Math.random() * 310, l: 10 + Math.random() * 22, v: .7 + Math.random() * .6, a: .12 + Math.random() * .3 });
    var rayo = null, colLluvia = '#e4e1de';
    function nuevoRayo() {
      var x = 160 + Math.random() * 800, y = 0, pts = [[x, y]], ramas = [];
      while (y < 110 + Math.random() * 70) {
        x += (Math.random() - .5) * 46; y += 8 + Math.random() * 16; pts.push([x, y]);
        if (Math.random() < .22) {
          var bx = x, by = y, b = [[bx, by]], d = Math.random() < .5 ? -1 : 1;
          for (var k = 0; k < 4; k++) { bx += d * (6 + Math.random() * 18); by += 6 + Math.random() * 12; b.push([bx, by]); }
          ramas.push(b);
        }
      }
      return [pts].concat(ramas);
    }
    function dibujar(dt) {
      cx.clearRect(0, 0, 1120, 310);
      cx.strokeStyle = colLluvia;
      cx.lineWidth = 1;
      for (var i = 0; i < gotas.length; i++) {
        var g = gotas[i];
        g.y += g.v * dt; g.x -= g.v * dt * .18;
        if (g.y > 320) { g.y = -g.l; g.x = Math.random() * 1180; }
        cx.globalAlpha = g.a;
        cx.beginPath(); cx.moveTo(g.x, g.y); cx.lineTo(g.x + g.l * .18, g.y - g.l); cx.stroke();
      }
      if (rayo && fl > .15) {
        cx.globalAlpha = Math.min(1, fl * 1.2);
        rayo.forEach(function (lin, n) {
          cx.lineWidth = n ? 1 : 2.2;
          cx.beginPath();
          lin.forEach(function (p, j) { if (j) cx.lineTo(p[0], p[1]); else cx.moveTo(p[0], p[1]); });
          cx.stroke();
        });
      }
      cx.globalAlpha = 1;
    }

    /* criaturas */
    var umbras = { gumiho: q('.tm-umbra.tm-gumiho'), eoduksini: q('.tm-umbra.tm-eoduksini') };
    var tactus = { gumiho: q('.tm-tactus.tm-gumiho'), eoduksini: q('.tm-tactus.tm-eoduksini') };
    var fichas = { gumiho: q('.tm-ficha.tm-gumiho'), eoduksini: q('.tm-ficha.tm-eoduksini') };
    var visible = null, ultimo = 'eoduksini', mirando = null, golpes = 0;
    var med = q('.tm-medidor'), lectio = q('.tm-lectio'), status = q('.tm-status'), acta = q('.tm-acta');
    function nota(tag, txt, aviso) {
      var p = document.createElement('p');
      p.innerHTML = '<em>' + tag + '</em>';
      p.appendChild(document.createTextNode(txt));
      if (aviso) p.className = 'tm-aviso';
      acta.appendChild(p);
      while (acta.children.length > 3) acta.removeChild(acta.firstChild);
    }
    function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
    function mostrar(n, quieta) {
      var u = umbras[n];
      u.style.transition = 'none';
      u.style.transform = 'scale(1)';
      u.style.opacity = quieta ? '.85' : '1';
      tactus[n].classList.add('tm-vis');
      visible = n; ultimo = n;
      if (!quieta) {
        u.offsetWidth;
        u.style.transition = 'transform 11s linear';
        u.style.transform = 'scale(1.05)';
        nota('AVISO', azar(['Algo se mueve detrás del vidrio.', 'Hay alguien entre los árboles.', 'El medidor no deja de sonar.']), 1);
      }
    }
    function ocultar(silencio) {
      if (!visible) return;
      var u = umbras[visible];
      u.style.transition = 'none';
      u.style.opacity = '0';
      tactus[visible].classList.remove('tm-vis');
      fichas[visible].classList.remove('tm-on');
      visible = null;
      if (!silencio) nota('AVISO', azar(['La silueta ya no está.', 'Lo que estaba afuera se fue, por ahora.']), 1);
    }
    Object.keys(tactus).forEach(function (n) {
      tactus[n].addEventListener('mouseenter', function () {
        if (visible !== n) return;
        mirando = n;
        fichas[n].classList.add('tm-on');
        if (n === 'eoduksini' && !quieto()) {
          umbras[n].style.transition = 'transform 7s ease-out';
          umbras[n].style.transform = 'scale(1.14)';
        }
      });
      tactus[n].addEventListener('mouseleave', function () {
        mirando = null;
        fichas[n].classList.remove('tm-on');
        if (n === 'eoduksini' && visible === n && !quieto()) {
          umbras[n].style.transition = 'transform 1.4s ease-in';
          umbras[n].style.transform = 'scale(1)';
        }
      });
    });

    /* relámpago: la criatura aparece o se va en el momento de más luz */
    var fl = 0, golpe = null, proximo = 0;
    var curva = [[0, 0], [40, 1], [110, .22], [170, .85], [260, .3], [950, 0]];
    function relampago() {
      if (golpe !== null || quieto()) return;
      golpe = 0; golpes++;
      rayo = nuevoRayo();
    }
    function enPico() {
      if (visible) {
        if (!mirando) ocultar();
      } else if (golpes === 2 || Math.random() < .55) {
        mostrar(ultimo === 'gumiho' ? 'eoduksini' : 'gumiho');
      } else {
        nota('CLIMA', azar(['Un relámpago cruza el cielo.', 'Truena sobre el bosque.', 'La luz se corta un segundo.']));
      }
    }
    q('.tm-ictus').addEventListener('click', function () { relampago(); proximo = Math.max(proximo, 5000); });

    /* parallax con el mouse y al bajar */
    var mx = 0, my = 0, tx = 0, ty = 0, sp = 0, rot = 0, vals = {};
    sc.addEventListener('mousemove', function (e) {
      var r = sc.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2;
      ty = ((e.clientY - r.top) / r.height - .5) * 2;
    });
    sc.addEventListener('mouseleave', function () { tx = ty = 0; });
    function fijar(k, v) {
      if (Math.abs((vals[k] || 0) - v) < .002 && vals[k] !== undefined) return;
      vals[k] = v; root.style.setProperty(k, v.toFixed(3));
    }

    /* medidor */
    var lect = 0;
    setInterval(function () {
      var obj = visible ? (mirando ? 5 : 3.8 + Math.random() * 1.1) : .1 + Math.random() * .5;
      lect += (obj - lect) * .6;
      lectio.textContent = lect.toFixed(1);
      status.textContent = visible ? 'PRESENCIA' : 'CALMA';
      med.classList.toggle('tm-alerta', !!visible);
    }, 350);

    /* bucle: solo cuando la escena se ve y el movimiento está activo */
    var enVista = false, previo = 0, corriendo = false, estabaQuieto = null;
    function paso(t) {
      var dt = previo ? Math.min(t - previo, 60) : 16;
      previo = t;
      if (!enVista || document.hidden || quieto()) { corriendo = false; previo = 0; return; }
      if (golpe !== null) {
        var g0 = golpe; golpe += dt;
        if (g0 < 40 && golpe >= 40) enPico();
        var v = 0;
        for (var i = 1; i < curva.length; i++) {
          if (golpe <= curva[i][0]) { var a = curva[i - 1], b = curva[i]; v = a[1] + (b[1] - a[1]) * (golpe - a[0]) / (b[0] - a[0]); break; }
        }
        fl = v;
        if (golpe >= 950) { golpe = null; fl = 0; rayo = null; proximo = (visible ? 7000 : 6000) + Math.random() * 7000; }
      } else {
        proximo -= dt;
        if (proximo <= 0) relampago();
      }
      mx += (tx - mx) * .06; my += (ty - my) * .06;
      var r = sc.getBoundingClientRect(), ih = innerHeight;
      sp = Math.max(-1, Math.min(1, (r.top + r.height / 2 - ih / 2) / (ih / 2 + r.height / 2)));
      rot = (rot + dt * .12) % 360;
      fijar('--mx', mx); fijar('--my', my); fijar('--sp', sp); fijar('--fl', fl);
      med.style.setProperty('--rot', rot.toFixed(1));
      dibujar(dt / 16);
      requestAnimationFrame(paso);
    }
    function arrancar() {
      var qu = quieto();
      colLluvia = getComputedStyle(root).getPropertyValue('--lux').trim() || colLluvia;
      if (qu !== estabaQuieto) {
        estabaQuieto = qu;
        if (qu) {
          ['--mx', '--my', '--sp', '--fl'].forEach(function (k) { root.style.setProperty(k, 0); vals[k] = 0; });
          cx.clearRect(0, 0, 1120, 310);
          golpe = null; fl = 0;
          ocultar(1);
          mostrar(Math.random() < .5 ? 'gumiho' : 'eoduksini', 1);
        } else {
          ocultar(1);
          golpes = 0; proximo = 2500;
        }
      }
      if (!corriendo && enVista && !document.hidden && !qu) { corriendo = true; requestAnimationFrame(paso); }
    }
    new IntersectionObserver(function (e) { enVista = e[0].isIntersecting; arrancar(); }).observe(sc);
    document.addEventListener('visibilitychange', arrancar);
    setInterval(arrancar, 1000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
