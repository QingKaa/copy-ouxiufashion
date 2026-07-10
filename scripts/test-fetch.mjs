import https from "node:https";
import zlib from "node:zlib";

const headers = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
  "Accept-Encoding": "gzip, deflate, br",
  "Sec-Ch-Ua": '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
  "Sec-Ch-Ua-Mobile": "?0",
  "Sec-Ch-Ua-Platform": '"Windows"',
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
  "Upgrade-Insecure-Requests": "1",
  "Cache-Control": "max-age=0",
};

const req = https.request(
  {
    hostname: "ouxiufashion.com",
    path: "/",
    method: "GET",
    headers,
  },
  (res) => {
    console.log("Status:", res.statusCode);
    const chunks = [];
    let stream = res;
    if (res.headers["content-encoding"] === "br") stream = res.pipe(zlib.createBrotliDecompress());
    else if (res.headers["content-encoding"] === "gzip") stream = res.pipe(zlib.createGunzip());
    stream.on("data", (c) => chunks.push(c));
    stream.on("end", () => {
      const body = Buffer.concat(chunks).toString();
      console.log("Body length:", body.length);
      console.log("Has Elementor:", body.includes("elementor"));
      console.log("Has WooCommerce:", body.includes("woocommerce"));
      console.log("Has title tag:", body.match(/<title[^>]*>(.*?)<\/title>/i)?.[1]);
    });
  }
);
req.on("error", (e) => console.error("Error:", e.message));
req.end();
