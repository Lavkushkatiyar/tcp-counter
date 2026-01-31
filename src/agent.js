const decoder = new TextDecoder();
const encoder = new TextEncoder();

const agent = await Deno.connect({
  hostname: "127.0.0.1",
  port: 8001,
  transport: "tcp",
});

const requests = [
  "create day",
  "inc day",
  "inc day",
  "create day2",
  "inc day2",
  "exit",
];

for (const request of requests) {
  const buf = new Uint8Array(1024);
  const encodedReq = encoder.encode(request);
  await agent.write(encodedReq);

  if (encodedReq === "exit") {
    agent.close();
    break;
  }

  await agent.read(buf);

  console.log(request);

  console.log(decoder.decode(buf));
}
