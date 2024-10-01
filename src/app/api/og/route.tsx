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
    (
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
          <img
            style={{
              borderRadius: "50%",
              flexShrink: 0,
              margin: "10px 0 0px 0",
            }}
            width="98"
            height="98"
            src="https://gopx.dev/me.png"
            alt="Gopal Verma"
          />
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
              Gopal Verma aka Gopx 🪄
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
      </div>
    ),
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
