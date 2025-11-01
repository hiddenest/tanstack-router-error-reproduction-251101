import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_authenticated/workspace/$workspaceId/_webview/hello/$uuid/preferences"
)({
  component: RouteComponent,
  beforeLoad: async ({ params, context: { queryClient } }) => {
    console.log(params.workspaceId, params.uuid, queryClient);
  },
});

function RouteComponent() {
  return (
    <div>
      Hello
      "/_authenticated/workspace/$workspaceId/_webview/hello/$uuid/preferences"!
    </div>
  );
}
