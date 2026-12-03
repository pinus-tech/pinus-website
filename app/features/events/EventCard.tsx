import { BlurFade } from "@/app/components/ui/blur-fade";
import {
  Card,
  CardImage,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardBadge,
} from "@/app/components/ui/card";
import type { PublicEvent } from "@/lib/content/event-categories";

export default function EventCard({
  event,
  index,
}: {
  event: PublicEvent;
  index: number;
}) {
  return (
    <BlurFade
      delay={0.04 * (index + 1.5)}
      inView
      className="h-full w-full max-w-xs"
    >
      <Card className="flex h-full w-full flex-col">
        <CardImage
          src={
            event.thumbnail && event.thumbnail !== "No Image"
              ? event.thumbnail
              : "/test_img2.png"
          }
          alt={event.title}
          className="h-48 rounded-xl object-cover"
          width={1000}
          height={1000}
        />
        <CardHeader>
          <CardTitle>{event.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p>{event.description}</p>
        </CardContent>
        <CardFooter>
          <CardBadge>{event.subcom}</CardBadge>
        </CardFooter>
      </Card>
    </BlurFade>
  );
}
