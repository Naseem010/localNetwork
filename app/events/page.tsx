import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { EventsList } from "./events-list";
import { events } from "@/content/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Cognition talks, Build Nights, Founders Tables, and workshops across India.",
};

export default function EventsPage() {
  return (
    <>
      <PageHeader
        index="01"
        eyebrow="Events"
        title="Where the network meets, in person."
        subtitle="Cognition talks, Build Nights, Founders Tables, and workshops across six cities. RSVP opens roughly four weeks before each event — the network gets early access."
      />
      <EventsList events={events} />
    </>
  );
}
