import { NextRequest, NextResponse } from 'next/server';

export type Role = "system" | "user" | "assistant" | "tool" | "function";

export type MessageContent = string;

export type Message = {
  role: Role;
  content: MessageContent | MessageContent[];
  name?: string;
  tool_call_id?: string;
};

export type InvokeParams = {
  messages: Message[];
  maxTokens?: number;
};

export type InvokeResult = {
  id: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: Role;
      content: string;
    };
    finish_reason: string | null;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
};

const resolveApiUrl = () =>
  process.env.FORGE_API_URL && process.env.FORGE_API_URL.trim().length > 0
    ? `${process.env.FORGE_API_URL.replace(/\/$/, "")}/v1/chat/completions`
    : "https://forge.manus.im/v1/chat/completions";

const assertApiKey = () => {
  if (!process.env.FORGE_API_KEY) {
    throw new Error("FORGE_API_KEY is not configured");
  }
};

const normalizeMessage = (message: Message) => {
  const { role, name, tool_call_id } = message;

  if (role === "tool" || role === "function") {
    const content = Array.isArray(message.content)
      ? message.content.map(part => (typeof part === "string" ? part : JSON.stringify(part))).join("\n")
      : message.content;

    return {
      role,
      name,
      tool_call_id,
      content,
    };
  }

  const contentParts = Array.isArray(message.content) ? message.content : [message.content];

  // If there's only text content, collapse to a single string for compatibility
  if (contentParts.length === 1 && typeof contentParts[0] === "string") {
    return {
      role,
      name,
      content: contentParts[0],
    };
  }

  return {
    role,
    name,
    content: contentParts,
  };
};

export async function invokeLLM(params: InvokeParams): Promise<InvokeResult> {
  assertApiKey();

  const {
    messages,
    maxTokens,
  } = params;

  const payload: Record<string, unknown> = {
    model: "gemini-2.5-flash",
    messages: messages.map(normalizeMessage),
  };

  payload.max_tokens = maxTokens || 32768;

  const response = await fetch(resolveApiUrl(), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.FORGE_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `LLM invoke failed: ${response.status} ${response.statusText} – ${errorText}`
    );
  }

  return (await response.json()) as InvokeResult;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, maxTokens } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const result = await invokeLLM({ messages, maxTokens });

    return NextResponse.json(result);
  } catch (error) {
    console.error('LLM operation failed:', error);
    return NextResponse.json({ error: 'LLM operation failed' }, { status: 500 });
  }
}