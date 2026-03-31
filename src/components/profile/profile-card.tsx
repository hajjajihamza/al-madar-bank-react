import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { type User } from "@/types/user";
import {
    User as UserIcon,
    Mail,
    Calendar,
    Clock,
    Fingerprint,
    RefreshCcw
} from "lucide-react";
import {cn} from "@/lib/utils.ts";
import type {ReactNode} from "react";


function ProfileCard() {
    const data: User = {
        id: 1,
        first_name: "John",
        last_name: "Doe",
        email: "john.doe@example.com",
        date_of_birth: "1990-01-01",
        created_at: "2024-01-01T10:00:00Z",
        updated_at: "2024-03-25T15:30:00Z"
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    return (
        <Card className="shadow-sm border-muted/60 overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-4 pb-2 bg-muted/20 border-b border-muted/30">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <UserIcon className="w-8 h-8 text-primary/80" />
                </div>
                <div>
                    <CardTitle className="text-2xl font-bold tracking-tight">{data.first_name} {data.last_name}</CardTitle>
                    <CardDescription className="text-base">{data.email}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
                <div className="grid gap-4 sm:grid-cols-2">
                    <ProfileItem
                        icon={<Fingerprint className="w-4 h-4" />}
                        label="User ID"
                        value={`#${data.id}`}
                    />
                    <ProfileItem
                        icon={<Mail className="w-4 h-4" />}
                        label="Email"
                        value={data.email}
                    />
                    <ProfileItem
                        icon={<Calendar className="w-4 h-4" />}
                        label="Date of Birth"
                        value={formatDate(data.date_of_birth)}
                    />
                    <ProfileItem
                        icon={<Clock className="w-4 h-4" />}
                        label="Member Since"
                        value={formatDateTime(data.created_at)}
                    />
                    <ProfileItem
                        className="sm:col-span-2"
                        icon={<RefreshCcw className="w-4 h-4" />}
                        label="Last Updated"
                        value={formatDateTime(data.updated_at)}
                    />
                </div>

                <Separator className="opacity-50" />

                <div className="flex flex-col sm:flex-row gap-3">
                    <Button className="font-semibold px-8">Edit Profile</Button>
                </div>
            </CardContent>
        </Card>
    );
}

type ProfileItemProps =  {
    icon: ReactNode;
    label: string;
    value: string;
    className?: string; // Add optional className
}

const ProfileItem = ({ icon, label, value, className }: ProfileItemProps) => (
    <div className={cn("flex items-center gap-3 py-1", className)}>
        <div className="text-muted-foreground bg-muted/30 p-2 rounded-md">{icon}</div>
        <div className="flex flex-col">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</span>
            <span className="text-sm font-medium">{value}</span>
        </div>
    </div>
);

export default ProfileCard;