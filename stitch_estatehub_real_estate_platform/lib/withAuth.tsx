import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

type Role = 'ADMIN' | 'AGENT' | 'OWNER' | 'BUYER' | 'TENANT';

interface User {
  id: string;
  role: Role;
}

// Temporary mock auth hook since Next.js stitch is using mock data currently
const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for mock session
    const sessionStr = localStorage.getItem('stitch_session');
    if (sessionStr) {
      try {
        const session = JSON.parse(sessionStr);
        setUser(session);
      } catch (e) {
        console.error(e);
      }
    }
    setIsLoading(false);
  }, []);

  return { user, isLoading };
};

export const saveStitchSession = (user: User) => {
  localStorage.setItem('stitch_session', JSON.stringify(user));
};

export const clearStitchSession = () => {
  localStorage.removeItem('stitch_session');
};

export function withAuth(Component: React.FC<any>, allowedRoles: Role[]) {
  return function ProtectedPage(props: any) {
    const router = useRouter();
    const { user, isLoading } = useAuth(); 

    useEffect(() => {
      if (!isLoading && !user) {
        router.replace('/login');
      } else if (!isLoading && user && !allowedRoles.includes(user.role)) {
        router.replace('/403');
      }
    }, [user, isLoading, router]);

    if (isLoading || !user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    
    if (!allowedRoles.includes(user.role)) {
      return null; // Will redirect via useEffect
    }

    return <Component {...props} />;
  };
}
