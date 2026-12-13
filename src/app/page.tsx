import ElideApp from "@/components/ElideApp";
import { VERIFIED_BOEING_SNAPSHOT } from "@/lib/verified-snapshot";

export default function Home() {
  return <ElideApp snapshot={VERIFIED_BOEING_SNAPSHOT} />;
}
