import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  TextInput,
  StyleSheet,
} from 'react-native';
import { LAB_TESTS, LabTestType, getTestsByCategory, searchTests } from '../data/labTests';

interface TestTypeSelectorProps {
  onTestSelected: (test: LabTestType) => void;
  selectedTest?: LabTestType;
  label?: string;
}

export const TestTypeSelector: React.FC<TestTypeSelectorProps> = ({
  onTestSelected,
  selectedTest,
  label = 'نوع التحليل'
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const categories = getTestsByCategory();
  const categoryNames = Object.keys(categories);

  const filteredTests = searchQuery 
    ? searchTests(searchQuery)
    : selectedCategory 
      ? categories[selectedCategory] 
      : LAB_TESTS;

  const handleTestSelect = (test: LabTestType) => {
    onTestSelected(test);
    setModalVisible(false);
    setSearchQuery('');
    setSelectedCategory('');
  };

  const renderTestItem = ({ item }: { item: LabTestType }) => (
    <TouchableOpacity
      style={styles.testItem}
      onPress={() => handleTestSelect(item)}
    >
      <View style={styles.testInfo}>
        <Text style={styles.testArabicName}>{item.arabicName}</Text>
        <Text style={styles.testEnglishName}>{item.englishName}</Text>
        <Text style={styles.testAbbreviation}>{item.abbreviation}</Text>
      </View>
      <Text style={styles.testCategory}>{item.category}</Text>
    </TouchableOpacity>
  );

  const renderCategoryItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item && styles.categoryItemSelected
      ]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text style={[
        styles.categoryText,
        selectedCategory === item && styles.categoryTextSelected
      ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      
      <TouchableOpacity
        style={styles.selectorButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.selectorButtonText}>
          {selectedTest ? selectedTest.arabicName : 'اختر نوع التحليل'}
        </Text>
        <Text style={styles.selectorButtonIcon}>▼</Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>اختر نوع التحليل</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن التحليل..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            textAlign="right"
          />

          {!searchQuery && (
            <View style={styles.categoriesContainer}>
              <Text style={styles.categoriesTitle}>التصنيفات:</Text>
              <FlatList
                data={categoryNames}
                renderItem={renderCategoryItem}
                keyExtractor={(item) => item}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoriesList}
              />
            </View>
          )}

          <FlatList
            data={filteredTests}
            renderItem={renderTestItem}
            keyExtractor={(item) => item.id}
            style={styles.testsList}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </Modal>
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
  selectorButton: {
    borderWidth: 2,
    borderColor: '#e8f5e8',
    borderRadius: 12,
    padding: 15,
    backgroundColor: '#f8fff8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectorButtonText: {
    fontSize: 16,
    color: '#2c3e50',
    flex: 1,
    textAlign: 'right',
  },
  selectorButtonIcon: {
    fontSize: 16,
    color: '#27ae60',
    marginLeft: 10,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f0f8f0',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e8f5e8',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e8f5e8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#27ae60',
    fontWeight: 'bold',
  },
  searchInput: {
    borderWidth: 2,
    borderColor: '#e8f5e8',
    borderRadius: 12,
    padding: 15,
    margin: 20,
    backgroundColor: 'white',
    fontSize: 16,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  categoriesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#27ae60',
    marginBottom: 10,
    textAlign: 'right',
  },
  categoriesList: {
    marginBottom: 10,
  },
  categoryItem: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e8f5e8',
  },
  categoryItemSelected: {
    backgroundColor: '#27ae60',
    borderColor: '#27ae60',
  },
  categoryText: {
    fontSize: 14,
    color: '#2c3e50',
  },
  categoryTextSelected: {
    color: 'white',
    fontWeight: '500',
  },
  testsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  testItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  testInfo: {
    marginBottom: 5,
  },
  testArabicName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'right',
  },
  testEnglishName: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'right',
    marginTop: 2,
  },
  testAbbreviation: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '500',
    textAlign: 'right',
    marginTop: 2,
  },
  testCategory: {
    fontSize: 12,
    color: '#95a5a6',
    textAlign: 'right',
    fontStyle: 'italic',
  },
});

