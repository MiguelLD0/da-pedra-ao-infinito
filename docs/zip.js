// Adiciona arquivos locais a um ZIP pequeno, sem recomprimir o instalador.
// Nada que o jogador selecionar sai do navegador.
const tabela = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let i = 0; i < 8; i++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
function crc32(bytes) {
  let crc = -1;
  for (const b of bytes) crc = tabela[(crc ^ b) & 255] ^ (crc >>> 8);
  return (crc ^ -1) >>> 0;
}
export function montarZip(base, extras) {
  const fim = base.length - 22;
  const dados = new DataView(base.buffer, base.byteOffset, base.byteLength);
  if (fim < 0 || dados.getUint32(fim, true) !== 0x06054b50 ||
      dados.getUint16(fim+20,true) !== 0) throw Error('Não consegui ler o ZIP de instalação. Tente novamente.');
  const inicio = dados.getUint32(fim+16,true);
  const tamanho = dados.getUint32(fim+12,true);
  const total = dados.getUint16(fim+10,true) + extras.length;
  if (inicio + tamanho !== fim || dados.getUint32(inicio,true) !== 0x02014b50)
    throw Error('O formato do ZIP base mudou. Baixe o instalador simples.');
  const cab = [base.subarray(0,inicio)], central = [base.subarray(inicio,fim)];
  let pos = inicio, tam = tamanho;
  for (const { nome, bytes } of extras) {
    if (!/^[\w.+ -]+\.jar$/.test(nome) || nome.includes('..')) throw Error('Nome de arquivo inválido.');
    const arquivo = new TextEncoder().encode('Da Pedra ao Infinito/.minecraft/mods/' + nome);
    const crc = crc32(bytes);
    const local = new DataView(new ArrayBuffer(30));
    const dir = new DataView(new ArrayBuffer(46));
    const s16 = (v,i,n) => v.setUint16(i,n,true), s32 = (v,i,n) => v.setUint32(i,n,true);
    s32(local,0,0x04034b50); s32(dir,0,0x02014b50); s16(dir,4,20);
    for (const [v,i] of [[local,4],[dir,6]]) {
      s16(v,i,20); s16(v,i+2,2048); s16(v,i+8,33);
      s32(v,i+10,crc); s32(v,i+14,bytes.length); s32(v,i+18,bytes.length); s16(v,i+22,arquivo.length);
    }
    s32(dir,42,pos);
    cab.push(local,arquivo,bytes); central.push(dir,arquivo);
    pos += 30 + arquivo.length + bytes.length; tam += 46 + arquivo.length;
  }
  const rodape = new DataView(base.slice(fim).buffer);
  rodape.setUint16(8,total,true); rodape.setUint16(10,total,true);
  rodape.setUint32(12,tam,true); rodape.setUint32(16,pos,true);
  return new Blob([...cab,...central,rodape],{type:'application/zip'});
}
export async function identificar(arquivos, exigidos) {
  if (arquivos.length !== exigidos.length) throw Error('Selecione os dois arquivos .jar juntos.');
  const saida = [];
  for (const f of arquivos) {
    if (f.size > 25*1024*1024 || !f.name.toLowerCase().endsWith('.jar')) throw Error('Escolha só os dois arquivos .jar indicados acima.');
    const bytes = new Uint8Array(await f.arrayBuffer());
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)), b=>b.toString(16).padStart(2,'0')).join('');
    const mod = exigidos.find(m => m.sha256 === hash);
    if (!mod) throw Error('O arquivo '+f.name+' não corresponde à versão indicada. Use o link acima e tente de novo.');
    if (saida.some(m=>m.nome===mod.nome)) throw Error('Você selecionou o mesmo mod duas vezes. Escolha um de cada.');
    saida.push({nome:mod.nome,bytes});
  }
  return saida;
}
