import Image from "next/image";
import { portfolio } from "@/data/portfolio";

export default function ProfileImage() {
  return (
    <Image
      src={portfolio.profileImage}
      alt={portfolio.identity.name}
      fill
      priority
      sizes="(max-width: 860px) 68vw, 380px"
      className="profile-image"
    />
  );
}
