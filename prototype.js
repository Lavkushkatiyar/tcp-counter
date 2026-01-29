const decoder = new TextDecoder();

const listener = Deno.listen({
  port: "8000",
  transport: "tcp",
});

const displayResponse = (response) => {
  console.log(decoder.decode(response));
};

const handleConnection = async (connection) => {
  const buffer = new Uint8Array(1024);

  const numberOfByte = await connection.read(buffer);

  const content = buffer.slice(0, numberOfByte);

  return { request: content };
};

for await (const connection of listener) {
  console.log(`connection Started :`);

  while (true) {
    const { request } = await handleConnection(connection);

    const response = handleRequest(request);

    displayResponse(response);
  }
}
