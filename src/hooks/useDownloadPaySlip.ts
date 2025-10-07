import { useCallback } from "react";
import { Alert, Platform } from "react-native";
import { File, Directory, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import * as MediaLibrary from "expo-media-library";
import { Asset } from "expo-asset";
import { DownloadPayslipParams } from "../types";

export const useDownloadPayslip = () => {
  const downloadPayslip = useCallback(
    async (payslip: DownloadPayslipParams) => {
      if (!payslip) {
        Alert.alert("Error", "No payslip selected");
        return;
      }

      try {
        const { file, fileName } = payslip;

      // 1️⃣ Load the file (local or remote)
      const asset =
        typeof file === 'number' ? Asset.fromModule(file) : Asset.fromURI(file as any);
      await asset.downloadAsync();

      if (!asset.localUri) throw new Error('Failed to load file');
      const localUri = asset.localUri;

      // 2️⃣ Android: Save to public Downloads folder
      if (Platform.OS === 'android') {
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission required', 'Cannot save file without permission.');
          return;
        }

        // Copy file to cache directory first (to ensure we have a shareable URI)
        const cacheDir = new Directory(Paths.cache);
        const cacheFile = new File(cacheDir, fileName);
        
        // Delete if exists
        if (cacheFile.exists) {
          await cacheFile.delete();
        }
        
        const sourceFile = new File(localUri);
        await sourceFile.copy(cacheFile);

        // Save to media library
        const assetObj = await MediaLibrary.createAssetAsync(cacheFile.uri);
        await MediaLibrary.createAlbumAsync('Download', assetObj, false);

        Alert.alert('Download Complete', `Saved to Downloads as ${fileName}`);

        // Share the cached file (not the media library asset)
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(cacheFile.uri);
        }
        
        // Clean up cache file
        await cacheFile.delete();
      }
        // 3️⃣ iOS: Save to Files app using Share Sheet
        else {
          // Check if sharing is available
          if (!(await Sharing.isAvailableAsync())) {
            Alert.alert("Error", "Sharing is not available on this device");
            return;
          }

          // Create cache directory reference
          const cacheDir = new Directory(Paths.cache);

          // Create destination file in cache
          const destFile = new File(cacheDir, fileName);

          // Delete the file if it already exists
          if (destFile.exists) {
            await destFile.delete();
          }

          // Create source file reference
          const sourceFile = new File(localUri);

          // Copy the file to cache directory
          await sourceFile.copy(destFile);

          // Share the file - this will open iOS share sheet
          // User can choose "Save to Files" from the share options
          await Sharing.shareAsync(destFile.uri, {
            UTI: "public.item", // Universal Type Identifier for any file type
            mimeType: "application/pdf", // Change this based on your file type
            dialogTitle: "Save Payslip",
          });

          // Clean up the temporary file after sharing
          await destFile.delete();
        }
      } catch (err: unknown) {
        console.error("Download failed:", err);

        const errorMessage =
          err instanceof Error ? err.message : "Unknown error occurred";
        if (errorMessage.indexOf("already exists") !== -1) {
          Alert.alert("Error", "File already exists.");
        } else {
          Alert.alert("Error", errorMessage || "Failed to download payslip.");
        }
      }
    },
    []
  );

  return { downloadPayslip };
};
