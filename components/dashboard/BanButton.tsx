import { ActionButton } from "@/components/dashboard/ActionButton";

type Props = { user: { _id: string; name: string; isBanned: boolean } };

// Bans an account, or makes a banned account active again.
export function BanButton({ user }: Props) {
  const path = `/users/${user._id}/ban`;

  if (user.isBanned) {
    return (
      <ActionButton
        label="Unban"
        path={path}
        method="PATCH"
        body={{ isBanned: false }}
        successText="Account is active again"
      />
    );
  }
  return (
    <ActionButton
      label="Ban"
      path={path}
      method="PATCH"
      body={{ isBanned: true }}
      successText="Account banned"
      confirm={{
        title: "Ban this account?",
        text: `${user.name} will be logged out and cannot log in. Active listings go back to pending.`,
      }}
    />
  );
}
