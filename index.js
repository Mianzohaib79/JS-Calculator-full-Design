const box = document.getElementById('inputBox');
let cur = '0', prev = '', op = '', reset = false;

const show = () => { box.value = cur; box.style.transition = 'all .3s'; box.style.transform = 'scale(1.02)'; setTimeout(() => box.style.transform = 'scale(1)', 300); };

const num = n => { cur = (cur === '0' || reset) ? n : cur + n; reset = false; show(); };
const dec = () => { if (reset) cur = '0', reset = false; if (!cur.includes('.')) cur += '.'; show(); };
const setOp = o => { if (op && !reset) calc(); prev = cur; op = o; reset = true; };
const clr = () => { cur = '0'; prev = ''; op = ''; show(); };
const del = () => { cur = cur.length > 1 ? cur.slice(0, -1) : '0'; show(); };
const sign = () => { if (cur !== '0') cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur; show(); };
const calc = () => {
    let r, a = +prev, b = +cur;
    if (isNaN(a) || isNaN(b)) return;
    r = { '+': a + b, '-': a - b, '*': a * b, '/': b ? a / b : 'Error', '%': a % b }[op];
    cur = r.toString(); prev = ''; op = ''; show();
};

const press = b => {
    const t = b.textContent;
    if (!isNaN(t)) num(t);
    else if ('+-*/%'.includes(t)) setOp(t);
    else if (t === '_') dec();
    else if (t === '=') op && calc();
    else if (t === 'AC') clr();
    else if (t === 'DEL') del();
    else if (t === '±') sign();
};

document.querySelectorAll('button').forEach(btn => {
    btn.onclick = e => { btn.style.transform = 'scale(.95)'; setTimeout(() => btn.style.transform = 'scale(1)', 100); press(btn); }
});

document.addEventListener('keydown', e => {
    const k = e.key;
    if (!isNaN(k)) num(k);
    else if (k == '.') dec();
    else if ('+-*/%'.includes(k)) setOp(k);
    else if (k === 'Enter' || k === '=') op && calc();
    else if (k === 'Escape') clr();
    else if (k === 'Backspace') del();
});

document.querySelectorAll('.top').forEach(b => {
    b.onmouseenter = () => b.style.boxShadow = '0 0 15px rgba(255,255,255,.3)';
    b.onmouseleave = () => b.style.boxShadow = '-10px -10px 15px #9a8d8d';
});

const eq = document.getElementById('eqBtn');
eq.onmouseenter = () => eq.style.boxShadow = '0 0 20px rgba(255,69,0,.5)';
eq.onmouseleave = () => eq.style.boxShadow = '-10px -10px 15px #9a8d8d';

show();
