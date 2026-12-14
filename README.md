# Da Pedra ao Infinito

Sobrevivência e indústria no Minecraft Java 1.20.1 com Forge 47.4.28. A campanha acompanha a jornada das ferramentas de sílex até a automação e a geração de energia.

**[Instalar pelo MultiMC](https://miguelld0.github.io/da-pedra-ao-infinito/)**

## Para jogar

1. Abra a [página de instalação](https://miguelld0.github.io/da-pedra-ao-infinito/#baixar). Baixe [Mystical Garden Cloches 1.1.3](https://www.curseforge.com/minecraft/mc-mods/mystical-garden-cloches/files/7280558) e [Truly Dark 2.1.0.46](https://www.curseforge.com/minecraft/mc-mods/truly-dark/files/8044588). Os dois arquivos exigem download manual na versão inicial.
2. Selecione os dois JARs juntos na página. O navegador verifica os arquivos e monta o ZIP no seu computador. Se preferir o [ZIP simples](https://miguelld0.github.io/da-pedra-ao-infinito/Da-Pedra-ao-Infinito-MultiMC.zip), adicione os dois JARs à instância depois da importação.
3. No MultiMC, escolha **Nova instância → Importar (zip)** e selecione o ZIP sem extrair. Use Java 17. A instância permite até 6 GB de memória para o jogo.
4. Abra a instância. O Packwiz baixa os arquivos restantes. Nas próximas vezes, abra a mesma instância para verificar as atualizações. Mantenha uma cópia de segurança dos mundos antes de atualizações grandes.

O botão **Code → Download ZIP** do GitHub baixa o projeto de manutenção. Para importar o jogo, use a página acima.

## Como as atualizações funcionam

O MultiMC executa o [instalador do Packwiz](https://packwiz.infra.link/tutorials/installing/packwiz-installer/) antes do jogo. A URL permanente é [pack/pack.toml](https://miguelld0.github.io/da-pedra-ao-infinito/pack/pack.toml). O ZIP usa o bootstrap 0.0.3 com o instalador 0.5.14 incluído. A opção `--bootstrap-no-update` fixa somente a ferramenta de instalação. O conteúdo do modpack continua sendo atualizado.

A branch `main` publica a pasta `docs` no GitHub Pages. Preserve o endereço do repositório, a pasta `docs/pack` e a configuração do Pages para os jogadores já instalados continuarem recebendo as mudanças.

- `docs/pack/mods` contém os metadados de download e verificação das versões escolhidas.
- `docs/pack/config` reúne sobrevivência, singularidades, a campanha do FTB Quests e o menu.
- `docs/pack/kubejs` inclui receitas e avanços personalizados.
- `docs/manuais.json` contém nomes e hashes dos dois arquivos que o jogador seleciona. Ao mudar algum deles, atualize também os links do site e teste novamente o gerador.

A versão 1.0.0 contém 96 mods. O Packwiz identifica 17 como exclusivos do cliente nesta distribuição. Este projeto é destinado ao cliente MultiMC. Atualize o servidor separadamente quando trocar mods compartilhados, receitas ou missões.

## Publicar uma nova versão no Windows

Trabalhe na cópia Git deste repositório. Use o [Packwiz para Windows](https://packwiz.infra.link/installation/) ao lado da pasta do repositório ou no PATH. Abra o PowerShell na pasta com `Publicar.ps1`.

1. Atualize a cópia com `git pull --ff-only`. Edite somente os arquivos que quer distribuir em `docs/pack`. Se editar na instância de jogo, copie para o repositório apenas os arquivos alterados. Evite copiar toda a pasta do jogo ou toda a configuração do jogador.
2. Para mudar mods, abra `docs/pack` no terminal. Use os comandos abaixo conforme a necessidade. Prefira a versão testada com o servidor. Revise o campo `side` dos mods exclusivos do cliente. O Droplets of Thirst 1.1.0 usa uma [versão oficial do autor](https://github.com/Darkona/droplets-of-thirst/releases/tag/v1.20.1-1.1.0) com SHA-256, atualizada por URL.
3. Altere `version` em `docs/pack/pack.toml` para o próximo número, por exemplo `1.0.1`. Volte à pasta do repositório.
4. Execute `.\Publicar.ps1` para conferir a lista e recalcular o índice. Revise as alterações com `git status --short` e `git diff`. Teste a versão antes do envio.
5. Execute `.\Publicar.ps1 -Enviar` para gravar e enviar a versão. O script inclui `docs/pack`, `docs/manuais.json` e `docs/index.html`. Outros arquivos do site são mantidos pelo fluxo normal do Git. Acompanhe [o deploy](https://github.com/MiguelLD0/da-pedra-ao-infinito/actions) e confira a versão em [pack.toml](https://miguelld0.github.io/da-pedra-ao-infinito/pack/pack.toml).

### Exemplos de manutenção

Execute apenas a linha da operação desejada dentro de `docs/pack`. Substitua os nomes entre aspas pelo projeto desejado.

```powershell
..\..\..\packwiz.exe mr add "slug-do-modrinth"
..\..\..\packwiz.exe cf add "url-da-versao-no-curseforge"
..\..\..\packwiz.exe update "nome-do-mod"
..\..\..\packwiz.exe remove "nome-do-mod"
```

Para alterações comuns de conteúdo, basta publicar a nova versão. Refaça o ZIP se mudar o próprio instalador ou o comando de pré-início. Evite incluir saves, mapas, IPs privados, contas, opções pessoais, logs, backups ou JARs de terceiros no Git.
