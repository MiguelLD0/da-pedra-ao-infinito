# Da Pedra ao Infinito

Sobrevivência e indústria no Minecraft Java 1.20.1 com Forge 47.4.28. A campanha acompanha a jornada das ferramentas de sílex até a automação e a geração de energia.

**[Instalar pelo MultiMC](https://miguelld0.github.io/da-pedra-ao-infinito/)**

## Para jogar

1. Copie o link direto do ZIP completo para o MultiMC `https://github.com/MiguelLD0/da-pedra-ao-infinito/releases/latest/download/Da-Pedra-ao-Infinito-MultiMC.zip`.
2. No MultiMC, escolha **Nova instância → Importar (zip)**, cole o link e confirme. Se preferir, [baixe o ZIP](https://github.com/MiguelLD0/da-pedra-ao-infinito/releases/latest/download/Da-Pedra-ao-Infinito-MultiMC.zip) e selecione o arquivo sem extrair. Use Java 17 e até 6 GB de memória.
3. Abra a instância com internet. O ZIP de 677 MB já inclui os 98 mods, as missões do FTB Quests, o menu e as receitas. O MultiMC prepara o jogo e o Forge. O Packwiz confere os arquivos e baixa as atualizações disponíveis. Consulte os [créditos e links dos mods](https://github.com/MiguelLD0/da-pedra-ao-infinito/releases/tag/multimc-1.0.2).
4. Use a mesma instância nas próximas vezes. Mantenha uma cópia de segurança dos mundos antes de atualizações grandes.

O botão **Code → Download ZIP** do GitHub baixa o projeto de manutenção. Para importar o jogo, use a página acima.

## Como as atualizações funcionam

O MultiMC executa o [instalador do Packwiz](https://packwiz.infra.link/tutorials/installing/packwiz-installer/) antes do jogo. A URL permanente é [pack/pack.toml](https://miguelld0.github.io/da-pedra-ao-infinito/pack/pack.toml). O ZIP usa o bootstrap 0.0.3 com o instalador 0.5.14 incluído. A opção `--bootstrap-no-update` fixa somente a ferramenta de instalação. O conteúdo do modpack continua sendo atualizado.

A branch `main` publica a pasta `docs` no GitHub Pages. Preserve o endereço do repositório, a pasta `docs/pack` e a configuração do Pages para os jogadores já instalados continuarem recebendo as mudanças.

- `docs/pack/mods` contém os metadados de download e verificação das versões escolhidas.
- `docs/pack/config` reúne sobrevivência, singularidades, a campanha do FTB Quests e o menu.
- `docs/pack/kubejs` inclui receitas e avanços personalizados.
- O ZIP completo fica nos [Releases](https://github.com/MiguelLD0/da-pedra-ao-infinito/releases). O botão da página aponta para o arquivo `Da-Pedra-ao-Infinito-MultiMC.zip` da versão mais recente.
- O [ZIP leve anterior](https://miguelld0.github.io/da-pedra-ao-infinito/Da-Pedra-ao-Infinito-MultiMC.zip) continua disponível para compatibilidade. Ele inclui o instalador, o Mystical Garden Cloches e o Truly Dark. O Packwiz baixa o restante. `docs/manuais.json` contém os nomes e hashes dos dois mods dessa versão leve.

A versão 1.0.2 contém 98 mods. O Seamless Sleep 2.5.2 foi retirado por conflito com a passagem da noite no Arclight 1.0.6. O [Carry On 2.1.2.7](https://modrinth.com/mod/carry-on/version/edGQD16r) e o [Cloth Config API 11.1.165](https://modrinth.com/mod/cloth-config/version/XDxq18VI) continuam no pacote.

Para atualizar um servidor 1.0.1, desligue-o, mova `seamlesssleep-forge-1.20.1-2.5.2.jar` para fora da pasta `mods` e ligue-o novamente. Se estiver usando a versão 1.0.0, acrescente apenas os JARs do Carry On e do Cloth Config. Nos clientes, feche o jogo e abra a mesma instância com internet para o Packwiz sincronizar os mods.

O Packwiz identifica 17 como exclusivos do cliente nesta distribuição. Este projeto é destinado ao cliente MultiMC. Atualize o servidor separadamente quando trocar mods compartilhados, receitas ou missões.

## Publicar uma nova versão no Windows

Trabalhe na cópia Git deste repositório. Use o [Packwiz para Windows](https://packwiz.infra.link/installation/) ao lado da pasta do repositório ou no PATH. Abra o PowerShell na pasta com `Publicar.ps1`.

1. Atualize a cópia com `git pull --ff-only`. Edite somente os arquivos que quer distribuir em `docs/pack`. Se editar na instância de jogo, copie para o repositório apenas os arquivos alterados. Evite copiar toda a pasta do jogo ou toda a configuração do jogador.
2. Para mudar mods, abra `docs/pack` no terminal. Use os comandos abaixo conforme a necessidade. Prefira a versão testada com o servidor. Revise o campo `side` dos mods exclusivos do cliente. O Droplets of Thirst 1.1.0 usa uma [versão oficial do autor](https://github.com/Darkona/droplets-of-thirst/releases/tag/v1.20.1-1.1.0) com SHA-256, atualizada por URL.
3. Altere `version` em `docs/pack/pack.toml` para o próximo número, por exemplo `1.0.3`. Volte à pasta do repositório.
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

## Atualizar o ZIP completo

As instâncias já instaladas recebem as mudanças do Packwiz após a publicação no Pages. Para que as novas importações também tragam os arquivos atuais, atualize o ZIP no GitHub Releases sempre que mudar a lista de mods, os nomes dos JARs, o instalador ou os arquivos incluídos. Isso evita que arquivos removidos continuem presentes na primeira importação.

1. Preserve a pasta da instância, os arquivos de configuração do MultiMC, os dois JARs do instalador e as licenças. Use o nome e o hash de cada `.pw.toml` para preencher `.minecraft/mods`. Copie os arquivos de conteúdo listados no índice para os caminhos correspondentes em `.minecraft`.
2. Confira as permissões de distribuição e os créditos. Teste o ZIP extraído em uma pasta separada com o Packwiz. Confira a lista de mods e o SHA-256 antes da publicação.
3. Anexe o arquivo com o nome exato `Da-Pedra-ao-Infinito-MultiMC.zip` à nova versão do GitHub Releases. Marque essa versão como a mais recente e confira o link da página. Atualize os números e o tamanho exibidos na página se mudarem.

Evite incluir saves, mapas, IPs privados, contas, opções pessoais, logs, backups ou JARs adicionais no Git.
