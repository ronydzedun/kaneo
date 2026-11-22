import { useNavigate } from "@tanstack/react-router";
import { ExternalLink, Settings, UserPlus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import InviteTeamMemberModal from "@/components/team/invite-team-member-modal";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useWorkspacePermission } from "@/hooks/use-workspace-permission";

export function NavSecondary() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { canInviteUsers } = useWorkspacePermission();
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  return (
    <>
      <SidebarMenu className="gap-0.5">
        {canInviteUsers() && (
          <SidebarMenuItem>
            <SidebarMenuButton
              size="default"
              className="h-8 text-sm"
              onClick={() => setIsInviteOpen(true)}
            >
              <UserPlus aria-hidden="true" />
              <span>{t("navigation:sidebar.invitePeople")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
        <SidebarMenuItem>
          <SidebarMenuButton
            size="default"
            className="h-8 text-sm"
            onClick={() =>
              navigate({ to: "/dashboard/settings/account/information" })
            }
          >
            <Settings aria-hidden="true" />
            <span>{t("navigation:userMenu.settings")}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            size="default"
            className="h-8 text-sm"
            render={<a href="https://admin.sunsetproject.online" />}
          >
            <svg aria-hidden="true" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="13" fill="#171A20" />
              <circle
                cx="32"
                cy="32"
                r="22"
                fill="none"
                stroke="#A1A1AA"
                strokeWidth="3"
              />
              <circle
                cx="32"
                cy="32"
                r="12"
                fill="none"
                stroke="#666B75"
                strokeWidth="2"
              />
              <path
                d="M32 32 L32 10 A22 22 0 0 1 51.05 21 Z"
                fill="#829FCB"
                fillOpacity=".28"
              />
              <path
                d="M32 32 L51.05 21"
                fill="none"
                stroke="#A1B3CE"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="32" cy="32" r="2.5" fill="#F4F4F5" />
              <circle cx="42" cy="21" r="2.2" fill="#D4D9E1" />
            </svg>
            <span>{t("navigation:sidebar.adminPanel")}</span>
            <ExternalLink
              aria-hidden="true"
              className="ml-auto text-muted-foreground"
            />
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>

      <InviteTeamMemberModal
        open={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
      />
    </>
  );
}
