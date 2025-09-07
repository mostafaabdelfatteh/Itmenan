import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { launchImageLibrary, launchCamera, ImagePickerResponse, MediaType } from 'react-native-image-picker';

interface ImagePickerProps {
  onImageSelected: (uri: string) => void;
  currentImage?: string;
  label?: string;
}

export const ImagePicker: React.FC<ImagePickerProps> = ({
  onImageSelected,
  currentImage,
  label = 'إضافة صورة'
}) => {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(currentImage);

  const showImagePicker = () => {
    Alert.alert(
      'اختر مصدر الصورة',
      'من أين تريد اختيار الصورة؟',
      [
        {
          text: 'الكاميرا',
          onPress: () => openCamera(),
        },
        {
          text: 'المعرض',
          onPress: () => openImageLibrary(),
        },
        {
          text: 'إلغاء',
          style: 'cancel',
        },
      ]
    );
  };

  const openCamera = () => {
    const options = {
      mediaType: 'photo' as MediaType,
      quality: 0.8,
      maxWidth: 1000,
      maxHeight: 1000,
    };

    launchCamera(options, (response: ImagePickerResponse) => {
      if (response.assets && response.assets[0]) {
        const uri = response.assets[0].uri;
        if (uri) {
          setSelectedImage(uri);
          onImageSelected(uri);
        }
      }
    });
  };

  const openImageLibrary = () => {
    const options = {
      mediaType: 'photo' as MediaType,
      quality: 0.8,
      maxWidth: 1000,
      maxHeight: 1000,
    };

    launchImageLibrary(options, (response: ImagePickerResponse) => {
      if (response.assets && response.assets[0]) {
        const uri = response.assets[0].uri;
        if (uri) {
          setSelectedImage(uri);
          onImageSelected(uri);
        }
      }
    });
  };

  const removeImage = () => {
    setSelectedImage(undefined);
    onImageSelected('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      
      {selectedImage ? (
        <View style={styles.imageContainer}>
          <Image source={{ uri: selectedImage }} style={styles.image} />
          <TouchableOpacity style={styles.removeButton} onPress={removeImage}>
            <Text style={styles.removeButtonText}>حذف الصورة</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.pickerButton} onPress={showImagePicker}>
          <Text style={styles.pickerButtonText}>📷 {label}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#27ae60',
    marginBottom: 8,
    textAlign: 'right',
  },
  pickerButton: {
    borderWidth: 2,
    borderColor: '#e8f5e8',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f8fff8',
  },
  pickerButtonText: {
    fontSize: 16,
    color: '#27ae60',
    fontWeight: '500',
  },
  imageContainer: {
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
});

