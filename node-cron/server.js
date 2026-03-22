const express = require('express');
const cron = require('node-cron');
const app = express();
const PORT = 3000;
const { sendTelegramMessage } = require('./botTelegram');





app.use(express.json());

cron.schedule('*/10 * * * * *', () => {
  console.log('running a task every 10 seconds');
  sendTelegramMessage("⏰ Seu alarme disparou!");
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
   
});
