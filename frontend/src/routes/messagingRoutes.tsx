import { Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import MessagesInbox from "@/pages/MessagesInbox";
import MessageThread from "@/pages/MessageThread";

export function MessagingRoutes() {
  return (
    <>
      <Route
        path="/messages"
        element={
          <ProtectedRoute>
            <MessagesInbox />
          </ProtectedRoute>
        }
      />
      <Route
        path="/messages/:leaseId"
        element={
          <ProtectedRoute>
            <MessageThread />
          </ProtectedRoute>
        }
      />
    </>
  );
}
