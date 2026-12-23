import { useLocation, useNavigate } from "react-router-dom";
import { Menu, Plus } from "lucide-react";
import Button from "../../components/ui/Button";
import NotificationButton from "../../shared/components/NotificationButton";
import { useNotifications } from "../../features/notification/hooks/useNotifications";
import { useUnreadNotificationCount } from "../../features/notification/hooks/useUnreadNotificationCount";
import { useMarkNotificationRead } from "../../features/notification/hooks/useMarkNotificationRead";
import { useMarkAllNotificationsRead } from "../../features/notification/hooks/useMarkAllNotificationsRead";
import { useGetCurrentUser } from "../../features/users/hooks/useGetCurrentUser";
import Avatar from "../../shared/components/Avatar";
import { assetUrl } from "../../shared/utils/assetUrl";

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  "/recruiter/dashboard": {
    title: "Dashboard",
    subtitle: "Overview of your hiring activity",
  },
  "/recruiter/jobs": {
    title: "Manage Jobs",
    subtitle: "View, edit and track all your job postings",
  },
  "/recruiter/jobs/new": {
    title: "Post a Job",
    subtitle: "Create a new job listing",
  },
  "/recruiter/applicants": {
    title: "Applicants",
    subtitle: "Review and manage candidates for your jobs",
  },
  "/recruiter/company": {
    title: "Company Profile",
    subtitle: "Update your company details and branding",
  },
  "/recruiter/analytics": {
    title: "Analytics",
    subtitle: "Track performance across your job postings",
  },
  "/recruiter/settings": {
    title: "Settings",
    subtitle: "Manage your account and preferences",
  },
};

const defaultMeta = {
  title: "Dashboard",
  subtitle: "Overview of your hiring activity",
};
const getPageMeta = (pathname: string) => {
  // Exact match first
  if (pageMeta[pathname]) return pageMeta[pathname];

  // Fall back to the longest registered path that this pathname starts with
  const match = Object.keys(pageMeta)
    .filter((path) => pathname.startsWith(path))
    .sort((a, b) => b.length - a.length)[0];

  return match ? pageMeta[match] : defaultMeta;
};
type RecruiterHeaderProps = {
  onMenuClick?: () => void;
  openJobPostingModal: () => void;
};

const RecruiterHeader = ({
  onMenuClick,
  openJobPostingModal,
}: RecruiterHeaderProps) => {
  const { data: currentUser } = useGetCurrentUser();
  const { pathname } = useLocation();
  const { title, subtitle } = getPageMeta(pathname);

  const { data: notifications = [] } = useNotifications();
  const { data: unreadCount = 0 } = useUnreadNotificationCount();

  const { mutate: markAsRead } = useMarkNotificationRead();
  const { mutate: markAllAsRead } = useMarkAllNotificationsRead();
  const navigate = useNavigate();

  const userAvatarSrc = assetUrl(currentUser?.avatar);
  const fullName = currentUser
    ? `${currentUser.firstName} ${currentUser.lastName}`
    : "User";

  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 flex-1 items-start gap-2 sm:gap-3">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            aria-label="Open menu"
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-(--radius-md) text-(--text-secondary) hover:bg-(--card) lg:hidden"
          >
            <Menu size={20} />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="truncate font-display text-lg font-bold text-(--text-primary) sm:text-2xl">
            {title}
          </h1>
          <p className="mt-0.5 truncate text-xs text-(--text-secondary) sm:mt-1 sm:text-sm">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <NotificationButton
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
        />
        <button
          aria-label="Account"
          onClick={() => navigate("/recruiter/settings")}
          className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-(--card) text-(--text-secondary) transition-colors hover:text-(--text-primary) sm:h-10 sm:w-10"
        >
          <Avatar src={userAvatarSrc} size="sm" name={fullName} />
        </button>

        <Button
          variant="primary"
          size="sm"
          onClick={openJobPostingModal}
          aria-label="Post a Job"
        >
          <Plus size={14} className="shrink-0" />
          <span className="hidden sm:inline">Post a Job</span>
        </Button>
      </div>
    </div>
  );
};

export default RecruiterHeader;
