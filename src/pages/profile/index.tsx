import AppLayout from "@/layouts/app-layout";
import ProfileCard from "@/components/profile/profile-card.tsx";

const Profile = () => {
    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto p-4 space-y-8">
                <ProfileCard />
            </div>
        </AppLayout>
    );
};

export default Profile;