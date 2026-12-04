const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
// O player incorporado do YouTube precisa receber um Referer identificável.
app.use((req, res, next) => {
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});
app.get("/api/health", (_req, res) => res.json({ok:true, service:"zeca-cortes"}));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/youtube/video/:id", async (req, res) => {
  const id = req.params.id;
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return res.status(400).json({error:"ID de vídeo inválido."});
  if (!process.env.YOUTUBE_API_KEY) return res.status(503).json({error:"YOUTUBE_API_KEY não configurada no servidor."});
  try {
    const endpoint = new URL("https://www.googleapis.com/youtube/v3/videos");
    endpoint.searchParams.set("part", "snippet,contentDetails");
    endpoint.searchParams.set("id", id);
    endpoint.searchParams.set("key", process.env.YOUTUBE_API_KEY);
    const response = await fetch(endpoint);
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({error:data.error?.message || "Falha na API do YouTube."});
    const item = data.items?.[0];
    if (!item) return res.status(404).json({error:"Vídeo não encontrado ou não disponível publicamente pela API."});
    const match = item.contentDetails.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    const seconds = match ? (Number(match[1]||0)*3600 + Number(match[2]||0)*60 + Number(match[3]||0)) : null;
    res.json({id, title:item.snippet.title, channelTitle:item.snippet.channelTitle, durationSeconds:seconds});
  } catch (err) {
    res.status(500).json({error:"Erro ao consultar o YouTube."});
  }
});
app.listen(PORT, () => console.log(`Zeca Cortes em http://localhost:${PORT}`));
