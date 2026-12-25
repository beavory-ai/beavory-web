import Image from "next/image";

export function Wordmark() {
  return (
    <span className="wordmark">
      <Image src="/logo/beavory-paddle-yellow.svg" alt="" width={32} height={32} />
      <span>beavory</span>
    </span>
  );
}
