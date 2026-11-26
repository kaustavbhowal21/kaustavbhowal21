import { HomeBentoClient } from "@/components/HomeBentoClient";
import { getAllBlogs } from "@/lib/content";
import { getChessTelemetry, getCodeforcesTelemetry, getGitHubTelemetry } from "@/lib/integrations";

export default async function HomePage() {
  const [cf, gh, chess, blogs] = await Promise.all([
    getCodeforcesTelemetry(),
    getGitHubTelemetry(),
    getChessTelemetry(),
    Promise.resolve(getAllBlogs()),
  ]);

  return <HomeBentoClient cf={cf} gh={gh} chess={chess} blogs={blogs} />;
}
