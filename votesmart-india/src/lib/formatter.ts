export interface ParsedBlock {
  type: "step" | "bullet-list" | "followup" | "text";
  content: string;
  stepNumber?: number;
  items?: string[];
}

export function parseResponse(text: string): ParsedBlock[] {
  const blocks: ParsedBlock[] = [];
  const lines = text.split("\n");
  let bulletBuffer: string[] = [];

  const flushBullets = () => {
    if (bulletBuffer.length > 0) {
      blocks.push({ type: "bullet-list", content: "", items: [...bulletBuffer] });
      bulletBuffer = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Step lines: "Step 1: ..."
    const stepMatch = trimmed.match(/^Step\s?(\d+)[:.]\s*(.+)$/i);
    if (stepMatch) {
      flushBullets();
      blocks.push({
        type: "step",
        stepNumber: parseInt(stepMatch[1]),
        content: stepMatch[2]
      });
      continue;
    }

    // Bullet points
    if (trimmed.startsWith("• ") || trimmed.startsWith("- ")) {
      bulletBuffer.push(trimmed.replace(/^[•\-]\s+/, ""));
      continue;
    }

    // Follow-up questions
    const isFollowUp =
      /^(Do you want|Would you like|Which would you|Are you|❓)/i.test(trimmed) ||
      trimmed.endsWith("?");
    if (isFollowUp && trimmed.length > 20) {
      flushBullets();
      blocks.push({ type: "followup", content: trimmed });
      continue;
    }

    flushBullets();
    blocks.push({ type: "text", content: trimmed });
  }

  flushBullets();
  return blocks;
}
