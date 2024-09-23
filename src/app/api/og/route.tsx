//@ts-nocheck

import { ImageResponse } from "next/server";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  const siteName = searchParams.get("siteName");
  const contentType = searchParams.get("contentType") || "Post";

  // Load the font
  const interSemiBold = await fetch(
    new URL("./Inter-SemiBold.otf", import.meta.url),
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "white",
          padding: "40px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "gray",
            marginBottom: 20,
          }}
        >
          {contentType}
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: "bold",
            color: "black",
            marginBottom: 20,
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 30,
            color: "gray",
            marginBottom: 40,
            lineHeight: 1.4,
          }}
        >
          {description}
        </div>
        <div style={{ fontSize: 24, color: "black" }}>{siteName}</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: interSemiBold,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
