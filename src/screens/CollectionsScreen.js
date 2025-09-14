import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { wardrobeItems } from '../data/mockData';
import ItemCard from '../components/ItemCard';

const CollectionsScreen = () => {
  const [items, setItems] = useState(wardrobeItems);
  const [activeCollection, setActiveCollection] = useState('Work');

  const collections = [
    { id: 'work', name: 'Work', icon: '💼', color: '#8B4513' },
    { id: 'leisure', name: 'Leisure', icon: '🎾', color: '#4CAF50' },
    { id: 'designer', name: 'Designer', icon: '👗', color: '#FF6B6B' }
  ];

  const toggleSave = (itemId) => {
    setItems(items.map(item => 
      item.id === itemId ? { ...item, saved: !item.saved } : item
    ));
  };

  const getFilteredItems = () => {
    return items.filter(item => item.saved);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tab, styles.activeTab]}>
          <Text style={[styles.tabText, styles.activeTabText]}>Collections</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Outfits</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Items</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.collectionsHeader}>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Add new</Text>
        </TouchableOpacity>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.collectionTabs}>
          {collections.map((collection) => (
            <TouchableOpacity
              key={collection.id}
              style={[
                styles.collectionTab,
                activeCollection === collection.name && styles.activeCollectionTab
              ]}
              onPress={() => setActiveCollection(collection.name)}
            >
              <Text style={styles.collectionIcon}>{collection.icon}</Text>
              <Text style={[
                styles.collectionTabText,
                activeCollection === collection.name && styles.activeCollectionTabText
              ]}>
                {collection.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.itemsGrid}>
          {getFilteredItems().map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onSaveToggle={toggleSave}
            />
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.floatingButton}>
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 24,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#333',
  },
  tabText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#333',
    fontWeight: '600',
  },
  collectionsHeader: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  addButton: {
    marginHorizontal: 20,
    marginBottom: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 20,
    borderStyle: 'dashed',
    alignSelf: 'flex-start',
  },
  addButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  collectionTabs: {
    paddingLeft: 20,
  },
  collectionTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  activeCollectionTab: {
    backgroundColor: '#8B4513',
  },
  collectionIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  collectionTabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeCollectionTabText: {
    color: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 80,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default CollectionsScreen;