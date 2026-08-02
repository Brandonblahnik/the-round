"use client";

import { useInvitationModal } from "@/context/InvitationModalContext";

type RequestInvitationButtonProps = {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

export default function RequestInvitationButton({
  className,
  children,
  onClick,
}: RequestInvitationButtonProps) {
  const { open } = useInvitationModal();

  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        open();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
