import React from "react";
import Markdown from "react-markdown";

interface TimelineEvent {
  year: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="space-y-3 ml-3">
      {events.map((event, index) => (
        <div key={index} className="flex">
          <div className="w-[75px] flex-shrink-0 font-serif">{event.year}</div>
          <div className="flex-grow text-muted-foreground">
            <Markdown className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert">
              {event.description}
            </Markdown>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
