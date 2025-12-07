"use client";

import { ClientSideSuspense, LiveblocksProvider, RoomProvider } from "@liveblocks/react/suspense";
import { useParams } from "next/navigation";
import type { ReactNode } from "react";

export function Room({ children }: { children: ReactNode }) {
  const { documentId = "" } = useParams<{ documentId: string }>();

  return (
    <LiveblocksProvider publicApiKey={"pk_dev_JpUyel3fvVOPML60Ki6W31QhZShPt_ITcLDxVFQM70qH7SFQVYNqvms-EtiqR6x8"}>
      <RoomProvider id={documentId}>
        <ClientSideSuspense fallback={<div>Loading…</div>}>{children}</ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}
