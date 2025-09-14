import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const FilterChips = ({ filters, selectedFilters, onFilterChange }) => {
  return (
    <View style={styles.container}>
      {Object.keys(filters).map((category) => (
        <View key={category} style={styles.filterCategory}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.chipContainer}>
              <TouchableOpacity
                style={[
                  styles.chip,
                  styles.categoryChip,
                  selectedFilters[category]?.length > 0 && styles.activeCategoryChip
                ]}
              >
                <Text style={[
                  styles.chipText,
                  styles.categoryText,
                  selectedFilters[category]?.length > 0 && styles.activeCategoryText
                ]}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
              </TouchableOpacity>
              
              {filters[category].map((option) => {
                const isSelected = selectedFilters[category]?.includes(option);
                return (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.chip,
                      styles.optionChip,
                      isSelected && styles.selectedChip
                    ]}
                    onPress={() => onFilterChange(category, option)}
                  >
                    <Text style={[
                      styles.chipText,
                      styles.optionText,
                      isSelected && styles.selectedText
                    ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  filterCategory: {
    marginBottom: 10,
  },
  chipContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    minHeight: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryChip: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  activeCategoryChip: {
    backgroundColor: '#FFF0F0',
    borderColor: '#FF6B6B',
  },
  optionChip: {
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  selectedChip: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  categoryText: {
    color: '#666',
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#FF6B6B',
  },
  optionText: {
    color: '#333',
  },
  selectedText: {
    color: '#fff',
  },
});

export default FilterChips;