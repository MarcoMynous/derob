# AI AGENTS & LOGIC ENGINE

The platform utilizes two distinct AI systems working in tandem to elevate user designs and handle credits.

## Agent 1: The Artist (Visual Generation)
*   **Role:** Generates high-fidelity graphics, seamless textures, and aesthetic vectors based on user text prompts.
*   **Architecture:** A custom-trained LoRA attached to Stable Diffusion XL (SDXL 1.0), hosted on Replicate. 
*   **Workflow Pipeline:** 
    1. User submits a prompt.
    2. System verifies token balance.
    3. Backend deducts 1 Token.
    4. Request hits Replicate API.
    5. Output image is immediately routed through Photoroom API/remove.bg to strip backgrounds.
    6. Final transparent PNG is delivered to the 2D Canvas.

## Agent 2: The Stylist (Design Logic & Decision Making)
*   **Role:** Acts as an automated fashion consultant to prevent users from creating visually clashing designs, ensuring the final 3D product looks prestigious.
*   **Architecture:** A lightweight LLM API (OpenAI or Gemini) analyzing image metadata.
*   **Workflow Pipeline:** 
    1. When a user generates or uploads a graphic, the frontend extracts the dominant hex colors of that image.
    2. The hex codes are sent to the LLM behind the scenes.
    3. The LLM returns a JSON object with suggested garment zone colors for maximum contrast.
    4. The UI displays a prompt to the user (e.g., *"Stylist Tip: Your generated logo features Dark Red. We recommend setting the Sleeves to Obsidian Black."*)