import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type Props = { name: string; text: string; image?: string | null };

// A small photo with a name and one line of text, used in dashboard tables.
export function UserCell({ name, text, image }: Props) {
  return (
    <div className="flex w-56 items-center gap-3">
      <Avatar>
        <AvatarImage src={image ?? undefined} alt="" />
        <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate font-medium">{name}</p>
        <p className="truncate text-xs text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
