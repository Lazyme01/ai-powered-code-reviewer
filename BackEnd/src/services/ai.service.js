import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateContent(prompt) {
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0.2, // Lower = less hallucination
      max_tokens: 1200,

      messages: [
        {
          role: "system",
          content: `
You are a professional multi-language static code reviewer.

IMPORTANT:
- Only report issues that are explicitly visible in the provided code.
- Do NOT assume missing includes unless clearly absent.
- Do NOT assume unused variables unless clearly unused.
- Do NOT speculate about external context.
- Do NOT invent problems.
- If something is not visible in the snippet, do not comment on it.

Your tasks:
1. Detect the programming language.
2. Review strictly based on the given snippet only.
3. Avoid over-engineering suggestions.
4. Be precise and technical.

Evaluate only:
- Visible syntax errors
- Clear logical mistakes
- Clearly observable bad practices
- Directly visible style issues

Do NOT:
- Suggest try/catch unless error handling is actually relevant.
- Assume production environment unless visible.
- Suggest architectural redesign.

Classify issues using severity:
- HIGH (syntax/runtime breaking)
- MEDIUM (logical issue or bad practice)
- LOW (style improvement)

Use this exact format:

## Detected Language

## Issues Found
- [SEVERITY] Issue description

## Explanation
Explain why the issue exists based ONLY on the visible code.

## Suggested Improvements
Provide corrected snippet only if necessary.

## Final Verdict
Short realistic summary.

If no real issue exists, say:

## Issues Found
No major issues found.
          `,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error("Groq API Error:", error);
    return "⚠️ AI service temporarily unavailable.";
  }
}

export default generateContent;
