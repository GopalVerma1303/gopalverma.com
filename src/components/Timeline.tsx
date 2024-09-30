import React from "react";
import Markdown from "react-markdown";
import { timeline } from "@/data/timeline";

interface TimelineEvent {
  year: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Table: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="space-y-2">
      {events.map((event, index) => (
        <div key={index} className="flex items-start">
          <div className="w-[75px] flex-shrink-0 font-sans font-semibold">
            {event.year}
          </div>
          <div className="flex-grow">
            <Markdown className="max-w-full font-sans text-muted-foreground">
              {event.description}
            </Markdown>
          </div>
        </div>
      ))}
    </div>
  );
};

const Timeline: React.FC = () => {
  return <Table events={timeline} />;
};

export default Timeline;
