import { Alert, Platform } from 'react-native';

export function confirmDelete(title: string, message: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: onConfirm },
  ]);
}

// Function to display an error message when deleting an item fails
export function showDeleteError(title: string, error: unknown) {

  // Get the error message or use a default message
  const message = error instanceof Error
    ? error.message
    : 'Please try again.';

  // Check if the app is running on a web browser
  if (Platform.OS === 'web') {

    // Display an alert message on the web
    window.alert(`${title}\n\n${message}`);

  } else {

    // Display an alert message on mobile devices
    Alert.alert(title, message);
  }
}
