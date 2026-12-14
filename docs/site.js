import { identificar, montarZip } from './zip.js';
const el = id => document.getElementById(id);
const caixa = el('escolher'), status = el('status');
let ultimoLink = '';
async function montar(files) {
  caixa.disabled = true;
  status.textContent = 'Conferindo as versões…';
  try {
    const resposta = await fetch('./manuais.json', {cache:'no-cache'});
    if (!resposta.ok) throw Error('Não consegui conferir a lista de mods. Tente novamente.');
    const mods = await identificar(Array.from(files),await resposta.json());
    status.textContent = 'Preparando o ZIP neste navegador…';
    const link = el('simples');
    const arquivo = await fetch(link.href);
    if (!arquivo.ok) throw Error('Falha ao baixar o instalador. Tente novamente.');
    const zip = montarZip(new Uint8Array(await arquivo.arrayBuffer()),mods);
    if (ultimoLink) URL.revokeObjectURL(ultimoLink);
    const a = document.createElement('a');
    a.href = ultimoLink = URL.createObjectURL(zip);
    a.download = link.download;
    a.textContent = 'Baixar novamente';
    status.replaceChildren('ZIP pronto. Importe no MultiMC. ',a);
    a.click();
  } catch (e) {
    status.textContent = e.message || 'Tente novamente ou use o ZIP simples.';
  } finally {
    caixa.disabled = false;
    caixa.value = '';
  }
}
if (globalThis.crypto?.subtle) {
  el('gerador').hidden = false;
  caixa.addEventListener('change', () => {if (caixa.files.length) montar(caixa.files)});
}
fetch('./pack/pack.toml',{cache:'no-cache'}).then(r=>r.text()).then(text=>{
  const v=text.match(/^version\s*=\s*"([\w.+-]+)"/m);
  if(v) el('versao').textContent='v'+v[1];
}).catch(()=>{});
