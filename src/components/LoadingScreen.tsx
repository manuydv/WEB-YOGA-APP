import { Button } from "@/components/ui";

/**
 * `timedOut`: the auth bootstrap (session check + staff/studio lookup) has
 * no built-in network timeout, so a dropped connection or a backgrounded
 * tab that froze mid-request can otherwise leave this spinner showing
 * forever with no way out. After a few seconds, auth-context flips this
 * flag so there's always a next step instead of an infinite spinner.
 */
export default function LoadingScreen({ timedOut = false }: { timedOut?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-6">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
      {timedOut ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-text-muted">This is taking longer than usual.</p>
          <Button type="button" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </div>
      ) : null}
    </div>
  );
}
