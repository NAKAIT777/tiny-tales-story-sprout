import { Link } from "@tanstack/react-router";
import type { ChannelOverview } from "@/lib/youtube.functions";

export function ChannelNotice({ data, loading }: { data?: ChannelOverview | undefined; loading: boolean }) {
  if (loading) return <p className="rounded-2xl border bg-card p-4 text-sm text-muted-foreground">Loading your channel from YouTube…</p>;
  if (!data?.connected)
    return (
      <p className="rounded-2xl border bg-card p-4 text-sm">
        Your YouTube channel isn't connected. <Link to="/settings" className="font-semibold underline">Connect it in Settings</Link>.
      </p>
    );
  if (data.needsReconnect)
    return (
      <p className="rounded-2xl border bg-accent p-4 text-sm">
        To see daily views and subscriber charts, press <b>Reconnect</b> in <Link to="/settings" className="font-semibold underline">Settings</Link> once and allow the new "YouTube Analytics" permission.
      </p>
    );
  return null;
}
