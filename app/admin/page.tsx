import { redirect } from 'next/navigation';

export default function AdminPage() {
  // Redirect to the Decap CMS HTML interface
  redirect('/admin/index.html');
}
