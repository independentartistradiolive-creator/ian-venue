export async function onRequest(context) {
  const upstreamUrl = "https://yesstreaming.net";
  const upstream = await fetch(upstreamUrl, {
    headers: {
      "User-Agent": "IndependentArtistRadio-TheaterRelay/1.0",
      Accept: "*/*",
    },
  });

  const headers = new Headers();
  headers.set("Content-Type", upstream.headers.get("Content-Type") || "audio/mpeg");
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
  headers.set("Cache-Control", "no-store, no-cache, must-revalidate");

  return new Response(upstream.body, {
    status: upstream.status,
    headers,
  });
}
