import { useState } from "react";
import DangerTab from "./DangerTab";
import NotificationsTab from "./NotificationsTab";
import ProfileTab from "./ProfileTab";
import type { Notifications, TabId } from "./Shared";
import { useGetCurrentUser } from "../../../features/users/hooks/useGetCurrentUser";
import { useUserUpdateProfile } from "../../../features/users/hooks/useUpdateUserProfile";
import toast from "react-hot-toast";
import ChangePasswordCard from "../../../shared/components/ChangePasswordCard";
import { useUpdateAvatar } from "../../../features/users/hooks/useUpdateAvatar";
import initials from "../../../shared/utils/getInitials";
import { useRemoveAvatar } from "../../../features/users/hooks/useRemoveAvatar";

const tabs: { id: TabId; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "notifications", label: "Notifications" },
  { id: "security", label: "Security" },
  { id: "danger", label: "Danger zone" },
];

const RecruiterSettingsPage = () => {
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const { data: currentUser, isLoading } = useGetCurrentUser();
  const { mutate: updateProfile, isPending: isSaving } = useUserUpdateProfile();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [syncedUser, setSyncedUser] = useState(currentUser);
  if (currentUser !== syncedUser) {
    setSyncedUser(currentUser);
    if (currentUser) {
      setFirstName(currentUser.firstName ?? "");
      setLastName(currentUser.lastName ?? "");
      setPhone(currentUser.phone ?? "");
    }
  }

  const handleSaveProfile = () => {
    setSaveError(null);
    updateProfile(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
      },
      {
        onSuccess: () => {
          toast.success("Profile updated successfully!");
        },
        onError: (error) => {
          setSaveError(error.message || "Failed to update profile.");
        },
      },
    );
  };
  const [notifications, setNotifications] = useState<Notifications>({
    newApplicants: true,
    jobExpiring: true,
    weeklySummary: false,
    productUpdates: false,
  });

  const updateNotification = (key: keyof Notifications, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  };
  const { mutate: uploadAvatar, isPending: isUploadingAvatar } =
    useUpdateAvatar();

  const { mutate: removeAvatar, isPending: isRemovingAvatar } =
    useRemoveAvatar();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 overflow-x-auto border-b border-(--border) pb-px">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`shrink-0 border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? "border-(--primary) text-(--primary)"
                : "border-transparent text-(--text-secondary) hover:text-(--text-primary)"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "profile" && (
        <ProfileTab
          firstName={firstName}
          lastName={lastName}
          phone={phone}
          avatarUrl={currentUser?.avatar}
          initials={initials(`${firstName} ${lastName}`)}
          onFirstNameChange={setFirstName}
          onLastNameChange={setLastName}
          onPhoneChange={setPhone}
          onAvatarSelect={uploadAvatar}
          onSave={handleSaveProfile}
          isSaving={isSaving}
          isUploadingAvatar={isUploadingAvatar}
          isLoading={isLoading}
          removeAvatar={removeAvatar}
          isRemovingAvatar={isRemovingAvatar}
          saveError={saveError}
          onClearSaveError={() => setSaveError(null)}
        />
      )}

      {activeTab === "notifications" && (
        <NotificationsTab
          values={notifications}
          onChange={updateNotification}
        />
      )}

      {activeTab === "security" && <ChangePasswordCard />}
      {activeTab === "danger" && <DangerTab />}
    </div>
  );
};

export default RecruiterSettingsPage;
