import { Buffer } from "node:buffer";
import process from "node:process";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzfkUXSnETKlRyW5EcAp_AkLcOCiEcalPvFGkNGY2NtgMrJO_togEucGgwyG9_F70JF/exec";

function respond(response, status, payload) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  if (request.body && typeof request.body === "object" && !Buffer.isBuffer(request.body)) {
    return request.body;
  }
  if (Buffer.isBuffer(request.body)) {
    return JSON.parse(request.body.toString("utf8"));
  }
  if (typeof request.body === "string") {
    return JSON.parse(request.body);
  }

  const chunks = [];
  for await (const chunk of request) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export default async function contactHandler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    respond(response, 405, { success: false, message: "Method not allowed." });
    return;
  }

  const token = process.env.GOOGLE_APPS_SCRIPT_TOKEN;
  if (!token) {
    respond(response, 503, {
      success: false,
      message: "The enquiry service is not configured. Please contact us by email or phone.",
    });
    return;
  }

  let input;
  try {
    input = await readJsonBody(request);
  } catch {
    respond(response, 400, { success: false, message: "Please submit a valid enquiry." });
    return;
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    respond(response, 400, { success: false, message: "Please submit a valid enquiry." });
    return;
  }

  const data = {
    name: cleanText(input.name, 120),
    phone: cleanText(input.phone, 40),
    email: cleanText(input.email, 254),
    message: cleanText(input.message, 5000),
  };

  if (
    !data.name ||
    !data.message ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
  ) {
    respond(response, 400, {
      success: false,
      message: "Enter your name, a valid email address, and a message.",
    });
    return;
  }

  try {
    const upstreamResponse = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, token }),
    });
    const upstreamText = await upstreamResponse.text();
    let result;

    try {
      result = JSON.parse(upstreamText);
    } catch {
      respond(response, 502, {
        success: false,
        message: "Google Apps Script returned an unreadable response.",
      });
      return;
    }

    if (
      !result ||
      typeof result !== "object" ||
      !upstreamResponse.ok ||
      result.success !== true
    ) {
      respond(response, 502, {
        success: false,
        message:
          result && typeof result.message === "string"
            ? result.message
            : "Google Apps Script did not save your enquiry.",
      });
      return;
    }

    respond(response, 200, { success: true });
  } catch {
    respond(response, 502, {
      success: false,
      message: "Could not reach Google Apps Script. Please try again later.",
    });
  }
}
