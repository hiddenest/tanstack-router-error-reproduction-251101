import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_authenticated/workspace/$workspaceId/_webview/sample/"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>Hello "/_authenticated/workspace/$workspaceId/_webview/sample/"!</div>
  );
}
