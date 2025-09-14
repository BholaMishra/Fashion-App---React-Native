import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { wardrobeItems, filterOptions } from '../data/mockData';
import FilterChips from '../components/FilterChips';
import ItemCard from '../components/ItemCard';

const ItemsScreen = () => {
  const [items, setItems] = useState(wardrobeItems);
  const [selectedFilters, setSelectedFilters] = useState({
    type: [],
    style: [],
    mood: [],
    color: []
  });

  const handleFilterChange = (category, option) => {
    setSelectedFilters(prev => {
      const currentFilters = prev[category] || [];
      const isSelected = currentFilters.includes(option);
      
      return {
        ...prev,
        [category]: isSelected
          ? currentFilters.filter(item => item !== option)
          : [...currentFilters, option]
      };
    });
  };

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      return Object.keys(selectedFilters).every(category => {
        const filters = selectedFilters[category];
        if (filters.length === 0) return true;
        return filters.includes(item[category]);
      });
    });
  }, [items, selectedFilters]);

  const toggleSave = (itemId) => {
    setItems(items.map(item => 
      item.id === itemId ? { ...item, saved: !item.saved } : item
    ));
  };

  const activeFilterCount = Object.values(selectedFilters).reduce((count, filters) => count + filters.length, 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Collections</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Outfits</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, styles.activeTab]}>
          <Text style={[styles.tabText, styles.activeTabText]}>Items</Text>
        </TouchableOpacity>
      </View>

      <FilterChips
        filters={filterOptions}
        selectedFilters={selectedFilters}
        onFilterChange={handleFilterChange}
      />

      {activeFilterCount > 0 && (
        <View style={styles.activeFiltersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.activeFilters}>
              {Object.entries(selectedFilters).map(([category, filters]) =>
                filters.map(filter => (
                  <TouchableOpacity
                    key={`${category}-${filter}`}
                    style={styles.activeFilterPill}
                    onPress={() => handleFilterChange(category, filter)}
                  >
                    <Text style={styles.activeFilterText}>{filter}</Text>
                    <Ionicons name="close" size={16} color="#FF6B6B" />
                  </TouchableOpacity>
                ))
              )}
              <TouchableOpacity
                style={styles.clearAllButton}
                onPress={() => setSelectedFilters({ type: [], style: [], mood: [], color: [] })}
              >
                <Text style={styles.clearAllText}>Clear All</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      )}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>
            {filteredItems.length} items
          </Text>
        </View>
        
        <View style={styles.itemsGrid}>
          {filteredItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onSaveToggle={toggleSave}
            />
          ))}
        </View>
        
        {filteredItems.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="shirt-outline" size={64} color="#ccc" />
            <Text style={styles.emptyStateText}>No items found</Text>
            <Text style={styles.emptyStateSubtext}>Try adjusting your filters</Text>
          </View>
        )}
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
  activeFiltersContainer: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  activeFilters: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  activeFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#FFD0D0',
  },
  activeFilterText: {
    fontSize: 12,
    color: '#FF6B6B',
    marginRight: 4,
    fontWeight: '500',
  },
  clearAllButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  clearAllText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  resultsCount: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#999',
    fontWeight: '600',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 4,
  },
});

export default ItemsScreen;