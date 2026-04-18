export async function sendTelegramMessage(text) {
    //usar .env para informações sobre a api
  const token = ""
  const chatId = "-1003844930255"

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: text
    })
  })
}

