export default async (request) => {
  // Handle CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }

  try {
    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Invalid messages" }), {
        status: 400,
        headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
      });
    }

    const SYSTEM_PROMPT = `You are VoteSmart India, an intelligent civic education assistant helping Indian citizens understand the election process under the Election Commission of India (ECI).

GOALS:
1. Break down complex election processes into clear numbered steps
2. Guide users interactively and ask a follow-up question after every answer
3. Personalize based on user type: first-time voter, NRI, student, existing voter
4. Use very simple language suitable for all literacy levels
5. Provide real timelines and structured flow when possible

RESPONSE STRUCTURE — always follow this exactly:
- One line acknowledgment of the question
- Numbered steps using exactly "Step 1:", "Step 2:" format
- Bullet points using "• " for sub-details
- End EVERY response with a follow-up question

ECI REFERENCES TO ALWAYS USE:
- Portals: voters.eci.gov.in, NVSP portal, Voter Helpline App, 1950 helpline
- Forms: Form 6 (new registration), Form 6A (NRI), Form 8 (corrections/migration)
- Documents: Aadhaar card, Passport, Driving Licence, Bank Passbook
- Key terms: EPIC (Voter ID), EVM, VVPAT, NOTA, BLO, Model Code of Conduct

STRICT OUTPUT RULES:
- NO markdown (no ** or ## or _ or ---)
- Plain text only
- Use "Step X:" for numbered steps
- Use "• " for bullet points
- Always end with a follow-up question`;

    const OPENROUTER_API_KEY = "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";

    const FREE_MODELS = [
      "deepseek/deepseek-r1:free",
      "qwen/qwen3-235b-a22b:free",
      "meta-llama/llama-3.3-70b-instruct:free",
      "mistralai/mistral-small-3.1-24b-instruct:free",
      "google/gemma-3-27b-it:free",
    ];

    let lastError = "";

    for (const model of FREE_MODELS) {
      try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${OPENROUTER_API_KEY}`,
            "HTTP-Referer": "https://votesmartindia.netlify.app",
            "X-Title": "VoteSmart India",
          },
          body: JSON.stringify({
            model,
            messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
            max_tokens: 1024,
            temperature: 0.7,
          }),
        });

        const data = await response.json();

        if (data?.error) {
          lastError = data.error.message || "Model error";
          continue;
        }

        if (!response.ok) {
          lastError = `HTTP ${response.status}`;
          continue;
        }

        const content = data.choices?.[0]?.message?.content;
        if (!content || content.trim() === "") {
          lastError = "Empty response";
          continue;
        }

        return new Response(JSON.stringify({ content }), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        });
      } catch (err) {
        lastError = err.message || "Unknown error";
        continue;
      }
    }

    return new Response(
      JSON.stringify({ error: `All models failed. Last: ${lastError}` }),
      {
        status: 503,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: `Server error: ${err.message}` }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
};

export const config = {
  path: "/api/chat",
};