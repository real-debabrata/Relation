const $ = id => document.getElementById(id);
const PY = (async () => { const py = await loadPyodide(); py.runPython($('py').textContent); return py; })();
function chapter(c) {
  let h = `<p class="crumb"><a href="../index.html">All chapters</a> / ${c.t}</p><h1>${c.t}</h1><p class="sub">${c.d}</p><section class="panel"><div class="grid">`;
  for (const [id, l, ty, v] of c.f) h += ty == 'c' ? `<div><label class="ck"><input type="checkbox" id="${id}" ${v ? 'checked' : ''}> ${l}</label></div>` : `<div><label for="${id}">${l}</label>${ty == 'a' ? `<textarea id="${id}">${v}</textarea>` : `<input type="text" id="${id}" value="${v}">`}</div>`;
  h += `</div><div class="row"><button class="go" id="go">Solve</button>${(c.ex || []).map((e, i) => `<button type="button" data-e="${i}">${e[0]}</button>`).join('')}<button type="button" id="pr">Print / Save PDF</button><span id="st"></span></div><p class="note">${c.h}</p></section><section id="out" aria-live="polite"></section>`;
  $('app').innerHTML = h;
  PY.then(() => $('st') && ($('st').textContent = 'Python ready.'), () => $('st') && ($('st').textContent = 'Could not load Python. Check your internet connection and reload.'));
  if (!window.pyReady) $('st').textContent = 'Loading Python…';
  $('go').onclick = async () => {
    try {
      const py = await PY, a = c.f.map(([id, , ty]) => ty == 'c' ? $(id).checked : $(id).value);
      $('out').innerHTML = py.globals.get(c.fn)(...a); $('out').scrollIntoView({behavior: 'smooth'});
    } catch (e) { $('out').innerHTML = '<p class="err">Could not solve this input. Check the format note under the form and try again.</p>'; }
  };
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const o = c.ex[b.dataset.e][1]; for (const k in o) $(k).value = o[k]; });
  $('pr').onclick = () => window.print();
}
chapter(CFG); document.title = CFG.t + ' | Fundamentals of Statistics Solvers';
