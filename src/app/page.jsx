import { redirect } from 'next/navigation';

// Root route always redirects to the login page
export default function RootPage() {
  redirect('/login');
}
