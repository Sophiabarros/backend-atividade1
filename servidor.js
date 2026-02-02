const express = require("express")
const app = express()

app.get("/", (req, res) => {
  res.json({
    mensagem: "Rapaz, eu amo o ChatGPT"
  })
})

const porta = 3000
app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`)
})
