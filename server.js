
const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.SITE_PASSWORD || !process.env.SESSION_SECRET) {
  console.error("Configure SITE_PASSWORD e SESSION_SECRET no Render.");
  process.exit(1);
}

app.set("trust proxy", 1);

app.use((req, res, next) => {
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  next();
});

app.use(express.json({ limit: "20kb" }));

app.use(session({
  name: "zeca.sid",
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: "auto",
    sameSite: "strict",
    maxAge: 8 * 60 * 60 * 1000
  }
}));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "zeca-cortes" });
});

app.post("/api/login", (req, res) => {
  const password =
    typeof req.body?.password === "string" ? req.body.password : "";

  if (
    password.length > 200 ||
    password !== process.env.SITE_PASSWORD
  ) {
    return res.status(401).json({ error: "Senha incorreta." });
  }

  req.session.authenticated = true;

  req.session.save(err => {
    if (err) {
      return res.status(500).json({
        error: "Não foi possível iniciar a sessão."
      });
    }

    res.json({ ok: true });
  });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("zeca.sid", {
      httpOnly: true,
      sameSite: "strict",
      secure: "auto"
    });

    res.json({ ok: true });
  });
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.use((req, res, next) => {
  if (req.session?.authenticated) return next();

  if (req.path.startsWith("/api/")) {
    return res.status(401).json({
      error: "Faça login para continuar."
    });
  }

  return res.redirect("/login");
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/youtube/video/:id", async (req, res) => {
  const id = req.params.id;

  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {
    return res.status(400).json({
      error: "ID de vídeo inválido."
    });
  }

  if (!process.env.YOUTUBE_API_KEY) {
    return res.status(503).json({
      error: "YOUTUBE_API_KEY não configurada no servidor."
    });
  }

  try {
    const endpoint = new URL(
      "https://www.googleapis.com/youtube/v3/videos"
    );

    endpoint.searchParams.set("part", "snippet,contentDetails");
    endpoint.searchParams.set("id", id);
    endpoint.searchParams.set("key", process.env.YOUTUBE_API_KEY);

    const response = await fetch(endpoint);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Falha na API do YouTube."
      });
    }

    const item = data.items?.[0];

    if (!item) {
      return res.status(404).json({
        error: "Vídeo não encontrado ou indisponível."
      });
    }

    const match = item.contentDetails.duration.match(
      /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/
    );

    const seconds = match
      ? Number(match[1] || 0) * 3600 +
        Number(match[2] || 0) * 60 +
        Number(match[3] || 0)
      : null;

    res.json({
      id,
      title: item.snippet.title,
      channelTitle: item.snippet.channelTitle,
      durationSeconds: seconds
    });

  } catch (error) {
    res.status(500).json({
      error: "Erro ao consultar o YouTube."
    });
  }
});

app.listen(PORT, () => {
  console.log(`ZECA CORTES ativo na porta ${PORT}`);
});
