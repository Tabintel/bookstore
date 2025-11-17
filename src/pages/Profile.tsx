import { useAuth } from '../contexts/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-(--color-background) py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="heading-xl text-(--color-primary) mb-8">Profile Settings</h1>

        <div className="bg-(--color-surface) rounded-lg shadow-sm p-8">
          <div className="flex items-center gap-6 mb-8">
            <img
              src={user?.avatar || `https://i.pravatar.cc/150?u=${user?.email}`}
              alt={user?.name}
              className="w-24 h-24 rounded-full"
            />
            <div>
              <h2 className="heading-md text-(--color-primary)">{user?.name}</h2>
              <p className="body-base text-(--color-text-muted)">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-6">
            <Input label="Full Name" defaultValue={user?.name} />
            <Input label="Email" type="email" defaultValue={user?.email} />
            <Input label="Phone" placeholder="+1 234 567 8900" />
            
            <div className="pt-6 border-t border-(--color-border)">
              <h3 className="heading-sm text-(--color-primary) mb-4">Change Password</h3>
              <div className="space-y-4">
                <Input label="Current Password" type="password" />
                <Input label="New Password" type="password" />
                <Input label="Confirm New Password" type="password" />
              </div>
            </div>

            <Button variant="primary">Save Changes</Button>
          </div>
        </div>
      </div>
    </div>
  );
}