import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <Image
        src="/main-logo.png"
        alt="Auxtech"
        width={865}
        height={289}
        priority
        className="h-12 w-auto md:h-16"
      />
    </div>
  );
}
