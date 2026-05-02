export interface Message {
  role: "user" | "assistant";
  content: string;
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

const GROQ_API_KEY = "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";

export async function callAI(messages: Message[]): Promise<string> {
  // Groq is completely free, no CORS issues, works from browser directly
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
      ],
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Error ${response.status}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty response");
  return content;
}