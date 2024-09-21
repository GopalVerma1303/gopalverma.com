"use client";

import React, { useEffect } from "react";
import { Calendar } from "lucide-react";
import { getCalApi } from "@calcom/embed-react";

export const CalCom = ({
  callId,
}: {
  callId: "quick-chat" | "consultancy";
}) => {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({});
      cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#000000" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  const buttonText =
    callId === "quick-chat" ? "Book a chat" : "Book a consultation";
  const calLink = `bettercallgopal/${callId === "quick-chat" ? "quick-chat" : "consultation"}`;

  return (
    <button
      data-cal-namespace=""
      data-cal-link={calLink}
      data-cal-config='{"layout":"month_view"}'
      className="flex w-fit items-center gap-1.5 border rounded-sm px-3 py-2 my-5 text-muted-foreground hover:text-foreground transition-all duration-300 hover:bg-foreground/[5%] text-sm"
    >
      <Calendar className="h-4 w-4" />
      {buttonText}
    </button>
  );
};
