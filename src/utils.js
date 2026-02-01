export const decoder = new TextDecoder();
export const encoder = new TextEncoder();

export const PORT = 8001;
export const BUFFER_SIZE = 1024;
export const HOSTNAME = "127.0.0.1";

export const writeToStdout = async (message) => {
  await Deno.stdout.write(encoder.encode(message));
};
