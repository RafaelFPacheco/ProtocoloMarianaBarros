import { redirect } from 'next/navigation';

export default function Home() {
  // For the MVP, we direct users straight to the login flow
  redirect('/login');
}
