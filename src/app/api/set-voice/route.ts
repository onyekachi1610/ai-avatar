import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const selectedVoice =
    searchParams.get("voice") ||
    process.env.D_ID_VOICE_ID ||
    "wmOTyMJci6ghetQg1p6I"; // Emmanuel Koomson cloned voice

  const apiKey = process.env.D_ID_API_KEY;
  const agentId = process.env.D_ID_AGENT_ID;
  if (!apiKey || !agentId) {
    return NextResponse.json(
      { success: false, error: "D_ID_API_KEY and D_ID_AGENT_ID must be set" },
      { status: 500 }
    );
  }
  const auth = "Basic " + Buffer.from(apiKey).toString("base64");

  try {
    const patchRes = await fetch(`https://api.d-id.com/agents/${agentId}`, {
      method: "PATCH",
      headers: {
        Authorization: auth,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        presenter: {
          voice: {
            type: "elevenlabs",
            voice_id: selectedVoice,
            model_id: "eleven_multilingual_v2",
          },
        },
      }),
    });

    const patchData = await patchRes.json();

    // Also verify the agent
    const getRes = await fetch(`https://api.d-id.com/agents/${agentId}`, {
      method: "GET",
      headers: {
        Authorization: auth,
        Accept: "application/json",
      },
    });
    const agentData = await getRes.json();

    return NextResponse.json({
      success: patchRes.ok,
      status: patchRes.status,
      voiceSetTo: selectedVoice,
      agentVoice: agentData.presenter?.voice,
      patchData,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
