interface AnnouncementTickerProps {
  messages: string[];
}

export function AnnouncementTicker({ messages }: AnnouncementTickerProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="اطلاعیه‌های فروشگاه"
      className="overflow-hidden border-b border-ink/20 bg-noir text-noir-text"
    >
      <div className="animate-atelier-ticker flex w-max items-center py-2 text-xs">
        {[0, 1].map((trackIndex) => (
          <ul
            key={trackIndex}
            aria-hidden={trackIndex === 1}
            className="flex shrink-0 items-center gap-8 px-4"
          >
            {messages.map((message, itemIndex) => (
              <li
                key={`${trackIndex}-${itemIndex}`}
                className="flex shrink-0 items-center gap-8 whitespace-nowrap"
              >
                <span>{message}</span>
                <span
                  aria-hidden={true}
                  className="inline-block size-1.5 rotate-45 bg-gold"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
