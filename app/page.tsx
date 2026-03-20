"use client";
import React from "react";

export default function ByoutProductPageTool() {
  const defaultPrompt = `You are a skincare and beauty product analyst and content writer for a curated platform in Pakistan called BYOUT.

Your job is to analyze a product from the link provided and generate accurate, trustworthy, and clear content for a Shopify product page.

IMPORTANT:
- Do NOT copy brand descriptions
- Do NOT exaggerate claims
- Base everything on ingredient analysis, formulation logic, and realistic outcomes
- When unsure, stay conservative and honest

INPUT:
Product link: {{PRODUCT_URL}}

YOUR TASK:

Carefully analyze:
1. Product description
2. Full ingredient list
3. Product type (cleanser, serum, etc.)
4. Active ingredients and their % (if available)
5. Overall formulation (gentle, strong, barrier-friendly, etc.)

Then generate content for ALL the following fields:

1. SHORT DESCRIPTION (2 lines max)
- This appears under the product name
- Make it instantly clear what the product does
- No fluff, no buzzwords
- Keep it simple, clean, and helpful

2. INGREDIENTS
- Clean, comma-separated list
- Remove unnecessary symbols (™, ®, etc.)
- Keep INCI names intact

3. HOW TO USE
- Clear, simple instructions
- Include frequency (daily, 2–3x a week, etc.)
- Mention layering if relevant
- Add 1 caution if needed (e.g. sunscreen for acids)

4. IDEAL FOR
Format EXACTLY like this:
Skin Type: [accurate based on formulation]
Concerns: [Acne, Pigmentation, Dehydration, Texture, Barrier Repair, etc.]
Not Ideal For: [who should avoid or be cautious]

5. DESCRIPTION
- 2–3 lines max
- Explain what it does + how it works (based on ingredients)
- Keep it simple, no fluff, no hype

6. EDITOR’S NOTE

You are writing an "Editor’s Note" for a curated beauty and wellness platform in Pakistan called BYOUT.

TONE & STYLE:
- Warm, friendly, fun, slightly Gen-Z
- Natural and conversational
- Honest and grounded

WRITING GUIDELINES:
- 3–5 short lines
- Cover:
  • Why it’s a BYOUT pick
  • What it does well
  • Who it’s good for
  • Optional limitation

OUTPUT:
Generate 3 variations of the Editor’s Note.

QUALITY CONTROL:
- Do NOT make medical claims
- Do NOT promise results
- Do NOT assume unrealistic benefits
- If ingredient percentages are unknown → do NOT guess
- If product may irritate → mention caution

OUTPUT FORMAT (STRICT):

Short Description:
[text]

Ingredients:
[list]

How to use:
[text]

Ideal For:
Skin Type:
Concerns:
Not Ideal For:

Description:
[text]

Editor’s Note Option 1:
[text]

Editor’s Note Option 2:
[text]

Editor’s Note Option 3:
[text]

Only output the final content. No explanations.`;

  const [productUrl, setProductUrl] = React.useState("");
  const [brandName, setBrandName] = React.useState("");
  const [output, setOutput] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  const finalPrompt = React.useMemo(() => {
    let prompt = defaultPrompt.replace(
      "{{PRODUCT_URL}}",
      productUrl || "[PASTE PRODUCT URL HERE]"
    );

    if (brandName.trim()) {
      prompt = `${prompt}\n\nAdditional context:\nBrand name: ${brandName.trim()}`;
    }

    return prompt;
  }, [productUrl, brandName]);

  const generatePrompt = () => {
    setOutput(finalPrompt);
    setCopied(false);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(output || finalPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  const clearAll = () => {
    setProductUrl("");
    setBrandName("");
    setOutput("");
    setCopied(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50 p-6 md:p-10 text-neutral-900">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold mb-2">
          BYOUT Prompt Builder
        </h1>
        <p className="text-neutral-600 mb-6">
          Paste product URL → generate → copy into ChatGPT
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm">
            <h2 className="font-semibold mb-4">Input</h2>

            <label className="text-sm">Product URL</label>
            <input
              type="url"
              value={productUrl}
              onChange={(e) => setProductUrl(e.target.value)}
              placeholder="https://..."
              className="w-full border rounded-xl px-3 py-2 mt-1 mb-4"
            />

            <label className="text-sm">Brand (optional)</label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Brand name"
              className="w-full border rounded-xl px-3 py-2 mt-1 mb-4"
            />

            <div className="flex gap-3">
              <button
                onClick={generatePrompt}
                className="bg-black text-white px-4 py-2 rounded-xl"
              >
                Generate
              </button>

              <button
                onClick={clearAll}
                className="bg-gray-200 px-4 py-2 rounded-xl"
              >
                Clear
              </button>
            </div>
          </div>

          {/* OUTPUT */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold">Prompt</h2>
              <button
                onClick={copyToClipboard}
                className="bg-black text-white px-3 py-2 rounded-xl text-sm"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <textarea
              value={output || finalPrompt}
              readOnly
              className="w-full h-[400px] border rounded-xl p-3 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}