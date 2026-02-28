import { ChatOpenAI, tools } from "@langchain/openai";

const llm = new ChatOpenAI({
  model: "gpt-4.1",
  temperature: 0
});

async function ask(prompt: string) {
  const llmResp = await llm.invoke([
    {
      role: "system",
      content: "You are a helpful assistant, You have two tools to use"
    },
    {
      role: "user",
      content: prompt
    },
    {
      tools: [tools.webSearch()]
    }
  ]);
  return llmResp;
}
