import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.GOOGLE_API_KEY;

async function listarModelos() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

  const resposta = await fetch(url);
  const dados = await resposta.json();

  if (dados.models) {
    console.log("📋 Modelos disponíveis:");
    dados.models.forEach((m) => console.log("-", m.name));
  } else {
    console.error("❌ Erro ao listar modelos:", dados);
  }
}

listarModelos().catch(console.error);
