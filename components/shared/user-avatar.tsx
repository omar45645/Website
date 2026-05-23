import { cn } from "@/lib/utils"

const PALETTE = [
  "#B8192D","#3B82F6","#8B5CF6","#10B981",
  "#F59E0B","#EF4444","#06B6D4","#84CC16",
]

function colorFromName(name: string) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return PALETTE[Math.abs(hash) % PALETTE.length]
}

interface UserAvatarProps {
  name: string
  avatarUrl?: string | null
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeMap = { sm: "h-6 w-6 text-[9px]", md: "h-7 w-7 text-[10px]", lg: "h-9 w-9 text-[12px]" }

export function UserAvatar({ name, avatarUrl, size = "md", className }: UserAvatarProps) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
  const bg = colorFromName(name)

  if (avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatarUrl}
        alt={name}
        title={name}
        className={cn("rounded-full object-cover flex-shrink-0", sizeMap[size], className)}
      />
    )
  }

  return (
    <span
      title={name}
      className={cn(
        "inline-flex flex-shrink-0 items-center justify-center rounded-full font-bold text-white",
        sizeMap[size],
        className
      )}
      style={{ background: bg }}
    >
      {initials}
    </span>
  )
}
