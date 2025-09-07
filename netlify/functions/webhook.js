exports.handler = async (event) => {
  // Verification (GET request from Meta)
  if (event.httpMethod === "GET") {
    const params = new URLSearchParams(event.rawQuery);
    const mode = params.get("hub.mode");
    const token = params.get("hub.verify_token");
    const challenge = params.get("hub.challenge");

    // Replace this with your actual verify token (set in Meta App)
    const VERIFY_TOKEN = "my_verify_token";

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      return {
        statusCode: 200,
        body: challenge,
      };
    } else {
      return {
        statusCode: 403,
        body: "Verification failed",
      };
    }
  }

  // Handle messages (POST request from Meta)
  if (event.httpMethod === "POST") {
    try {
      const data = JSON.parse(event.body);
      console.log("Webhook Event:", JSON.stringify(data, null, 2));

      return {
        statusCode: 200,
        body: "EVENT_RECEIVED",
      };
    } catch (err) {
      return {
        statusCode: 400,
        body: "Invalid JSON",
      };
    }
  }

  return {
    statusCode: 405,
    body: "Method Not Allowed",
  };
};
