const link = document.getElementById('pacote');
const botao = document.getElementById('copiar');
const aviso = document.getElementById('status');
botao.addEventListener('click',async()=>{
  try {
    await navigator.clipboard.writeText(link.href);
    aviso.textContent='Link copiado! Cole em Nova instância → Importar (zip).';
  } catch {
    aviso.textContent='Copie este endereço '+link.href;
  }
});
fetch('./pack/pack.toml',{cache:'no-cache'}).then(r=>r.text()).then(text=>{
  const v=text.match(/^version\s*=\s*"([\w.+-]+)"/m);
  if(v) document.getElementById('versao').textContent='v'+v[1];
}).catch(()=>{});
