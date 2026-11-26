// Legacy route kept so old links work: the inquiry chat is the same
// conversation as the Messages tab, so forward to the single chat screen.
import { Redirect, useLocalSearchParams } from 'expo-router';

export default function InquiryChatRedirect() {
  const { id } = useLocalSearchParams<{ id: string }>();
  if (!id) return <Redirect href={'/(landlord)/messages' as any} />;
  return <Redirect href={`/(landlord)/messages/${id}` as any} />;
}
