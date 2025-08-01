import { sendTelegramAlert } from './telegram-bot';

export default async function handler(req, res) {
  const message = `
🚀 New Token Detected: $HONEYDROP

🔸 Age: 3.2 hrs  
🔸 Liquidity Lock: ✅ 6 months  
🔸 Holders: 812  
🔸 Twitter: @honeydrop_sol  
🔸 Telegram: @honeydropcoin

📄 Contract: 4k8uj2Jq8VvdvK6ztrPpkkL8GeH3V2KVGC3TnoFZfSkB

🧠 GPT Insight:
Hype Score: 91/100  
Momentum: 89/100  
Rug Risk: 8/100  
Buy Confidence: ✅ STRONG BUY

💡 Copy CA: 4k8uj2Jq8VvdvK6ztrPpkkL8GeH3V2KVGC3TnoFZfSkB
  `.trim();

  const result = await sendTelegramAlert(message);
  res.status(200).json(result);
}