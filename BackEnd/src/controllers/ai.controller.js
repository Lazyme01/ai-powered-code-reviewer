import aiService from "../services/ai.service.js";

export async function getReview(req, res) {
  try {
    const { code, language } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Code is required",
      });
    }

    let formattedPrompt;

    
    if (!language || language === "auto") {
      // Auto-detect mode
      formattedPrompt = `
Detect the programming language of the following code.
Then review it using correct language-specific best practices.

\`\`\`
${code}
\`\`\`
`;
    } else {
      // Manual override mode
      formattedPrompt = `
The programming language is: ${language}.
Do NOT auto-detect.
Review strictly according to ${language} best practices.

\`\`\`${language}
${code}
\`\`\`
`;
    }

    const response = await aiService(formattedPrompt);

    return res.status(200).json({
      success: true,
      review: response,
    });

  } catch (error) {
    console.error("Review Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
