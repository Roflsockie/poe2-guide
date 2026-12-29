function base64UrlToBytes(str) {
  let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad === 2) b64 += "==";
  else if (pad === 3) b64 += "=";
  else if (pad === 1) b64 += "===";
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function inflate(bytes, format) {
  const ds = new DecompressionStream(format);
  const stream = new Blob([bytes]).stream().pipeThrough(ds);
  const buf = await new Response(stream).arrayBuffer();
  return new TextDecoder("utf-8").decode(buf);
}

export async function decodePobCode(code) {
  const trimmed = String(code).replace(/\s+/g, "");
  if (trimmed.startsWith("<")) return String(code).trim();
  const bytes = base64UrlToBytes(trimmed);
  try {
    return await inflate(bytes, "deflate");
  } catch (e) {
    return await inflate(bytes, "deflate-raw");
  }
}
