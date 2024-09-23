/* eslint-env node */
import { ImageResponse } from "@vercel/og";

export const config = {
  runtime: "edge",
};

const font = fetch(new URL("./Inter-SemiBold.otf", import.meta.url)).then(
  (res) => res.arrayBuffer(),
);

export default async function (req: any) {
  const inter = await font;

  const { searchParams } = new URL(req.url);

  const hasTitle = searchParams.has("title");
  const hasDescription = searchParams.has("description");
  const title = hasTitle
    ? searchParams.get("title")?.slice(0, 100)
    : "Content Title";
  const description = hasDescription
    ? searchParams.get("description")?.slice(0, 200)
    : "Content Discription";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 80,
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
            height="98"
            src={"https://gopx.dev/me.png"}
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
                fontSize: 40,
                margin: "0px 0px 10px 0px",
                color: "gray",
              }}
            >
              Gopal Verma
            </p>
            <p
              style={{
                fontSize: 50,
                margin: "0 0 0px 0",
                lineHeight: 1.2,
                letterSpacing: -3,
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
          data: inter,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
