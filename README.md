<img src="./docs/images/banner.svg" width="100%" />

<br>

# Formulário de Contato

Projeto da disciplina de Programação Web II. Um formulário de contato com validação de dados, proteção por reCAPTCHA e envio de e-mail via SMTP.

## Tecnologias

- **Back-end:** Node.js + Express
- **Front-end:** HTML, CSS e JavaScript puro

## Estrutura do projeto

### Back-end

```
├── server.js                  # Servidor Express e rota de envio de e-mail
└── src/utils/
    ├── envConfig.js            # Carrega as variáveis de ambiente do .env
    └── recaptcha.js            # Validação do token do reCAPTCHA
```

O `server.js` expõe a rota `/send-email`, responsável por validar os campos recebidos, conferir o token do reCAPTCHA, validar o e-mail informado e, por fim, enviar a mensagem via SMTP.

### Front-end

```
└── public/
    ├── contactForm.html        # Formulário
    ├── contactForm.css         # Estilos
    └── contactForm.js          # Coleta de dados e requisição ao backend
```

O `contactForm.js` valida o preenchimento dos campos no navegador, habilita o botão de envio apenas quando o reCAPTCHA é concluído e faz a requisição para a rota `/send-email` do back-end.

## Dependências

- `express` - servidor e rotas
- `nodemailer` - envio de e-mail via SMTP
- `deep-email-validator` - validação de e-mail

Além disso, o projeto usa o **Google reCAPTCHA v2**, carregado no front-end via script externo.

## Pré-requisitos

- Node.js instalado
- Uma conta gratuita no [Mailtrap](https://mailtrap.io) (produto Email Sandbox)

## Configuração

1. Clone o repositório e instale as dependências:
   ```
   npm install
   ```
2. Crie um arquivo `.env` na raiz do projeto com base no `.env.example`.
3. Preencha as variáveis com as credenciais da sua sandbox do Mailtrap e a chave secreta do reCAPTCHA (veja abaixo).

## Variáveis de ambiente

| Variável               | Descrição                                      |
|------------------------|-------------------------------------------------|
| `PORT`                 | Porta onde o servidor vai rodar                 |
| `SMTP_HOST`            | Host SMTP (ex.: `sandbox.smtp.mailtrap.io`)     |
| `SMTP_PORT`            | Porta SMTP (ex.: `2525`)                        |
| `SMTP_USER`            | Usuário SMTP da sandbox do Mailtrap             |
| `SMTP_PASS`            | Senha SMTP da sandbox do Mailtrap               |
| `EMAIL_TO`             | E-mail de destino configurado no envio          |
| `RECAPTCHA_SECRET_KEY` | Chave secreta do Google reCAPTCHA v2            |

## Como rodar

```
npm run dev
```

Depois acesse `http://localhost:3000` (ou a porta definida em `PORT`).

## Sobre o envio de e-mail

O projeto usa o **Email Sandbox** do Mailtrap, que captura os e-mails enviados em uma caixa de teste em vez de entregá-los a um destinatário real. Essa opção foi escolhida por não exigir um domínio verificado, o que estava fora do escopo deste projeto. Os e-mails enviados pelo formulário podem ser conferidos no painel do Mailtrap, na sandbox configurada.

## Autor

Feito por [Lucas Siqueira](https://www.linkedin.com/in/lucasdesouzasiqueira/)
