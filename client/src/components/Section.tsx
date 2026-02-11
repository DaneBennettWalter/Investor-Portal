
import { cn } from "@/lib/utils";

export function Section({ 
  children, 
  className, 
  bg = "transparent",
  id
}: { 
  children: React.ReactNode; 
  className?: string;
  bg?: "transparent" | "cream" | "white" | "dark";
  id?: string;
}) {
  const bgColors = {
    transparent: "",
    cream: "bg-background",
    white: "bg-[#FDFBF7]",
    dark: "bg-[#5C4A3A] text-[#E8D5C4]"
  };

  return (
    <section id={id} className={cn("py-20 md:py-32 relative overflow-hidden", bgColors[bg], className)}>
      <div className="container mx-auto px-4 relative z-10">
        {children}
      </div>
    </section>
  );
}

export function RopeDivider({ className }: { className?: string }) {
  return (
    <div className={cn("w-full h-4 my-8 opacity-60", className)} style={{
      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, currentColor 2px, currentColor 4px), repeating-linear-gradient(-45deg, transparent, transparent 2px, currentColor 2px, currentColor 4px)`,
      backgroundSize: '16px 16px',
      height: '8px'
    }} />
  );
}
