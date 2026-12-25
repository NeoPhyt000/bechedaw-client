import { MessagePage } from "@/components/shared/MessagePage";

export default function UnauthorizedPage() {
  return <MessagePage title="You can't open this page" text="Your account does not have permission to view it." />;
}
