ZECA CORTES — versão com proteção por senha

O QUE ESTA VERSÃO FAZ
- Mostra uma tela de login antes de liberar o site.
- Protege as páginas e a API do servidor com sessão.
- Mantém a chave do YouTube no servidor, se você configurar uma.
- Continua sendo uma base inicial: ainda NÃO faz cortes por IA, download de vídeos nem publicação automática em redes sociais.

IMPORTANTE SOBRE PRIVACIDADE
- O repositório GitHub atual é público. Não coloque senhas, chaves nem arquivos .env nele.
- O acesso ao site fica protegido pela senha SITE_PASSWORD configurada nas Environment Variables do Render.
- A proteção do site não torna o código-fonte do repositório privado. Para esconder o código, mude o repositório para Private no GitHub.
- Use uma senha exclusiva e não compartilhe com ninguém. Não use sua senha do Google ou do GitHub.

CONFIGURAÇÃO NO RENDER
1. Build Command: npm install
2. Start Command: npm start
3. Root Directory: deixe vazio.
4. Compute: escolha o plano gratuito se estiver disponível para sua conta.
5. Em Environment Variables, adicione:
   KEY: SITE_PASSWORD
   VALUE: uma senha nova, exclusiva e forte escolhida por você.
6. Adicione outra variável:
   KEY: SESSION_SECRET
   VALUE: um texto aleatório longo e difícil de adivinhar. Não reutilize senhas.
7. Opcional, apenas para consultar dados do YouTube:
   KEY: YOUTUBE_API_KEY
   VALUE: sua chave da API do YouTube.
8. Só então clique em Deploy Web Service.

NUNCA envie valores de senhas ou chaves neste chat nem os coloque no GitHub.
Se perder o SESSION_SECRET, sessões antigas serão encerradas; basta definir um novo e fazer deploy novamente.

OBSERVAÇÃO
O plano gratuito pode suspender o serviço após períodos sem uso e pode ter limites. O armazenamento de sessão desta versão usa a memória do processo; em reinicializações, será necessário entrar novamente.
