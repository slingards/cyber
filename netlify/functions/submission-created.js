exports.handler = async function (event) {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error("Telegram environment variables are missing.");
      return {
        statusCode: 500,
        body: "Telegram configuration is missing."
      };
    }

    if (!event.body) {
      console.error("No submission body received.");
      return {
        statusCode: 400,
        body: "No submission data received."
      };
    }

    const eventData = JSON.parse(event.body);
    const submission = eventData.payload || {};
    const data = submission.data || {};

    const name = data.name || "Not provided";
    const email = data.email || "Not provided";
    const phone = data.phone || "Not provided";
    const service = data.service || "Not provided";
    const message = data.message || "Not provided";

    const submittedAt = submission.created_at
      ? new Date(submission.created_at).toLocaleString("en-US", {
          dateStyle: "medium",
          timeStyle: "short",
          timeZone: "UTC"
        }) + " UTC"
      : new Date().toISOString();

    const telegramMessage = [
      "🔔 NEW SHADOWS CYBER INQUIRY",
      "",
      `👤 Name: ${name}`,
      `📧 Email: ${email}`,
      `📱 Phone / WhatsApp: ${phone}`,
      `🛠 Service: ${service}`,
      "",
      "📝 MESSAGE",
      message,
      "",
      `🕐 Submitted: ${submittedAt}`
    ].join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramMessage
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      console.error("Telegram API error:", result);

      return {
        statusCode: 502,
        body: "Telegram notification failed."
      };
    }

    console.log("Telegram notification sent successfully.");

    return {
      statusCode: 200,
      body: "Telegram notification sent successfully."
    };
  } catch (error) {
    console.error("Submission notification error:", error);

    return {
      statusCode: 500,
      body: "Unable to process submission notification."
    };
  }
};