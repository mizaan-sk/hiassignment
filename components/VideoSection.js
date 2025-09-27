import Image from "next/image";

export default function VideoSection() {
  return (
    <div className="relative w-full hidden md:block md:aspect-[21/6]">
      <Image
        src='/images/video_banner.png'
        alt='Video Banner'
        fill
        priority
        className="object-cover"
      />
    </div>
  );
}
