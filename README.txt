ZECA CORTES - IMPORTADOR YOUTUBE (BASE DE INTEGRACAO)

Requisitos: Node.js 18 ou superior.

1. Instale dependencias:
   npm install

2. Configure a chave da YouTube Data API v3:
   - Crie/seleciona um projeto no Google Cloud Console.
   - Ative YouTube Data API v3.
   - Crie uma chave de API e restrinja-a para uso adequado.
   - Copie .env.example para .env e coloque a chave em YOUTUBE_API_KEY.
   - Nao publique a chave no navegador nem compartilhe o arquivo .env.

3. Inicie:
   npm start

4. Abra http://localhost:3000

O que esta base faz:
- reconhece URLs comuns de videos YouTube, Shorts e /live/ quando contêm ID de vídeo;
- mostra o player incorporado;
- consulta título, canal e duração por videos.list da YouTube Data API.

Limites:
- Não baixa o arquivo audiovisual.
- Não acessa lives privadas, vídeos restritos ou conteúdo não incorporável.
- A API de dados não concede direito de baixar/editar o vídeo.
- Para cortes, use arquivo próprio/autorizado ou uma integração que disponibilize o conteúdo com permissão.
- Este projeto ainda não está hospedado/publicado na internet.

REGRA DE QUANTIDADE DE CORTES:
- Configuração padrão: até 10 cortes por vídeo.
- A IA deve retornar entre 1 e 10 cortes, conforme os momentos realmente aproveitáveis.
- Não preencher a quantidade com cortes repetidos ou fracos.
- Critérios planejados: relevância do trecho, clareza de áudio, contexto completo, gancho inicial, final coerente e não duplicação.
- A interface mostra a configuração, mas o algoritmo de seleção e renderização ainda precisa ser implementado no backend.

CORRECAO DO PLAYER / ERRO 153:
- A pagina agora define Referrer-Policy strict-origin-when-cross-origin.
- O iframe define referrerpolicy e usa a origem HTTPS/HTTP da pagina.
- Isso corrige a causa comum do erro 153 em sites hospedados com dominio real.
- Se abrir o HTML diretamente como arquivo local ou dentro de WebView sem origem, o YouTube ainda pode bloquear o player. Nesse caso, hospede a pagina em HTTPS ou configure a WebView nativamente conforme a documentacao do YouTube.
- O servidor agora oferece GET /api/health para verificar se esta ativo.
- A API de metadados ainda exige YOUTUBE_API_KEY no ambiente do servidor.
EXECUCAO:
  npm install
  (configure YOUTUBE_API_KEY)
  npm start
  abra http://localhost:3000
Nao abra public/index.html diretamente pelo gerenciador de arquivos, pois assim as rotas /api nao existem.
