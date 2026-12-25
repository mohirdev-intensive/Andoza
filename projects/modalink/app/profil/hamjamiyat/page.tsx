import type { Metadata } from "next";
import { CommunitySettingsPage } from "@/components/profile/community-settings";

export const metadata: Metadata = { title: "Hamjamiyat boshqaruvi" };

export default function Page() {
  return <CommunitySettingsPage />;
}
