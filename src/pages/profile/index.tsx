import AppLayout from "@/layouts/app-layout";
import { UpdatePasswordForm } from "../../components/profile/update-password-form.tsx";
import { UpdateProfileForm } from "../../components/profile/update-profile-form.tsx";
import ProfileCard from "@/components/profile/profile-card.tsx";

const Profile = () => {
    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto p-4 space-y-8">
                <ProfileCard />
                <UpdateProfileForm />
                <UpdatePasswordForm />
            </div>
        </AppLayout>
    );
};

export default Profile;