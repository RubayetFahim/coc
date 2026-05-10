// netlify/functions/player.js
// Proxies requests to the Clash of Clans API to avoid CORS issues.
// Set your API key in Netlify environment variables as: COC_API_KEY

const COC_API = "https://api.clashofclans.com/v1";

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  // Handle preflight
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  const tag = event.queryStringParameters && event.queryStringParameters.tag;
  if (!tag) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Missing player tag" }),
    };
  }

  const apiKey = process.env.COC_API_KEY || "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6ImZmMWY2M2RkLWI4OWYtNDA2Yi1iY2M5LTNjZTg3ZDczZjc5NSIsImlhdCI6MTc3ODQ0Mjg5Mywic3ViIjoiZGV2ZWxvcGVyL2VmM2YwMGIwLTQwZmQtYWViYi0wOTIwLTRiMjNhYWEzMzAzMiIsInNjb3BlcyI6WyJjbGFzaCJdLCJsaW1pdHMiOlt7InRpZXIiOiJkZXZlbG9wZXIvc2lsdmVyIiwidHlwZSI6InRocm90dGxpbmcifSx7ImNpZHJzIjpbIjAuMC4wLjAiXSwidHlwZSI6ImNsaWVudCJ9XX0.QiiShxuRMdVRHEVUo7WC4ZsGnW2_7yjDIM7ylo-qjPM5gn6Gd34L2SqwHuduTjpQWjsIJiwr32l-UVq5LvYW2A";

  // Encode the # in the tag
  const encodedTag = encodeURIComponent(tag.startsWith("#") ? tag : "#" + tag);

  try {
    const response = await fetch(`${COC_API}/players/${encodedTag}`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
    });

    const data = await response.json();

    return {
      statusCode: response.status,
      headers,
      body: JSON.stringify(data),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Failed to reach CoC API", detail: err.message }),
    };
  }
};
