import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams, pathname } = new URL(req.url);

  // Check if it's the root page
  if (pathname === "/") {
    // Return the static image for the root page
    return new Response(null, {
      status: 307, // Temporary Redirect
      headers: {
        Location: "/og.jpg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  // For other pages, continue with dynamic OG image generation
  const title = searchParams.get("title") || "Default Title";

  const font = await fetch(
    new URL("./Inter-Regular.ttf", import.meta.url),
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px",
        backgroundColor: "#030303",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          maxWidth: "1000px",
          gap: "40px",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="98"
          height="98"
          viewBox="0 0 115 115"
          style={{
            flexShrink: 0,
            margin: "10px 0 0px 0",
          }}
        >
          <g transform="scale(0.072,-0.072)">
            <path
              d="M73 174Q93 204 126.0 238.0Q159 272 200.0 300.0Q241 328 284.5 340.0Q328 352 369 338Q393 367 408.0 386.0Q423 405 423 405Q429 414 439.0 416.5Q449 419 456 414Q466 407 464 394Q464 393 456.0 347.5Q448 302 433.0 225.0Q418 148 396 52Q490 116 554 145Q564 149 572.5 146.0Q581 143 583 134Q586 125 581.0 116.0Q576 107 567 103Q533 88 485.0 58.5Q437 29 382 -10Q360 -103 333.5 -201.5Q307 -300 275.5 -394.5Q244 -489 209.0 -570.5Q174 -652 135.5 -712.0Q97 -772 55.5 -801.0Q14 -830 -30.0 -819.0Q-74 -808 -121 -747Q-134 -729 -143 -709Q-166 -657 -158.5 -598.0Q-151 -539 -120.0 -475.5Q-89 -412 -41 -349Q5 -287 63.0 -227.5Q121 -168 184.0 -113.0Q247 -58 308 -11Q317 -5 325.5 1.5Q334 8 342 14Q363 105 378.5 183.5Q394 262 403 314Q376 282 341.0 242.5Q306 203 267.5 165.0Q229 127 191.0 97.0Q153 67 121.0 53.0Q89 39 68 49Q50 57 44.0 72.5Q38 88 43 109Q48 138 73 174ZM319 298Q300 298 279.5 290.5Q259 283 238 271Q216 255 194 241Q176 227 160 211Q131 182 111 154Q93 126 89 108Q86 95 94 92Q109 85 136.0 102.0Q163 119 197.5 151.0Q232 183 267.5 221.5Q303 260 334 297Q327 298 319 298ZM327 -50Q268 -95 208.0 -147.5Q148 -200 93.5 -257.0Q39 -314 -5 -372Q-48 -428 -76.0 -483.5Q-104 -539 -111.5 -590.0Q-119 -641 -99 -684Q-92 -700 -81 -715Q-40 -768 -1.0 -767.5Q38 -767 76.0 -725.0Q114 -683 149.0 -610.0Q184 -537 216.0 -444.5Q248 -352 276.0 -250.5Q304 -149 327 -50Z"
              transform="translate(319.444444, -597.222222)"
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth={40}
              strokeLinejoin="round"
            />
            <path
              d="M63 184Q65 192 72.5 196.0Q80 200 89 197Q97 194 100.5 186.5Q104 179 102 171Q102 171 95.5 150.0Q89 129 81.0 98.0Q73 67 68.5 37.5Q64 8 67.0 -10.5Q70 -29 85 -25Q100 -21 123.5 -0.5Q147 20 175.5 51.5Q204 83 233 120Q205 146 192 185Q179 226 186 268Q194 314 226.5 353.0Q259 392 318 407Q367 419 390 398Q413 376 402 330Q398 312 389.0 290.5Q380 269 367 246Q352 218 332.5 188.5Q313 159 291 129Q317 118 352.0 119.0Q387 120 431 139Q439 142 447.0 139.0Q455 136 458 128Q461 120 458.0 112.5Q455 105 447 101Q390 77 344.5 78.0Q299 79 266 96Q233 56 200.5 21.0Q168 -14 140.5 -36.5Q113 -59 96 -64Q65 -73 50.0 -59.0Q35 -45 31.5 -16.5Q28 12 32.0 46.0Q36 80 43.5 111.5Q51 143 57.0 163.5Q63 184 63 184ZM258 152Q279 181 298.0 210.0Q317 239 331 266Q342 286 350.5 305.0Q359 324 362 339Q368 362 362 368Q355 374 328 367Q283 356 258.0 326.0Q233 296 227 261Q221 229 231 198Q240 171 258 152Z"
              transform="translate(805.555556, -597.222222)"
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth={40}
              strokeLinejoin="round"
            />
          </g>
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <p
            style={{
              width: "700px",
              fontSize: "40px",
              margin: "0px 0px 10px 0px",
              color: "gray",
            }}
          >
            Gopal Verma
          </p>
          <p
            style={{
              fontSize: "50px",
              margin: "0 0 0px 0",
              lineHeight: 1.2,
              letterSpacing: "-3px",
              color: "white",
              wordWrap: "break-word",
              width: "700px",
            }}
          >
            {title}
          </p>
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: font,
          style: "normal",
          weight: 100,
        },
      ],
    },
  );
}
