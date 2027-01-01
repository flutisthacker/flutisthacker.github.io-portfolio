const HARMONY_RULES = [
  "complementary",
  "analogous",
  "triadic",
  "split",
  "tetradic",
  "monochromatic"
];

let rulesMap = {
    "complementary":"!",
  "analogous":"@",
  "triadic":"#",
  "split":"$",
  "tetradic":"%",
  "monochromatic":"^"
  "monochrome":"&",
  "inverseMonochrome":"*"
}

let OrulesMap=Object.fromEntries(Object.entries(rulesMap).map(([k, v]) => [v, k]));
let symbolsRules=Object.values(rulesMap);

function normalizeHex(input) {
  if (typeof input !== "string") return null;
  let s = input.trim().toLowerCase();
  if (!s.startsWith("#")) s = "#" + s;
  if (/^#[0-9a-f]{3}$/.test(s)) {
    s = "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
  }
  return /^#[0-9a-f]{6}$/.test(s) ? s : null;
}

function hexToRgb(hex) {
  const norm = normalizeHex(hex);
  if (!norm) throw new Error("Invalid HEX color: " + hex);
  const n = parseInt(norm.slice(1), 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255
  };
}

function rgbToHex(rgb) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(Number(v) || 0)));
  const r = clamp(rgb.r).toString(16).padStart(2, "0");
  const g = clamp(rgb.g).toString(16).padStart(2, "0");
  const b = clamp(rgb.b).toString(16).padStart(2, "0");
  return "#" + r + g + b;
}

function rgbToHsl(rgb) {
  let r = rgb.r / 255;
  let g = rgb.g / 255;
  let b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

function hslToHex(h, s, l) {
  const hue = ((Number(h) % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, Number(s))) / 100;
  const light = Math.max(0, Math.min(100, Number(l))) / 100;

  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;

  let r1 = 0, g1 = 0, b1 = 0;
  if (hue < 60) [r1, g1, b1] = [c, x, 0];
  else if (hue < 120) [r1, g1, b1] = [x, c, 0];
  else if (hue < 180) [r1, g1, b1] = [0, c, x];
  else if (hue < 240) [r1, g1, b1] = [0, x, c];
  else if (hue < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return rgbToHex({
    r: (r1 + m) * 255,
    g: (g1 + m) * 255,
    b: (b1 + m) * 255
  });
}

function invertHex(hex) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex({ r: 255 - r, g: 255 - g, b: 255 - b });
}

function relativeLuminance(rgb) {
  const lin = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(rgb.r) + 0.7152 * lin(rgb.g) + 0.0722 * lin(rgb.b);
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexToRgb(hexA));
  const l2 = relativeLuminance(hexToRgb(hexB));
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

function buildHarmony(h, s, l, rule) {
  switch (rule) {
    case "complementary":
      return [
        { label: "Base", hex: hslToHex(h, s, l) },
        { label: "Complement", hex: hslToHex(h + 180, s, l) }
      ];
    case "analogous":
      return [
        { label: "-30deg", hex: hslToHex(h - 30, s, l) },
        { label: "Base", hex: hslToHex(h, s, l) },
        { label: "+30deg", hex: hslToHex(h + 30, s, l) }
      ];
    case "triadic":
      return [
        { label: "Base", hex: hslToHex(h, s, l) },
        { label: "+120deg", hex: hslToHex(h + 120, s, l) },
        { label: "+240deg", hex: hslToHex(h + 240, s, l) }
      ];
    case "split":
      return [
        { label: "Base", hex: hslToHex(h, s, l) },
        { label: "+150deg", hex: hslToHex(h + 150, s, l) },
        { label: "+210deg", hex: hslToHex(h + 210, s, l) }
      ];
    case "tetradic":
      return [
        { label: "Base", hex: hslToHex(h, s, l) },
        { label: "+90deg", hex: hslToHex(h + 90, s, l) },
        { label: "+180deg", hex: hslToHex(h + 180, s, l) },
        { label: "+270deg", hex: hslToHex(h + 270, s, l) }
      ];
    case "monochromatic":
    default:
      return [20, 35, 50, 65, 80].map((lv) => ({
        label: "L" + lv + "%",
        hex: hslToHex(h, s, lv)
      }));
  }
}

function getColorDetails(colorInput) {
  const hex = normalizeHex(colorInput);
  if (!hex) {
    return {
      valid: false,
      input: colorInput ?? null,
      error: "Invalid HEX color. Expected #RGB, #RRGGBB, RGB, or RRGGBB."
    };
  }

  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb);
  const inverseHex = invertHex(hex);
  const inverseRgb = hexToRgb(inverseHex);
  const inverseHsl = rgbToHsl(inverseRgb);

  const whiteContrast = contrastRatio(hex, "#ffffff");
  const darkContrast = contrastRatio(hex, "#0f172a");

  const harmonies = {};
  for (const rule of HARMONY_RULES) {
    harmonies[rule] = buildHarmony(hsl.h, hsl.s, hsl.l, rule);
  }

  const deltas = [-20, -10, 0, 10, 20];
  const monochromeScale = deltas.map((d) => {
    const l = Math.max(5, Math.min(95, hsl.l + d));
    return { delta: d, lightness: l, hex: hslToHex(hsl.h, hsl.s, l) };
  });

  const inverseMonochromeScale = deltas.map((d) => {
    const l = Math.max(5, Math.min(95, inverseHsl.l + d));
    return { delta: d, lightness: l, hex: hslToHex(inverseHsl.h, inverseHsl.s, l) };
  });

  return {
    valid: true,
    input: colorInput,
    hex,
    rgb,
    css: {
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      gradientWithInverse: `linear-gradient(to right, ${hex}, ${inverseHex})`
    },
    hsl,
    inverse: {
      hex: inverseHex,
      rgb: inverseRgb,
      hsl: inverseHsl,
      cssRgb: `rgb(${inverseRgb.r}, ${inverseRgb.g}, ${inverseRgb.b})`,
      cssHsl: `hsl(${inverseHsl.h}, ${inverseHsl.s}%, ${inverseHsl.l}%)`
    },
    contrast: {
      againstWhite: { ratio: whiteContrast, wcagAaPass: whiteContrast >= 4.5 },
      againstDark: { ratio: darkContrast, wcagAaPass: darkContrast >= 4.5 },
      recommendedTextColor: whiteContrast >= darkContrast ? "#ffffff" : "#0f172a"
    },
    harmonies,
    scales: {
      monochrome: monochromeScale,
      inverseMonochrome: inverseMonochromeScale
    }
  };
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      ...corsHeaders()
    }
  });
}

async function extractColorInput(request, url) {
  if (request.method === "POST") {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const body = await request.json().catch(() => null);
      if (body && typeof body.color === "string") return body.color;
    }
    const form = await request.formData().catch(() => null);
    if (form && typeof form.get("color") === "string") return form.get("color");
  }

  const queryColor = url.searchParams.get("color") || url.searchParams.get("hex");
  if (queryColor) return queryColor;

  const segments = url.pathname.split("/").filter(Boolean);
  if (segments.length === 1 && segments[0] !== "api") {
    return decodeURIComponent(segments[0]);
  }
  if (segments.length === 2 && segments[0] === "api" && segments[1] !== "color") {
    return decodeURIComponent(segments[1]);
  }

  return null;
}

export async function onRequest(context) {
    let colorParam=context.params.color;
    const hasSymbol = symbolsRules.some(symbol => colorParam.includes(symbol))
    const foundSymbol=symbolsRules.find(symbol => colorParam.includes(symbol));
    colorParam= hasSymbol?colorParam.slice(1,):colorParam

    const details = getColorDetails(colorParam);
    if(hasSymbol){
        let values=details["harmonies"||"scales"][OrulesMap[foundSymbol]].map(x=>x.hex)
        return new Response(JSON.stringify({"mydata":{"code":values.join("").replaceAll("#",""),"likes":"524","date":"1 week","values":values}}))        
        // return new Response(JSON.stringify({"mydata":{"code":"ffead3bfe7eae89b5bd46743","likes":"524","date":"1 week","values":["#ffead3","#bfe7ea","#e89b5b","#d46743"]}}))        
    }
    if (!details.valid) {
      return jsonResponse(details, 400);
    }

    return jsonResponse(details, 200);
}
export async function onRequest2(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if (request.method !== "GET" && request.method !== "POST") {
      return jsonResponse({ valid: false, error: "Method not allowed. Use GET or POST." }, 405);
    }

    const url = new URL(request.url);
    const colorInput = await extractColorInput(request, url);

    if (!colorInput) {
      return jsonResponse(
        {
          valid: false,
          error: "Missing color input.",
          usage: {
            getQuery: "/api/color?color=3b82f6",
            getPath: "/3b82f6",
            postJson: { color: "#3b82f6" }
          }
        },
        400
      );
    }

    const details = getColorDetails(colorInput);
    if (!details.valid) {
      return jsonResponse(details, 400);
    }

    return jsonResponse(details, 200);
}
