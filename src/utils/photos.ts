import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

// The app's own folder: files in Paths.document stay until the app is uninstalled.
const PHOTOS_DIR = Platform.OS === 'web' ? null : new Directory(Paths.document, 'photos');

/**
 * Copies a photo returned by the gallery or the camera (a temporary file
 * that the system may delete) into the app's own folder, and returns the
 * address of the copy. On the web there is no file system: the original
 * address is kept.
 */
export function keepPhoto(tempUri: string): string {
  if (!PHOTOS_DIR) return tempUri;
  try {
    PHOTOS_DIR.create({ idempotent: true });
    const source = new File(tempUri);
    const extension = source.extension || '.jpg';
    const copy = new File(PHOTOS_DIR, `${Date.now()}${extension}`);
    source.copySync(copy);
    return copy.uri;
  } catch (error) {
    console.warn('Could not copy the photo, keeping the temporary file.', error);
    return tempUri;
  }
}

/** Deletes a photo copied by keepPhoto() when its item is removed. */
export function deletePhoto(uri: string | undefined) {
  if (!PHOTOS_DIR || !uri || !uri.startsWith(PHOTOS_DIR.uri)) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch (error) {
    console.warn('Could not delete the photo.', error);
  }
}
